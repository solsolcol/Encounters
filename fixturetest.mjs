/* Can the engine play a chapter it has never seen?

   Everything else in the suite drives chapter 1, which the engine grew up
   around — so "the engine is chapter-agnostic" is a claim no other harness
   can test. This one boots `?ch=chtest`: a chapter with a different world, a
   different stage, no location model and no assets of its own, built from a
   file main.js contains no reference to.

   It plays the loop end to end — spawn, reach the thing, open the decision,
   pick, watch the cutscene, land on the outcome card — and then swaps back
   to chapter 1 in place via rebuildStage(), which is exactly the path a real
   chapter advance will take. If the engine ever grows a hidden dependency on
   chapter 1 specifically, this is the harness that goes red.

   It is also cheap on purpose: primitives, no GLB, so under SwiftShader it
   costs a fraction of what the same walk costs in the void deck.          */
import fs from 'node:fs';
import { chromium } from 'playwright';
import { LAUNCH, PAGE } from './testlib.mjs';
import sharp from 'sharp';                                 // v27.0: the vision's hands read off the picture

const errs = [];
const sep = PAGE.includes('?') ? '&' : '?';

const b = await chromium.launch(LAUNCH);
const p = await b.newPage({ viewport: { width: 900, height: 600 } });
p.on('pageerror', e => errs.push('pageerror: ' + e.message));

/* v5.31: the same navigation budget every other harness gives the page —
   Playwright's default 30 s is not enough for the boot preloads on a box that
   is running two browsers, and this harness failed twice on nothing else */
p.setDefaultNavigationTimeout(180000); p.setDefaultTimeout(120000);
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
await p.waitForFunction(() => !!window.__enc, null, { timeout: 120000 });

const out = {};
/* (2 Jan 2027: two parts of this test ask inside the page, each with an `out` of its own, and bring the answers back as L and W. They are kept here under the same names, so that the count at the end finds every question where it was answered: before this it named twenty-three that stood answered in its own log) */
const INPAGE = {};
out.bootedFixture = await p.evaluate(() => window.__enc.chapter.id === 99);
out.noChapterAssets = await p.evaluate(() => window.__enc.chapter.assets.length === 0);
// the fixture has walls, so the engine got blockers out of a world it did not build
out.blockersFromChapter = await p.evaluate(() => window.__enc.blockers.length >= 4);
out.cardShowsFixture = await p.evaluate(() =>
  (document.getElementById('chapTitle')?.textContent || '').includes('Empty Room'));

await p.click('#startBtn');
await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 120000 });
out.reachesPlay = true;
out.gradeNotAtBoot = await p.evaluate(() => { const g = window.__enc.grade(); return g.decl === false && g.built === false && g.drawn === 0 && g.copied === 0 && g.tex === false; });

/* ---- v7.0: THE PLAY KIT, on a world the engine has never seen -------------
   Every seam a chapter may declare, driven by STATE on a box that runs at a
   frame a second: an event's clock is game time (dt clamped to 0.05 s), so
   every duration below is tiny and every wait is a poll. */
const K = {};
const dbg = () => p.evaluate(() => window.__enc.kitDebug());
/* v22.0: 700 ms AND three drawn frames. A teleport is noticed by the frame loop (the hotspot under the lens, the bed
   in reach), and on a loaded box one frame outlasts 700 ms — the fixed wait alone failed hotspotBadge, hotspotFires,
   poseLies, poseStands, conductWaits and conductOnCard together, all six reading a frame that had not run yet (the
   v8.7 law: a fixed wait in a harness is a coin toss) */
const settle = async () => {
  await p.waitForTimeout(700);
  await p.evaluate(() => new Promise(r => { let k = 0; const f = () => (++k >= 3 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }));
};
// the objective set from INSIDE build() reached the HUD; the phase is kept and saved
K.objectiveShown = await p.evaluate(() => {
  const el = document.getElementById('objective');
  return !!el && !el.classList.contains('hide')
    && document.getElementById('objTxt').textContent.includes('marker');
});
K.phaseKept = await p.evaluate(() => window.__enc.kit.getPhase() === 'room' && window.__enc.worldState().phase === 'room');

/* v8.7: A CHANGE OF OBJECTIVE IS TWO BEATS — the old one COMPLETE, then the
   new one — and both flash. The engine owns it, so the fixture gets it for
   free: nothing in the chapter asks. `{ complete: false }` is the escape
   for a change that is not a completion, and it must skip the banner. */
/* WATCHED, never polled and never sampled.

   v8.7 replaced two fixed waits here with polling and wrote down that a fixed
   wait is a coin toss. Polling is a SMALLER coin: the banner is 1.35 s of
   wall time, and under the runner — which pipes stdout and runs harnesses in
   pairs — the round trip from `kit.objective()` to the first poll can exceed
   that, so the beat has already been replaced by the next order and the check
   reports a banner that did in fact play. Measured: this exact check passed
   standalone and failed twice under `runtests`, with `objNextLands` true both
   times, which is the proof that the queue ran and the poll simply arrived
   late.

   So the observer goes in BEFORE the trigger and records what the box said
   while it wore the class. A transient DOM state is watched; only a settled
   one is polled.

   And it records ANY matching mutation, not the first one that carries the
   class: v8.8 made the words slide out and back in, so the sequence is
   `done out` (still the OLD order), then `done in` (OBJECTIVE COMPLETE),
   then `done`. Reading only the first is reading the box mid-swap — measured
   on the real build, `dbg-objbeat.mjs`. */
const until = (fn, ms = 30000) => p.waitForFunction(fn, null, { timeout: ms });
/* v9.4: SAMPLED ON WALL TIME, every 40 ms. Two earlier shapes were both
   coin tosses on a loaded box and both are worth writing down:
   - a MutationObserver callback is batched to a microtask, so it can run
     after several later mutations have landed and then read a `textContent`
     that has already moved on from the record that woke it;
   - a requestAnimationFrame sampler only ever looks ON a frame, and this
     state lives BETWEEN them. Measured in the engine: `swapObjText` writes
     the words 230 ms after the beat starts, on a setTimeout — wall time —
     while the `done` class is cleared by the next PAINT. At 1 fps that
     overlap is a whole second; below ~0.7 fps the next frame lands after
     the words and the pair never co-occurs on any frame at all.
   The banner is correct on any real device; it is this box that cannot be
   watched frame by frame. So sample the way the thing itself is timed.  */
const watchObj = () => p.evaluate(() => {
  window.__sawBanner = false; window.__sawDone = false;
  const box = document.querySelector('#objective .obox');
  const txt = document.getElementById('objTxt');
  const look = () => {
    if (!box.classList.contains('done')) return;
    window.__sawDone = true;
    if (txt.textContent.toUpperCase().includes('COMPLETE')) window.__sawBanner = true;
  };
  window.__objTick = setInterval(look, 40);
  /* (25 Dec 2026, DESK B: missed once at GitHub, where a picture takes longer than the beat: the words' own timer and the next paint, which takes the class away, stood side by side with no tick between them. An observer looks too now, the moment the words are written; either has
     only to have seen what stood there) */
  if (window.__objOb) window.__objOb.disconnect(); (window.__objOb = new MutationObserver(look)).observe(box, { attributes: true, attributeFilter: ['class'], subtree: true, childList: true, characterData: true });
});
const stopObj = () => p.evaluate(() => { clearInterval(window.__objTick); if (window.__objOb) window.__objOb.disconnect(); });
await watchObj();
await p.evaluate(() => window.__enc.kit.objective('Second order'));
K.objNextLands = await until(() => {
  const box = document.querySelector('#objective .obox');
  return !!box && !box.classList.contains('done')
    && document.getElementById('objTxt').textContent === 'Second order'
    && window.__enc.kitDebug().objective === 'Second order';
}).then(() => true, () => false);
K.objDoneBanner = await p.evaluate(() => window.__sawBanner === true);
await stopObj();
// and `complete: false` must skip the banner entirely — sampled every frame,
// because a banner that flickered past between two polls would go unnoticed
await watchObj();
await p.evaluate(() => window.__enc.kit.objective('Third order', { complete: false }));
await until(() => document.getElementById('objTxt').textContent === 'Third order').catch(() => {});
K.objNoFalseComplete = await p.evaluate(() =>
  window.__sawDone === false && document.getElementById('objTxt').textContent === 'Third order');
await stopObj();
await p.evaluate(() => window.__enc.kit.objective('Find the marker on the floor', { complete: false }));
await until(() => document.getElementById('objTxt').textContent.includes('marker')).catch(() => {});

// hotspots: stand at the switch, facing it — the badge names it, E flips it, conduct is banked
await p.evaluate(() => { const e = window.__enc; e.yaw.position.set(-6, 1.62, -4.2); e.yaw.rotation.y = 0; });
await settle();
K.hotspotBadge = await p.evaluate(() => {
  const d = window.__enc.kitDebug();
  return d.hotspot === 'switch' && !document.getElementById('interact').classList.contains('hide')
    && document.getElementById('itxt').textContent === 'Flip the switch';
});
K.hotspotFires = await p.evaluate(() => window.__enc.interactNow() === true && window.__enc.kitDebug().conduct.a === 3);
// away from every hotspot the badge goes back to the chapter's own words
await p.evaluate(() => { window.__enc.yaw.position.set(0, 1.62, 9); window.__enc.yaw.rotation.y = 0; });
await settle();
K.badgeRestored = await p.evaluate(() => {
  const d = window.__enc.kitDebug();
  return d.hotspot === null && document.getElementById('itxt').textContent !== 'Flip the switch';
});
/* v11.0: a hotspot SEEN BY LOOKING — the fixture's `mark` (dwell 0.5 s,
   aim 0.25 rad) fires with no press once the reticle has rested on it. Aim
   the lens at it from the spawn, poll for its conduct note (never a fixed
   wait, v8.7's law), and check that looking AWAY leaves it unfired first. */
await p.evaluate(() => { const e = window.__enc; e.yaw.position.set(0, 1.62, 2); e.yaw.rotation.y = Math.PI; e.pitch.rotation.x = 0; });
await settle();
K.dwellNotYet = await p.evaluate(() => !window.__enc.kitDebug().conduct.notes.includes('You looked at the mark.'));
await p.evaluate(() => { const e = window.__enc; e.yaw.rotation.y = 0; e.pitch.rotation.x = 0; });
await until(() => window.__enc.kitDebug().conduct.notes.includes('You looked at the mark.'), 20000).catch(() => {});
K.dwellFires = await p.evaluate(() => window.__enc.kitDebug().conduct.notes.includes('You looked at the mark.'));

/* v21.9: THE TWENTY-EIGHTH SEAM — a spot answered by a PRESS on what you look
   at (`pressAim`; Chad, of episode 3 chapter 3's shop: "I don't want this auto
   timer, instead the user either has to tap it, click it, or press E"). The
   fixture's sign and plaque sit 0.12 rad apart from the spawn, inside each
   other's 0.25 cones. Proven: neither is offered with the reticle off them; the
   badge names the one the reticle is NEARER; resting on one runs no timer at
   all; E presses it; and a tap on the other's mark presses that one. */
const aimFrom9 = (x, z) => p.evaluate(([x, z]) => { const e = window.__enc; e.yaw.position.set(0, 1.62, 9);
  e.yaw.rotation.y = Math.atan2(-x, -(z - 9)); e.pitch.rotation.x = 0; }, [x, z]);
const spotNow = () => p.evaluate(() => window.__enc.kitDebug().hotspot);
const readNotes = () => p.evaluate(() => window.__enc.kitDebug().conduct.notes.filter(n => n === 'You read the sign.' || n === 'You read the plaque.'));
/* v28.0 (R186): THE EIGHTIETH SEAM, THE AIM DOT. Absent (nothing armed that asks for it), no class and nothing drawn; with
   the plaque armed (it declares `aimDot`) and in view, the dot in the middle of this fine-pointer page; gone once the plaque
   is pressed (below, the tap on its mark) */
const aimDotNow = () => p.evaluate(() => { const d = document.getElementById('aimDot'), r = d && d.getBoundingClientRect();
  return { cls: document.body.classList.contains('aimdot'), shown: !!d && getComputedStyle(d).display !== 'none',
           mid: !!r && Math.abs(r.left + r.width / 2 - innerWidth / 2) <= 1 && Math.abs(r.top + r.height / 2 - innerHeight / 2) <= 1 }; });
await aimFrom9(-10.5, 0); await settle();
{ const a = await aimDotNow(); K.aimDotAbsent = !a.cls && !a.shown; }
await p.evaluate(() => { for (const h of window.__enc.stage.hotspots) if (h.id === 'sign' || h.id === 'plaque') h.armed = true; });
await settle();
{ const a = await aimDotNow(); K.aimDotShown = a.cls && a.shown && a.mid; }
await aimFrom9(0, -8); await settle();
K.pressNotOffAim = !['sign', 'plaque'].includes(await spotNow());
await aimFrom9(-10.5, 0);
await until(() => window.__enc.kitDebug().hotspot === 'sign', 20000).catch(() => {});
K.pressOffered = (await spotNow()) === 'sign';
await aimFrom9(-10.5, -2.5);
await until(() => window.__enc.kitDebug().hotspot === 'plaque', 20000).catch(() => {});
K.pressNearerCone = (await spotNow()) === 'plaque';
await aimFrom9(-10.5, 0);
await until(() => window.__enc.kitDebug().hotspot === 'sign', 20000).catch(() => {});
await p.waitForTimeout(2500);   // a NEGATIVE: nothing may fire, and no look-timer may even start
K.pressNoTimer = (await readNotes()).length === 0
  && await p.evaluate(() => { const h = window.__enc.stage.hotspots.find(x => x.id === 'sign'); return !h.done && !(h.dwellT > 0); });
await p.keyboard.press('KeyE');
await until(() => window.__enc.kitDebug().conduct.notes.includes('You read the sign.'), 20000).catch(() => {});
K.pressE = (await readNotes()).join('|') === 'You read the sign.';
await aimFrom9(-4, 0); await settle();   // the plaque's mark on screen, the reticle well off it
K.pressTapMark = await p.evaluate(() => {
  const e = window.__enc, m = e.hotMarkAt('plaque');
  if (!m || m.z > 1 || e.hotspotTap(3, 3) !== false) return false;
  return e.hotspotTap(m.x, m.y) === true && e.kitDebug().conduct.notes.includes('You read the plaque.');
});
await settle();
{ const a = await aimDotNow(); K.aimDotGone = !a.cls && !a.shown; }

/* v24.0: a spot with NO MARK (`mark: false`): arming it adds no mark to the screen, a tap where its mark would be does
   nothing, and with the reticle on it the badge still names it and E presses it */
const markCount = () => p.evaluate(() => [...document.querySelectorAll('#hotmarks .hmark')].filter(m => m.style.display !== 'none').length);
await aimFrom9(4, 0); await settle();   // the clue on screen, the reticle well off it
const marksBefore = await markCount();
await p.evaluate(() => { const h = window.__enc.stage.hotspots.find(x => x.id === 'clue'); h.armed = true; });
await settle();
K.noMarkDrawn = (await markCount()) === marksBefore;
K.noMarkTap = await p.evaluate(() => { const e = window.__enc, m = e.hotMarkAt('clue'); return !!m && m.z < 1 && e.hotspotTap(m.x, m.y) === false; });
await aimFrom9(10.5, 0);
await until(() => window.__enc.kitDebug().hotspot === 'clue', 20000).catch(() => {});
K.noMarkBadge = (await spotNow()) === 'clue';
await p.keyboard.press('KeyE');
await until(() => window.__enc.kitDebug().conduct.notes.includes('You found the clue.'), 20000).catch(() => {});
K.noMarkPress = await p.evaluate(() => window.__enc.kitDebug().conduct.notes.includes('You found the clue.'));

// torch: declared → the button is on the body, F toggles it, off again after
K.torchDeclared = await p.evaluate(() => {
  const d = window.__enc.kitDebug();
  return document.body.classList.contains('hasTorch') && !!d.torch && d.torch.on === false;
});
await p.keyboard.press('KeyF'); await settle();
K.torchToggles = ((await dbg()).torch || {}).on === true;
await p.keyboard.press('KeyF'); await settle();

/* v12.0: RIFLE MODE. The fixture declares a weapon with no model on the item
   `rifle`: nothing is out until the item is in the hand slot; equipping it
   puts `weaponUp` on the body; a shot from the spawn's line of sight hits
   the fixture's target and the chapter is told; three rounds run out; a
   reload costs the one spare magazine; taking the item away holsters it. */
K.weaponDeclared = await p.evaluate(() => {
  const d = window.__enc.kitDebug();
  return !!d.weapon && d.weapon.avail === false && d.weapon.rounds === 3 && d.weapon.mags === 1
    && !document.body.classList.contains('weaponUp');
});
K.weaponNotOutUnequipped = await p.evaluate(() => window.__enc.kit.fire() === false);
/* v13.1: the MUZZLE FLASH defaults to nothing. The fixture declares no
   `flash` key, so the engine must create no cone at all — which is the
   whole proof that the seam is opt-in and that episode 1, which declares
   no weapon whatever, cannot reach it. (A flash is checked here by its
   ABSENCE because the fixture's weapon has no model to hang one on; the
   cone itself is verified by render on the chapter that declares it.) */
K.weaponNoFlashByDefault = await p.evaluate(() => {
  const w = window.__enc.weaponProp && window.__enc.weaponProp();
  if (w) { let n = 0; w.traverse(o => { if (o.isMesh && o.material && o.material.blending === 2) n++; }); if (n) return false; }
  return !window.__enc.kitDebug().weapon.flash;
});
await p.evaluate(() => { window.__enc.kit.give('rifle'); window.__enc.kit.equip('rifle'); });
await until(() => document.body.classList.contains('weaponUp') && document.body.classList.contains('hasWeapon'), 15000).catch(() => {});
K.weaponOutWhenEquipped = await p.evaluate(() => document.body.classList.contains('weaponUp') && window.__enc.kitDebug().weapon.avail === true);
/* v27.0 (Chad, 18 Nov: "I think the aim button is pointless and you can remove it"): a weapon with no zoom (the fixture's
   declares none) draws no AIM; and with no icon declared its fire button keeps its word */
K.weaponNoAimWithoutZoom = await p.evaluate(() => {
  const b = document.body, aim = document.getElementById('aimBtn'), fb = document.getElementById('fireBtn');
  const word = fb.querySelector('[data-t="hud.fire"]'), ico = fb.querySelector('.wpnIco-spray');
  const r = { noAim: b.classList.contains('wpnNoAim'), aimHidden: getComputedStyle(aim).display === 'none',
              word: getComputedStyle(word).display !== 'none', ico: getComputedStyle(ico).display === 'none', icoClass: !b.classList.contains('wpnIco-spray') };
  console.log('weaponNoAimWithoutZoom', JSON.stringify(r));
  return r.noAim && r.aimHidden && r.word && r.ico && r.icoClass;
});
/* v27.0 (the sixty-seventh seam, R140): THE FIRE BUTTON'S GLOW. Never asked (the rifle, as here), the button is exactly as
   it was: no class, no animation, nothing drawn round it. Asked while it can be pressed: the breathing (wpnBreath) and the
   light round it (::before, wpnGlow) in the water's colour, the gold when the water is gold; still while the chapter's
   rule refuses the shot (wpnBlocked), back when it allows it; let go by kit.weaponGlow(false). (kitReset's clear and the
   refusal with no weapon are proved with the kit's other clears, below) */
K.weaponGlowSeam = await p.evaluate(() => {
  const E = window.__enc, b = document.body, fb = document.getElementById('fireBtn'), R = {};
  const anim = () => getComputedStyle(fb).animationName, ring = () => getComputedStyle(fb, '::before');
  R.offByDefault = !b.classList.contains('wpnGlow') && anim() === 'none' && ring().content === 'none' && E.weaponGlowOn() === false;
  R.asked = E.kit.weaponGlow(true) === true && b.classList.contains('wpnGlow') && E.weaponGlowOn() === true;
  R.breathes = /wpnBreath/.test(anim()) && /wpnGlow/.test(ring().animationName) && ring().content !== 'none';
  R.waterColour = /150, 225, 255/.test(ring().boxShadow);
  E.kit.sprayColor(0xffc24a);
  /* (the gold is the engine's own reading of the water's colour, three's linear values, as the button's border has it:
     the light is read against the button's own --wg, never a typed number) */
  { const wg = fb.style.getPropertyValue('--wg'); R.goldColour = !!wg && ring().boxShadow.includes(wg.split(',').map(Number).join(', '))
      && !/150, 225, 255/.test(ring().boxShadow); }
  E.kit.sprayColor(null);
  R.colourBack = /150, 225, 255/.test(ring().boxShadow) && !fb.style.getPropertyValue('--wg');
  E.kit.weaponBlock('No.');
  R.stillWhenRefused = anim() === 'none' && ring().content === 'none';
  E.kit.weaponBlock(null);
  R.backWhenAllowed = /wpnBreath/.test(anim());
  R.letGo = E.kit.weaponGlow(false) === true && !b.classList.contains('wpnGlow') && anim() === 'none' && ring().content === 'none';
  console.log('weaponGlowSeam', JSON.stringify(R));
  return Object.values(R).every(v => v === true);
});
await p.evaluate(() => { const e = window.__enc; e.yaw.position.set(0, 1.62, 9); e.yaw.rotation.y = 0; e.pitch.rotation.x = 0; });
await settle();
K.weaponHits = await p.evaluate(() => {
  const e = window.__enc; const ok = e.kit.fire();
  const d = e.kitDebug();
  return ok === true && d.weapon.rounds === 2 && d.conduct.notes.includes('You hit the target.');
});
/* v14.3: THE REFUSED SHOT. A chapter may forbid firing (Chad, on the live
   range: "disable shooting until the player actually reaches lane 6 ... The
   HUD ui should say something like 'Shooting only allowed at lane 6' if
   player tries to shoot anywhere else"), and the promise is not only that
   the press is eaten but that the reason is ON THE SCREEN — a dead trigger
   with nothing to read is what v12.2 spent a release fixing. Nothing is
   spent either: the round count must be exactly where it was. The fixture
   proves the seam so the chapter cannot hide a bug in it (v12.0's rule),
   and episode 1 declares no weapon, so none of it can run there. */
K.weaponBlockRefuses = await p.evaluate(() => {
  const e = window.__enc;
  e.kit.weaponBlock('NOT FROM HERE');
  const ok = e.kit.fire();
  const d = e.kitDebug(), el = document.getElementById('nofire');
  return ok === false && d.weapon.rounds === 2 && d.weapon.block === 'NOT FROM HERE'
    && document.body.classList.contains('wpnBlocked')
    && !!el && el.classList.contains('on') && el.textContent === 'NOT FROM HERE';
});
K.weaponBlockClears = await p.evaluate(() => {
  const e = window.__enc;
  e.kit.weaponBlock(null);
  const el = document.getElementById('nofire');
  return e.kitDebug().weapon.block === null && !document.body.classList.contains('wpnBlocked')
    && !!el && !el.classList.contains('on');
});
/* v12.2: POLLED, not waited. The rounds go to zero inside weaponFire(), but
   the pill's `empty` class is painted by weaponFrame — so on a box drawing
   about one frame a second a 120 ms wait can land BEFORE any frame has run
   and read a pill that is correct but not yet repainted. Measured: rounds 0
   and `weaponEmptyRefuses` true in the same breath, with the class still
   off. That is v8.7's law (a fixed wait in a harness is a coin toss) met in
   the one check written after it. The assertion is unchanged — both halves
   still have to be true — it is only given a frame to happen on.
   `fireGap` is 0.34 s, so the presses are spaced past it as well. */
await p.waitForTimeout(400);
await p.keyboard.press('Space'); await p.waitForTimeout(400);
await p.keyboard.press('Space'); await p.waitForTimeout(400);
await until(() => { const d = window.__enc.kitDebug(); return d.weapon.rounds === 0
  && document.getElementById('ammo').classList.contains('empty'); }, 20000).catch(() => {});
K.weaponRunsDry = await p.evaluate(() => { const d = window.__enc.kitDebug(); return d.weapon.rounds === 0 && document.getElementById('ammo').classList.contains('empty'); });
K.weaponEmptyRefuses = await p.evaluate(() => window.__enc.kit.fire() === false && window.__enc.kitDebug().weapon.rounds === 0);
await p.keyboard.press('KeyR'); await settle();
K.weaponReloads = await p.evaluate(() => { const d = window.__enc.kitDebug(); return d.weapon.rounds === 3 && d.weapon.mags === 0; });
K.weaponInSave = await p.evaluate(() => { const st = window.__enc.worldState(); return !!st.weapon && st.weapon.rounds === 3 && st.weapon.mags === 0; });
await p.evaluate(() => window.__enc.kit.take('rifle'));
await until(() => !document.body.classList.contains('weaponUp'), 15000).catch(() => {});
K.weaponHolsters = await p.evaluate(() => !document.body.classList.contains('weaponUp') && window.__enc.kitDebug().weapon.avail === false);

/* v27.0: HIS OWN HANDS (the fifty-first seam), proved over the rifle the fixture declares: a weapon of `hands: 'own'`
   forced out takes the hands into its pose and the left hand holds what kit.weaponHold gave it; FIRE spends a round,
   flicks (p rises above 0 and comes back), throws drops and still reports to the chapter; the HUD says the chapter's
   words; RELOAD dips (p below 0), owns the hands until the dip is done and fills the bowl again with no magazine
   counted; a chapter's refusal is said under the reticle and nothing is filled; put away, the pose and the bowl go;
   and the rifle's declaration comes back as it was */
/* (v27.0: a trace of sanity and state while the checks run, printed when a check finds the run already lost: the
   fixture's own ghost drains on wall time, and run 5 and 6 fainted somewhere between here and the amulet) */
await p.evaluate(() => { const E = window.__enc; window.__sanTrace = []; let ls = null, lst = null;
  setInterval(() => { const s = Math.round(E.stats.sanity), st = E.getState();
    if (ls === null || Math.abs(s - ls) >= 3 || st !== lst) { window.__sanTrace.push([Math.round(performance.now() / 1000), s, st, window.__lbl || '']); ls = s; lst = st; } }, 500); });
const lbl = (l) => p.evaluate(x => { window.__lbl = x; }, l);
/* (v30.0, 8 Dec 2026, build 32) A SECTION'S START: its name, for the note of where a run was lost, AND HIS SANITY PUT
   BACK TO FULL. The fixture's ghost drains it on WALL time while she is present, and from the bed to the tug of war
   1,250 lines of checks ran on a few pins set when the box was faster: on a slower day the run fainted in that stretch
   ("bed at 425 s", "at 435 s", "at 452 s": the same on build 31's bytes and on build 32's, so not either build's), and
   every check after it read a run already lost, down to a button that was never shown and a wait that timed out. None
   of these sections tests the sanity he arrives with: each sets its own where it reads it */
const mark = async (l) => { await lbl(l); await p.evaluate(() => { const e = window.__enc; if (e.getState() !== 'lost') e.stats.sanity = 100; }); };
await lbl('own');
/* (build 10: where a loss comes, named: the section's label and the page's second, read by the tag button's parts; the
   fixture's ghost drains sanity by the clock, and on this box two runs of six fainted somewhere no pin held) */
await p.evaluate(() => { window.__lostWatch = setInterval(() => { if (!window.__lostAt && window.__enc.getState() === 'lost')
  window.__lostAt = (window.__lbl || '') + ' at ' + Math.round(performance.now() / 1000) + ' s'; }, 250);
  /* (24 Dec 2026, the first runs on a real graphics card: this test was written for a box that draws a frame a second, whose clamped clock lets the ghost take little; at sixty frames a second she drains him in real time, and a run was lost between two pins. From here on he is never let near a faint: under 25 he is put
     back to full, as the tug of war's own keeper does under 50; `__noPin` stands both aside, and nothing here waits for a faint that way) */
  setInterval(() => { const E = window.__enc, s = E.stats.sanity; if (!window.__noPin && s > 0 && s < 25 && E.getState() !== 'lost') E.stats.sanity = 100; }, 250); });
/* (A WAIT OF A FEW FRAMES IS A FEW FRAMES AND A THIRD OF A SECOND, here and in every wait below: `frames(4)` was four seconds on the box this was written for, and on a real card it is 66 ms, in the middle of a button's own slide back to its place: six checks of the party's tiles read a thing still on its way) */
/* (and where the run stops short, WHERE and in what state, instead of a bare timeout) */
process.on('uncaughtException', async (e) => { console.log('STOPPED:', String(e && e.message).split('\n')[0], '|', (String(e && e.stack).match(/fixturetest\.mjs:\d+/) || [''])[0]);
  try { console.log('AS IT STOPPED', await Promise.race([p.evaluate(() => JSON.stringify({ label: window.__lbl, state: window.__enc.getState(), lostAt: window.__lostAt || null, sanity: Math.round(window.__enc.stats.sanity), last: (window.__sanTrace || []).slice(-8) })), new Promise(r => setTimeout(() => r('the page does not answer'), 5000))])); } catch (x) { console.log('AS IT STOPPED: the page is gone', String(x.message).split('\n')[0]); }
  console.log('FALSE SO FAR', JSON.stringify(Object.entries(K).filter(([k, v]) => v !== true).map(([k]) => k))); process.exit(1); });
K.ownSeam = await p.evaluate(async () => {
  const E = window.__enc, R = {};
  const frames = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  const poll = async (fn, ms) => { const t0 = performance.now(); while (!fn()) { if (performance.now() - t0 > ms) return false; await frames(1); } return true; };
  const rifle = window.__CHAPTERS__.chtest.weapon;
  R.declared = E.weaponDeclare({ hands: 'own', pose: 'bowl', rounds: 3, endless: true, fireGap: 0.05, spray: { count: 6 },
                                 words: { fire: 'FLICK', reload: 'DIP' }, shot: 'uiclick', reload: 'uiclick', empty: 'uiclick' });
  const bowl = E.camera.clone(); bowl.name = 'bowlproxy';            // any Object3D will do for the hand to carry
  E.kit.weaponHold(bowl, { pos: [0, -0.04, -0.12] });
  E.kit.weaponOut(true);
  R.posed = await poll(() => { const s = E.ownState(); return s.shown && s.pose === 'bowl' && s.held; }, 60000);
  R.words = E.ownState().fire.startsWith('FLICK');
  let maxP = 0;
  const logA = E.weaponLog.length;
  R.fires = E.kit.fire() === true && E.ownState().rounds === 2 && E.ownState().anim === 'flick';
  /* (24 Dec 2026: looked at on every drawn frame of a clock that goes 33 ms a frame: it is up and back in a third of a second, and was read every third of one) */
  window.__clk.step(33); for (let i = 0; i < 120 && E.ownState().anim !== null; i++) { await window.__clk.frames(1); maxP = Math.max(maxP, E.ownState().p); } await window.__clk.go();
  R.flicks = E.ownState().anim === null && maxP > 0.5;
  R.logged = E.weaponLog.length === logA + 1 && E.weaponLog[E.weaponLog.length - 1].empty !== true;   // the round went through the shot path (onShot is called on it)
  /* (18 Nov) the drops are thrown inside fire() itself and live half a second: read them on the spot. Two frames first
     (four seconds on a loaded software renderer) let them land and fade before the first look, and the check failed on
     a flick the game had thrown (the drives saw every one) */
  const fired2 = E.kit.fire(), d0 = E.ownState().drops; await frames(2);
  R.thrown = fired2 === true && (d0 > 0 || await poll(() => E.ownState().drops > 0 || E.ownState().drawn > 0, 20000));
  /* the dip */
  let minP = 0;
  R.dips = E.kit.reload() === true && E.ownState().rounds === 3 && E.ownState().busy === 'reload';
  R.dipBlocksFire = E.kit.fire() === false;
  R.dipDone = await poll(() => { minP = Math.min(minP, E.ownState().p); return E.ownState().busy === null && E.ownState().anim === null; }, 60000) && minP < -0.5;
  R.fullNoop = E.kit.reload() === false;                                   // a full bowl: nothing to do
  /* a refusal where he stands: said, nothing filled */
  E.kit.fire(); await frames(1);
  const st = E.stage, had = st.reloadRefusal; st.reloadRefusal = () => 'Dip it in the large bowl.';
  R.refused = E.kit.reload() === false && E.ownState().rounds === 2 && (document.getElementById('nofire').textContent || '') === 'Dip it in the large bowl.';
  st.reloadRefusal = had;
  /* (v27.0, R133, R136) the reload button drawn unless a declaration says otherwise; then a refill that is a TAP ON THE
     STAGE'S MARK (stage.reloadHits), the button gone, R still reloading, and the dry flick's words for a mouse */
  const rb = document.getElementById('reloadBtn'), px0 = E.pitch.rotation.x;   // (its flicks kick the view up: put back below)
  R.buttonByDefault = !document.body.classList.contains('wpnNoReload') && getComputedStyle(rb).display !== 'none';
  R.noButton = E.weaponDeclare({ hands: 'own', pose: 'bowl', rounds: 3, endless: true, fireGap: 0.05, reloadButton: false, dipSecs: [0, 0, 0],
                                 words: { fire: 'FLICK', reload: 'DIP', empty: 'Press R to reload.', emptyTouch: 'Tap the mark.' },
                                 shot: 'uiclick', reload: 'uiclick', empty: 'uiclick' })
    && await poll(() => document.body.classList.contains('weaponUp'), 60000)
    && document.body.classList.contains('wpnNoReload') && getComputedStyle(rb).display === 'none';
  const hadHits = st.reloadHits;
  st.reloadHits = (x, y) => Math.hypot(x - 40, y - 40) < 12;
  R.noHitsBefore = typeof hadHits !== 'function';
  await new Promise(r => setTimeout(r, 80));      // (its shots are 0.05 s apart at the least: on a real card the last one was nearer than that)
  R.tapSpent = E.kit.fire() === true && E.ownState().rounds === 2;
  R.tapMisses = E.weaponReloadTap(300, 300) === false && E.ownState().rounds === 2;
  R.tapReloads = E.weaponReloadTap(40, 40) === true && E.ownState().rounds === 3;
  R.tapFullIsTheMarks = E.weaponReloadTap(40, 40) === true && E.ownState().rounds === 3;   // the mark's tap, the bowl full
  await poll(() => E.ownState().busy === null, 60000);
  st.reloadHits = hadHits;
  R.tapNeedsHits = E.weaponReloadTap(40, 40) === false;                                     // a stage without one: as it was
  R.keyStillReloads = await (async () => { await new Promise(r => setTimeout(r, 80)); return E.kit.fire() === true && E.ownState().rounds === 2
    && await poll(() => E.ownState().busy === null, 60000) && E.kit.reload() === true && E.ownState().rounds === 3; })();
  /* dry: the mouse's words (this page has no touch), never the touch screen's */
  await poll(() => E.ownState().busy === null, 60000);
  for (let i = 0; i < 3; i++) { await new Promise(r => setTimeout(r, 80)); E.kit.fire(); }      // (80 ms BEFORE each, the first too: refused as too soon, one round was left and the bowl never read dry)
  await new Promise(r => setTimeout(r, 80)); E.kit.fire();
  R.dryWords = (document.getElementById('nofire').textContent || '') === 'Press R to reload.';
  E.pitch.rotation.x = px0;   // (five flicks' kicks, 0.06 rad, carried into the bed's test and lifted the bed out of view)
  /* put away */
  E.kit.weaponOut(false);
  R.putAway = await poll(() => { const s = E.ownState(); return !s.shown && !s.held && s.pose !== 'bowl'; }, 60000);
  /* and the rifle back as it was */
  E.kit.weaponOut(null);
  R.rifleBack = E.weaponDeclare(rifle) && E.ownState().fire.startsWith('FIRE') && E.kitDebug().weapon.rounds === 3
    && !document.body.classList.contains('wpnNoReload');                                 // (R133) and its reload button with it
  /* and taken down while out (weaponOut(null) puts an undeclared-item weapon out again), the hands are given back too:
     the bowl's pose eases away instead of standing (it stood, and the praying hands below found it) */
  R.poseGiven = await poll(() => E.ownState().pose !== 'bowl' && !E.ownState().shown, 60000);
  window.__ownSeam = R;
  return Object.values(R).every(v => v === true);
}).catch((e) => { console.log('ownSeam threw', e && e.message); return false; });
if (!K.ownSeam) console.log('ownSeam parts:', JSON.stringify(await p.evaluate(() => window.__ownSeam || null)));

// v7.1: a fade in play — the kit's black goes up and comes down on the cutscene element
K.fadeInPlay = await p.evaluate(() => { window.__enc.kit.fade(1, 0.2); return true; })
  .then(() => p.waitForFunction(() => window.__enc.kitDebug().fade > 0.95, null, { timeout: 30000 }))
  .then(() => p.evaluate(() => +getComputedStyle(document.getElementById('cineFade')).opacity > 0.95))
  .then(up => p.evaluate(() => { window.__enc.kit.fade(0, 0.2); return true; })
    .then(() => p.waitForFunction(() => window.__enc.kitDebug().fade < 0.05, null, { timeout: 30000 }))
    .then(() => p.evaluate(() => +getComputedStyle(document.getElementById('cineFade')).opacity < 0.05))
    .then(down => up && down))
  .catch(() => false);
await settle();

// v16.1: a scene change warmed under the black — kit.warm() resolves with a time, and the loading word is gone after
K.warmUnderBlack = await p.evaluate(() => { window.__enc.kit.fade(1, 0.1); return true; })
  .then(() => p.waitForFunction(() => window.__enc.kitDebug().fade > 0.95, null, { timeout: 30000 }))
  .then(() => p.evaluate(() => window.__enc.kit.warm().then(ms => Number.isFinite(ms) && ms >= 0)))
  .then(ok => p.evaluate(() => document.getElementById('worldLoad').classList.contains('hide')).then(h => ok && h))
  .then(ok => p.evaluate(() => { window.__enc.kit.fade(0, 0.1); return true; })
    .then(() => p.waitForFunction(() => window.__enc.kitDebug().fade < 0.05, null, { timeout: 30000 }))
    .then(() => ok))
  .catch(() => false);
await settle();

// v16.4: THE GROUND — the stage's groundAt: the eye rides a platform, a ramp is walkable, a wall is not
K.groundSeam = await p.evaluate(async () => {
  const E = window.__enc, near = (a, b, e = 0.03) => Math.abs(a - b) < e;
  const read = E.groundAt(9.3, 0) === 0.9 && near(E.groundAt(7.1, 0), 0.45) && E.groundAt(0, 9) === 0;
  E.yaw.position.set(9.3, 1.62, 0);
  const frames = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  await frames(4);
  const rides = near(E.yaw.position.y, 0.9 + 1.62, 0.06);
  E.yaw.position.set(7.9, 1.62, 0);   await frames(2);
  const ramp = !E.collideAt(8.3, 0);                 // up the ramp onto the platform: 0.12 m, a step
  E.yaw.position.set(8.0, 1.62, 1.0); await frames(2);
  const wall = E.collideAt(8.35, 1.0);               // straight at its side from the floor: 0.9 m, a wall
  E.yaw.position.set(0, 1.62, 9);     await frames(4);
  const back = near(E.yaw.position.y, 1.62, 0.06);
  return read && rides && ramp && wall && back;
}).catch(() => false);
await settle();

// v16.5: THE PRAYING HANDS — kit.pray brings both hands to scChant's clasp and takes them back to the rest exactly
await lbl('pray');
K.praySeam = await p.evaluate(async () => {
  const E = window.__enc;
  const frames = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  await frames(2);
  const rest = E.prayDebug();
  /* v19.3: the left hand is a copy of the right, and the right's root is the
     torch and rifle swap's switch: a copy made while a rifle was out came out
     HIDDEN for the rest of the session. Made here with the right hand's root
     hidden, it must still be drawn when the clasp comes up. */
  const root = E.rightHand().parent, was = root.visible;
  root.visible = false; E.prayArmRebuild(); root.visible = was;
  E.kit.pray(true, { secs: 0.05 });
  const t0 = performance.now();
  while (E.prayDebug().k < 1 && performance.now() - t0 < 30000) await frames(1);
  const up = E.prayDebug();
  const clasp = up.k === 1 && up.left && up.leftDrawn && Math.abs(up.ay - (-0.235)) < 0.002 && E.kit.praying();
  E.kit.pray(false, { secs: 0.05 });
  const t1 = performance.now();
  while ((E.prayDebug().k > 0 || E.prayDebug().left) && performance.now() - t1 < 30000) await frames(1);
  await frames(2);
  const down = E.prayDebug();
  return clasp && !down.left && !E.kit.praying() && down.ax === rest.ax && down.ay === rest.ay;
}).catch(() => false);
await settle();

/* v23.0: A CHAPTER IN THE WORKS (the forty-second seam) — a chapter that declares `preview` is registered and out of
   the run: never the next chapter, and on the selector a locked stop that says so. Proven on a chapter of the run
   that is NOT in the works, made so for a moment and put back, so the proof holds whichever chapter is in the works
   (or none): with episode 1 chapter 2 in the works, chapter 1's next is chapter 3, and chapter 2's stop is locked and
   marked; put back, chapter 1's next is chapter 2 again. */
K.previewSeam = await p.evaluate(() => {
  const E = window.__enc, C = window.__CHAPTERS__;
  if (!C || !C.ch1 || !C.ch2 || !C.ch3 || !E.chapterNext || !E.chapterStops) return false;
  const before = E.chapterNext('ch1') === 'ch2' && !E.isPreview('ch2');
  const had = Object.prototype.hasOwnProperty.call(C.ch2, 'preview'), was = C.ch2.preview;
  C.ch2.preview = true;
  let held = false;
  try {
    const row = (E.chapterStops(1) || []).find(x => x && x.k === 'ch2');
    held = E.isPreview('ch2') && E.chapterNext('ch1') === 'ch3' && !!row && row.s === 'locked' && row.preview === true;
  } finally { if (had) C.ch2.preview = was; else delete C.ch2.preview; }
  const back = E.chapterNext('ch1') === 'ch2' && !E.isPreview('ch2');
  return before && held && back;
}).catch(() => false);
await settle();

/* v22.0: THE TREMBLE (the thirty-second seam) — kit.tremble(1) shakes the
   viewmodel's root a little every frame (the offset moves and is non-zero),
   and back at 0 nothing at all is laid on: the offset is exactly zero, so a
   chapter that never calls it draws what it always drew */
K.trembleSeam = await p.evaluate(async () => {
  const E = window.__enc;
  const frames = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  const still0 = E.tremble();
  E.kit.tremble(1, { secs: 0 });
  await frames(3);
  const a = E.tremble(); await frames(2); const b = E.tremble();
  const shakes = a.k === 1 && (Math.abs(a.ox) + Math.abs(a.or)) > 0 && (a.ox !== b.ox || a.or !== b.or);
  E.kit.tremble(0, { secs: 0 });
  await frames(3);
  const c = E.tremble();
  return still0.ox === 0 && still0.or === 0 && shakes && c.k === 0 && c.ox === 0 && c.oy === 0 && c.or === 0;
}).catch(() => false);
await settle();

/* v26.0: THE PLAY LENS (the forty-seventh seam) — kit.lens(40) narrows the world's lens in play and kit.lens(null)
   gives the world's own back; until a chapter asks, nothing here writes the lens at all (took is false and the angle is
   the world's); a film takes the lens at its start, and the chapter's borrowed one is let go there */
K.lensSeam = await p.evaluate(async () => {
  const E = window.__enc;
  const frames = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  const a = E.lens();
  E.kit.lens(40, { secs: 0 }); await frames(3);
  const b = E.lens();
  E.kit.lens(null, { secs: 0 }); await frames(3);
  const c = E.lens();
  return a.took === false && a.fov === 72 && b.took === true && Math.abs(b.fov - 40) < 1e-6 && c.took === false && c.fov === 72;
}).catch(() => false);
/* it eases (some angle between the two is drawn on the way), and arrives exactly */
K.lensEases = await p.evaluate(async () => {
  const E = window.__enc; const seen = new Set();
  E.kit.lens(50, { secs: 1.2 });
  const t0 = performance.now();
  await new Promise(res => { const f = () => { seen.add(+E.lens().fov.toFixed(2)); if (performance.now() - t0 > 4000 || E.lens().fov === 50) res(); else requestAnimationFrame(f); }; requestAnimationFrame(f); });
  const mid = [...seen].some(v => v < 72 && v > 50), end = E.lens().fov === 50;
  E.kit.lens(null, { secs: 0 }); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  return mid && end && E.lens().fov === 72;
}).catch(() => false);
/* THE HUSH (the forty-eighth seam) — kit.hush(1) lays a low-pass between the background bus and the master, and at 0
   the filter is OUT of the path again (wired false: the bus goes to the master as it always did); a chapter that never
   asks never has the node made */
K.hushSeam = await p.evaluate(async () => {
  const E = window.__enc;
  const frames = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  const a = E.hush();
  E.kit.hush(1, { secs: 0 }); await frames(3);
  const b = E.hush();
  E.kit.hush(0.5, { secs: 0 }); await frames(2);
  const m = E.hush();
  E.kit.hush(0, { secs: 0 }); await frames(3);
  const c = E.hush();
  /* (v28.0, R157: the bus's level held down with it, `floor` at k 1: a call that asks for one lays a gain after the filter
     at 1 - (1 - floor) k; a call that asks for none has no gain in the path; at 0 neither is) */
  E.kit.hush(0.5, { secs: 0, floor: 0.2 }); await frames(2);
  const f = E.hush();
  E.kit.hush(0.5, { secs: 0 }); await frames(2);
  const g = E.hush();
  E.kit.hush(0, { secs: 0 }); await frames(2);
  const h = E.hush();
  /* (with no sound yet the bus does not exist and nothing can be wired: then only the level is checked) */
  const wired = !b.bus || (b.wired === true && b.hz <= 430 && m.wired === true && m.hz > 430 && m.hz < 18000 && c.wired === false);
  const floored = !f.bus || (f.wired === true && f.gained === true && f.level === 0.6 && g.wired === true && g.gained === false && g.level === 1 && h.wired === false && h.gained === false);
  return a.k === 0 && a.wired === false && a.node === false && a.gainNode === false && b.k === 1 && m.k === 0.5 && c.k === 0 && wired
      && b.gained === false && f.floor === 0.2 && g.floor === 1 && h.k === 0 && floored;
}).catch(() => false);
/* THE DRAWING BUDGET (the forty-ninth seam, v26.1) — a chapter's `render.phoneRatio` lets a phone draw it at that many
   pixels a point (never more than its screen has); a chapter that declares nothing has a phone's own (2 since v26.1,
   Chad's "full sharpness"); a desktop keeps its 2 whatever is declared. The function both ways, and this page's renderer
   at what it gives the fixture here */
K.renderSeam = await p.evaluate(() => {
  const E = window.__enc, f = E.pixelRatioFor, fx = window.__CHAPTERS__.chtest, none = {};
  return !!(fx && fx.render && fx.render.phoneRatio === 1.9) && f(fx, true, 3) === 1.9 && f(fx, true, 1.5) === 1.5
      && f(none, true, 3) === 2 && f(null, true, 3) === 2 && f(none, true, 1.5) === 1.5 && f(fx, false, 3) === 2 && f(none, false, 1) === 1
      && E.renderer.getPixelRatio() === f(fx, false, devicePixelRatio);
}).catch(() => false);
/* v32.0 (R68 of episode 5 chapter 4) · HOW FAR THE LENS DRAWS (the ninetieth seam) — a chapter's `render.far` is the
   camera's far plane; a chapter that declares none (the fixture: its `render` holds only a phone's ratio) keeps 160, exactly
   as always. The function both ways, and this page's camera at what it gives the fixture */
/* ---- v34.0: THE EXPRESSION ENGINE (the hundred-and-tenth seam: `ctx.faces`, src/faces). facesAbsent: a chapter that plays no face by it asks for
   nothing and draws nothing by it. facesClock: a face is a function of its script and the clock, the same on the way there and back, no strength out
   of its range. facesDrawn: a skin whose shapes ride our own list a point is the picture three.js itself draws of them. facesLight: two movements
   that undo one another undo their light too (said in the skin's own area), where finished directions leave a dark band: held against the skin really
   moved, its direction worked out from its own triangles */
/* FACES-PROOF */
{ const facesProof = await p.evaluate(async () => {
    const E = window.__enc, F = E.stage.faces, T = E.stage.three, R = { absent: {}, clock: {}, drawn: {}, light: {} }; window.__fxKit = { F, T };      // (kept for the film's focus, far below, where the world is another chapter's: focusFace)
    R.absent.given = !!F && ['face', 'ready', 'person', 'load', 'fxLay', 'fxHook', 'fxSet', 'hdOf'].every(k => typeof F[k] === 'function');
    R.absent.asked = !performance.getEntriesByType('resource').some(r => /\/(p\w+faces|faces-)[^/]*\.json/.test(r.name));
    /* the clock */
    { const P = F.person({ seed: 3, lead: 'left', shows: 1, blink: 3.2, head: 0.8 }), score = { secs: 2.4, end: 2.2, ev: [[1, 0.7, 0.2, 0.5, 1.4, 0.5], [4, 0.5, 0.4, 0.6, 1.6, 0.4], [12, 0.4, 1.2, 1.5, 2.0, 0.4]], beat: [], blink: [[1.1, 1]], look: [], pose: [], hear: {}, still: null };
      const q = F.ready({ say: [{ t: 0, key: 'x', score, track: null }], hear: [], mood: [], looks: false, look: [{ t: -1e4, at: 'lens', now: true }], react: [{ t: 3, name: 'startle', k: 0.8 }] }, {}), at = (t) => { const o = new Float64Array(F.M); F.face(P, q, t, { eyes: { x: 0, y: 0 }, live: t, gap: null }, o); return o; }, ts = [0.1, 0.8, 1.15, 1.9, 3.1, 4.5], one = ts.map(at); at(9); at(0); const two = [...ts].reverse().map(at).reverse();
      R.clock.same = one.every((o, i) => o.every((v, j) => v === two[i][j])); R.clock.moves = one[1].some((v, j) => Math.abs(v - one[0][j]) > 0.2); R.clock.whole = one.every(o => o.every((v, j) => Number.isFinite(v) && v <= 1.0001 && (v >= -1e-6 || /Look/.test(F.NAMES[j])))); }
    /* a small skin with a brow in it: one movement presses it down into a fold, another lifts the same places back */
    const n = 48, mk = () => { const g = new T.PlaneGeometry(2, 2, n, n), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.25 * Math.exp(-6 * (y * y)) * Math.cos(x)); } g.computeVertexNormals(); return g; };
    const g0 = mk(), P0 = Float32Array.from(g0.attributes.position.array), N0 = Float32Array.from(g0.attributes.normal.array), C = P0.length / 3, ix = g0.index.array;
    const down = new Float32Array(C * 3), up = new Float32Array(C * 3); for (let i = 0; i < C; i++) { const y = P0[i * 3 + 1], b = Math.exp(-14 * (y - 0.25) ** 2) * Math.exp(-1.5 * P0[i * 3] ** 2); down[i * 3 + 1] = -0.42 * b; down[i * 3 + 2] = 0.10 * b; up[i * 3 + 1] = 0.36 * b; }
    const area = (P) => { const A = new Float64Array(C * 3); for (let t = 0; t < ix.length; t += 3) { const [a, b, c] = [ix[t] * 3, ix[t + 1] * 3, ix[t + 2] * 3], x = P[b] - P[a], y = P[b + 1] - P[a + 1], z = P[b + 2] - P[a + 2], u = P[c] - P[a], v = P[c + 1] - P[a + 1], w = P[c + 2] - P[a + 2], q = [y * w - z * v, z * u - x * w, x * v - y * u]; for (const i of [a, b, c]) for (let j = 0; j < 3; j++) A[i + j] += q[j]; } return A; }, nz = (A) => { const o = new Float32Array(A.length); for (let i = 0; i < A.length; i += 3) { const l = Math.hypot(A[i], A[i + 1], A[i + 2]) || 1; o[i] = A[i] / l; o[i + 1] = A[i + 1] / l; o[i + 2] = A[i + 2] / l; } return o; };
    const plus = (...L) => { const P = Float32Array.from(P0); for (const [d, w] of L) for (let i = 0; i < P.length; i++) P[i] += d[i] * w; return P; }, A0 = area(P0), finished = (d) => { const q = nz(area(plus([d, 1]))); return q.map((v, i) => v - N0[i]); }, byArea = (d) => { const A = area(plus([d, 0.6])), o = new Float32Array(A.length); for (let i = 0; i < A.length; i += 3) { const l = Math.hypot(A0[i], A0[i + 1], A0[i + 2]) * 0.6; for (let j = 0; j < 3; j++) o[i + j] = (A[i + j] - A0[i + j]) / l; } return o; };
    const cam = new T.PerspectiveCamera(40, 1, 0.1, 10); cam.position.set(0, 0, 3.2); const scene = new T.Scene(); scene.add(new T.AmbientLight(0xffffff, 0.35)); const L = new T.DirectionalLight(0xffffff, 2.2); L.position.set(0.3, 1.2, 1.6); scene.add(L); const rt = new T.WebGLRenderTarget(200, 200), r = E.renderer;
    const shot = (m) => { scene.add(m); const was = r.getRenderTarget(), au = r.autoClear; r.setRenderTarget(rt); r.autoClear = true; r.render(scene, cam); const px = new Uint8Array(200 * 200 * 4); r.readRenderTargetPixels(rt, 0, 0, 200, 200, px); r.setRenderTarget(was); r.autoClear = au; scene.remove(m); return px; }, apart = (a, b) => { let s = 0, w = 0, k = 0, far = 0; for (let i = 0; i < a.length; i += 4) { const d = Math.abs(a[i] - b[i]); s += d; w = Math.max(w, d); if (d > 16) far++; k++; } return [s / k, w, 100 * far / k]; }, mat = () => new T.MeshStandardMaterial({ color: 0xc09070, roughness: 0.8, metalness: 0, side: T.DoubleSide });
    const morph = (na, nb) => { const g = mk(); g.morphAttributes = { position: [down, up].map(d => new T.BufferAttribute(d, 3)), normal: [na, nb].map(d => new T.BufferAttribute(Float32Array.from(d), 3)) }; g.morphTargetsRelative = true; const m = new T.Mesh(g, mat()); m.updateMorphTargets(); m.morphTargetDictionary = { down: 0, up: 1 }; return m; };
    const lay = (m) => { const X = F.fxLay(T, m, { still: 1e-5, blink: ['none', 'none2'] }); m.material.onBeforeCompile = (sh) => F.fxHook(sh, X, { lids: false }); m.material.customProgramCacheKey = () => 'faces-proof' + (X.area ? 'a' : ''); return X; }, set = (m, X, a, b) => { m.morphTargetInfluences = undefined; F.fxSet(X, [a, b]); };
    const own = morph(finished(down), finished(up)); own.morphTargetInfluences = [0.4, 0.15]; const list = morph(finished(down), finished(up)), XL = lay(list); set(list, XL, 0.4, 0.15); const d1 = apart(shot(own), shot(list)); R.drawn.same = d1[0] < 0.6; R.drawn._off = d1;
    const moved = (a, b) => { const g = mk(); g.attributes.position.array.set(plus([down, a], [up, b])); g.attributes.normal.array.set(nz(area(plus([down, a], [up, b])))); return new T.Mesh(g, mat()); };
    const plain = morph(finished(down), finished(up)), XP = lay(plain), said = morph(byArea(down), byArea(up)); said.geometry.setAttribute('_g0', new T.BufferAttribute(Float32Array.from(N0), 3)); const XA = lay(said); set(plain, XP, 0.8, 0.8); set(said, XA, 0.8, 0.8); const real = shot(moved(0.8, 0.8)), a = apart(real, shot(plain)), b = apart(real, shot(said)); R.light.byArea = XA.area === true && XP.area === false; R.light.close = b[0] < 0.5 && b[2] < 0.2; R.light.better = a[2] > 3 && b[2] < 0.05 * a[2];      /* (the share of the picture off by more than sixteen steps of 255: a pixel of its edge may always be) */ R.light._finished = a; R.light._area = b;
    rt.dispose(); return R; }).catch(e => ({ threw: String(e && e.message || e) }));
  const good = (q) => !!q && Object.entries(q).every(([k, v]) => k[0] === '_' || v === true);
  K.facesAbsent = good(facesProof.absent); K.facesClock = good(facesProof.clock); K.facesDrawn = good(facesProof.drawn); K.facesLight = good(facesProof.light);
  if (!(K.facesAbsent && K.facesClock && K.facesDrawn && K.facesLight)) console.log('faces proof parts:', JSON.stringify(facesProof)); }
/* FACES-PROOF-END */
/* v35.0 · A HAND ON A FILM'S CAMERA (the hundred-and-eleventh seam, `filmLife`; R244) — the fixture's film `life` (a shot that stands, a cut, a shot that moves) stopped at the same moments four times over: with nothing declared, with an empty declaration and with one that names another film, the lens as
   the picture is drawn IS the lens as the film put it, to the last bit, and nothing is ever laid; declared, the film's own lens is still the very same, the picture is drawn a little beside it (never a degree, never five centimetres), held perfectly still where it says so, on its own to the last bit the moment the picture is
   drawn, and the same to the last bit when the film is played again; the cut is found; and in play afterwards nothing is left */
{ const lifeProof = await p.evaluate(async () => {
    const E = window.__enc, C = window.__CHAPTERS__.chtest, cam = E.camera, T = E.stage.three, R = { absent: {}, laid: {} }, raw = E.renderer.render, seen = []; const had = 'filmLife' in C;
    const frames = (n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), until = async (f, ms = 60000) => { const t = performance.now(); while (!f() && performance.now() - t < ms) await frames(1); return !!f(); };
    E.renderer.render = function (s, c) { if (s === E.scene && c === cam && !this.getRenderTarget()) seen.push(Array.from(c.matrixWorld.elements)); return raw.apply(this, arguments); };
    const own = () => { cam.updateWorldMatrix(true, false); return Array.from(cam.matrixWorld.elements); }, same = (a, b) => !!a && !!b && a.every((v, i) => v === b[i]);
    const AT = [0.6, 1.05, 1.6, 2.4, 3.2], run = async (life) => { if (life === undefined) delete C.filmLife; else C.filmLife = life; const n0 = E.life().lays; if (!(await until(() => E.getState() === 'play')) || !E.kit.film('life')) return null; await until(() => E.getState() === 'cine'); const o = [];
      for (const t of AT) { E.cine.seek(t); await frames(2); const v0 = E.vmPasses(); await frames(2); o.push({ t, drawn: seen[seen.length - 1], own: own(), auto: cam.matrixWorldAutoUpdate, n: E.life().n, vm: E.vmPasses() - v0 }); } const lays = E.life().lays - n0; E.cine.skip(); await until(() => E.getState() === 'play'); await frames(3); return { o, lays, after: same(seen[seen.length - 1], own()) && E.life().laid === false && cam.matrixWorldAutoUpdate === true }; };
    try {
      R.absent.notDeclared = !had; const a = await run(undefined), b = await run({}), c = await run({ probe: { hand: 2 } }), D = { life: { hand: 1.7, breath: 1, still: [[0.95, 1.2]] } }, d = await run(D), e = await run(D), z = await run({ '*': 1, life: 0 });
      for (const [k, q] of [['none', a], ['empty', b], ['another', c], ['leftOut', z]]) R.absent[k] = !!q && q.lays === 0 && q.after && q.o.every((x, i) => same(x.drawn, x.own) && same(x.own, a.o[i].own));
      const off = d.o.map(x => [Math.hypot(x.drawn[12] - x.own[12], x.drawn[13] - x.own[13], x.drawn[14] - x.own[14]), Math.acos(Math.min(1, x.drawn[8] * x.own[8] + x.drawn[9] * x.own[9] + x.drawn[10] * x.own[10])) * 180 / Math.PI]);
      R.laid._off = off.map(q => q.map(v => +v.toFixed(4))); R.laid.filmUntouched = d.o.every((x, i) => same(x.own, a.o[i].own)); R.laid.beside = [0, 2, 3, 4].every(i => !same(d.o[i].drawn, d.o[i].own) && off[i][0] < 0.05 && off[i][1] < 1 && off[i][0] + off[i][1] > 1e-4);
      R.laid.heldStill = same(d.o[1].drawn, d.o[1].own); R.laid.takenOff = d.lays > 0 && d.after && d.o.every(x => x.auto === true); R.laid.again = !!e && e.o.every((x, i) => same(x.drawn, d.o[i].drawn)); R.laid.cut = d.o[2].n === d.o[0].n && d.o[3].n > d.o[2].n;
      /* somebody with a head: a face the picture's edge cuts brought whole into it, and a picture whose face stands whole already left as it was made; and a close picture of them added over the film's own shot, its lens its own, they on the side of it they are asked to stand on, a light hung on the lens left where the film has it, a thing held up before the lens found and only while it stands there, the film's lens back to the last bit after every picture */
      const bones = ['Hips', 'Spine2', 'Head'].map(n => { const b = new T.Bone(); b.name = n; return b; }); bones[0].position.y = 1; bones[1].position.y = 0.4; bones[2].position.y = 0.14; bones[0].add(bones[1]); bones[1].add(bones[2]); const g = new T.BoxGeometry(0.16, 0.22, 0.2, 4, 6, 4); g.translate(0, 1.65, 0.02); const n = g.attributes.position.count;
      g.setAttribute('skinIndex', new T.Uint16BufferAttribute(new Array(n * 4).fill(0).map((_, i) => (i % 4 ? 0 : 2)), 4)); g.setAttribute('skinWeight', new T.Float32BufferAttribute(new Array(n * 4).fill(0).map((_, i) => (i % 4 ? 0 : 1)), 4)); const body = new T.SkinnedMesh(g, new T.MeshBasicMaterial()), who = new T.Group(); body.add(bones[0]); who.add(body); who.updateMatrixWorld(true); body.bind(new T.Skeleton(bones)); body.frustumCulled = false; who.position.set(0.45, 0, -0.3); E.scene.add(who);
      const fovs = [], lamps = []; let lamp = null, side = null; const was = E.renderer.render; E.renderer.render = function (s, c) { const main = s === E.scene && c === cam && !this.getRenderTarget(); if (main) fovs.push(c.fov); const out = was.apply(this, arguments); if (main && lamp) { const q = E.life(); if (q.shot) { lamps.push(Array.from(lamp.matrixWorld.elements)); if (q.shot.eye) side = q.shot.eye[0]; } } return out; };
      try { const pr = Array.from(cam.projectionMatrix.elements), f0 = cam.fov, m = a.o[0].own, tw = Math.tan(f0 * Math.PI / 360) * cam.aspect, put = (k) => { const d = 1.9; who.position.set(m[12] - m[8] * d + m[0] * k * tw * d, m[13] - m[9] * d - 1.65, m[14] - m[10] * d + m[2] * k * tw * d - 0.08); }; put(0.97); const b0 = await run({ life: { place: 12 } }); put(0.1); const b2 = await run({ life: { place: 12 } }); who.position.set(0.45, 0, -0.3); const box = new T.Mesh(new T.BoxGeometry(0.08, 0.15, 0.01), new T.MeshBasicMaterial()); box.position.set(m[12] - m[8] * 0.28, m[13] - m[9] * 0.28, m[14] - m[10] * 0.28); E.scene.add(box); let nz = [], far = []; const r1 = E.renderer.render; E.renderer.render = function (s, c) { if (s === E.scene && c === cam && !this.getRenderTarget()) nz.push(E.life().nz); return r1.apply(this, arguments); }; const h1 = await run({ life: { hand: 0.6, float: 1 } }); E.scene.remove(box); box.geometry.dispose(); far = nz; nz = []; const h2 = await run({ life: { hand: 0.6, float: 1 } }); E.renderer.render = r1; const inHand = far.some(v => v > 0.2 && v < 0.36) && nz.every(v => v == null || v > 0.36) && h1.after && h2.after && h1.o.every((x, i) => same(x.own, a.o[i].own)); lamp = new T.PointLight(0xffffff, 0); lamp.visible = false; lamp.position.set(0.2, -0.1, 0); cam.add(lamp); const b1 = await run({ life: { cut: [[1.0, 1.5, { size: 0.3, at: 'left' }]] } }), at = b1.o[1].drawn, eye = [0.45, 1.65, -0.22], film = b1.o[1].own, lit = lamps.length ? lamps.reduce((q, l) => Math.min(q, Math.hypot(l[12] - (film[12] + film[0] * 0.2 - film[4] * 0.1), l[13] - (film[13] + film[1] * 0.2 - film[5] * 0.1), l[14] - (film[14] + film[2] * 0.2 - film[6] * 0.1))), 9) : 9; /* (25 Dec 2026: the older chapters' sofas, wheelchairs and small rooms) a lens the chapter puts itself stands exactly there; a picture for the other kind of screen alone is not laid; somebody whose eyes are inside a solid block, as whoever sits in a chair has them, is pictured all the same; and while an added picture is drawn, what he holds up before his own eyes is not */
        const spot = [0.45, 1.5, 1.2], e1 = await run({ life: { cut: [[1.0, 1.5, { size: 0.3, eye: spot }]] } }), o1 = await run({ life: { cut: [[1.0, 1.5, { size: 0.3, only: cam.aspect < 1 ? 'desktop' : 'phone' }]] } }), seat = new T.Box3(new T.Vector3(who.position.x - 0.35, 0, who.position.z - 0.35), new T.Vector3(who.position.x + 0.35, 1.9, who.position.z + 0.35)), BL = E.stage.blockers; BL.push(seat); const s1 = await run({ life: { cut: [[1.0, 1.5, { size: 0.3 }]] } }); BL.splice(BL.indexOf(seat), 1); const bowl = new T.Mesh(new T.BoxGeometry(0.05, 0.05, 0.05), new T.MeshBasicMaterial()); E.kit.hold(bowl); const h3 = await run({ life: { cut: [[1.0, 1.5, { size: 0.3 }]] } }); E.kit.hold(null); bowl.geometry.dispose();
        const stood = e1.o[1].drawn, far1 = Math.hypot(stood[12] - spot[0], stood[13] - spot[1], stood[14] - spot[2]);
        R.added = { _there: +far1.toFixed(6), _vm: h3.o.map(x => x.vm), there: far1 < 1e-6, otherScreen: o1.o.every(x => same(x.drawn, x.own)), inAChair: !same(s1.o[1].drawn, s1.o[1].own), handsAway: h3.o[0].vm > 0 && h3.o[1].vm === 0 && h3.o[3].vm > 0, _at: at.slice(12, 15).map(v => +v.toFixed(2)), _fov: Math.min(...fovs), _lit: lit, lightStays: lit < 1e-6 && lamp.matrixWorldAutoUpdate === true, _side: side, _held: far.filter(v => v != null).slice(0, 2), held: inHand, itsSide: side !== null && side < -0.03, placed: !same(b0.o[0].drawn, b0.o[0].own) && b0.o.every((x, i) => same(x.own, a.o[i].own)) && b0.after, leftAlone: same(b2.o[0].drawn, b2.o[0].own), theirs: b1.o.every((x, i) => same(x.own, a.o[i].own)), only: same(b1.o[0].drawn, b1.o[0].own) && same(b1.o[2].drawn, b1.o[2].own), near: Math.abs(Math.hypot(at[12] - eye[0], at[13] - eye[1], at[14] - eye[2]) - 1.3) < 0.2, longer: Math.min(...fovs) < 45 && Math.min(...fovs) > 20,
        givenBack: b1.after && cam.fov === f0 && Array.from(cam.projectionMatrix.elements).every((v, i) => v === pr[i]) }; } finally { if (lamp) cam.remove(lamp); E.scene.remove(who); g.dispose(); E.renderer.render = was; }
    } finally { E.renderer.render = raw; if (!had) delete C.filmLife; }
    return R; }).catch(e => ({ threw: String(e && e.message || e) }));
  const good = (q) => !!q && Object.entries(q).every(([k, v]) => k[0] === '_' || v === true); K.lifeAbsent = good(lifeProof.absent); K.lifeLaid = good(lifeProof.laid); K.lifeAdded = good(lifeProof.added); if (!(K.lifeAbsent && K.lifeLaid && K.lifeAdded)) console.log('life proof parts:', JSON.stringify(lifeProof)); }
/* SHOTS-PROOF */
/* v35.0 · A FILM SHOT AGAIN (`filmLife.<film>.shots`, src/films/shots.mjs; Chad's R291, 28 Dec 2026) — the fixture's film `life` with two people of three bones standing in it. An empty list lays nothing. Each kind of shot stands where it is written, or where its rules say, and its picture holds whom it is of; the film's own lens under
   them is the very same to the last bit at every moment; the same pictures to the last bit when it is played again, and whoever's place is written the same when the film is sought backwards; his body is asked for in every picture but his own eyes, and sent away after; somebody left out, or stood aside, for one picture is where they were the
   moment it is drawn; the lamp he carries is out, or stood where their light comes from, in the picture that asks for it and as it was after it; a number the director wrote is never changed, a wall before it or not, and with no word of his a wall gives his own eyes back and says so; a shot for the other kind of screen is not taken; a film left in
   the middle leaves nothing; and under the curtain every shot is staged once and all of it put back */
{ const shotsProof = await p.evaluate(async () => { const edge0 = window.__enc.focus().edges;
    const E = window.__enc, C = window.__CHAPTERS__.chtest, S = E.stage, cam = E.camera, T = S.three, R = { absent: {}, kinds: {}, kept: {}, words: {}, rolled: {} }, raw = E.renderer.render, had = 'filmLife' in C, was = [S.filmHead, S.filmHim], seen = [], RAD = Math.PI / 180;
    const frames = (n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), until = async (f, ms = 60000) => { const t = performance.now(); while (!f() && performance.now() - t < ms) await frames(1); return !!f(); }, same = (a, b) => !!a && !!b && a.every((v, i) => v === b[i]), r3 = (v) => v.map(q => +q.toFixed(3));
    const own = () => { cam.updateWorldMatrix(true, false); return Array.from(cam.matrixWorld.elements); };
    const person = (x, z, turn) => { const B = ['Hips', 'Spine2', 'Head'].map(n => { const b = new T.Bone(); b.name = n; return b; }); B[0].position.y = 1; B[1].position.y = 0.4; B[2].position.y = 0.14; B[0].add(B[1]); B[1].add(B[2]); const g = new T.BoxGeometry(0.16, 0.22, 0.2, 4, 6, 4); g.translate(0, 1.65, 0.02); const n = g.attributes.position.count, w = (v) => new Array(n * 4).fill(0).map((_, i) => (i % 4 ? 0 : v));
      g.setAttribute('skinIndex', new T.Uint16BufferAttribute(w(2), 4)); g.setAttribute('skinWeight', new T.Float32BufferAttribute(w(1), 4)); const m = new T.SkinnedMesh(g, new T.MeshBasicMaterial()), G = new T.Group(); m.add(B[0]); G.add(m); G.updateMatrixWorld(true); m.bind(new T.Skeleton(B)); m.frustumCulled = false; G.position.set(x, 0, z); G.rotation.y = turn; E.scene.add(G); return { G, g, head: B[2] }; };
    const a = person(0.45, -0.3, 0.95), b = person(1.55, 0.5, 0.95 + Math.PI), lamp = new T.SpotLight(0xffeedd, 5, 20, 0.5, 0.4, 1.2); lamp.position.set(0.1, -0.1, 0); lamp.target.position.set(0, -0.2, -8); cam.add(lamp); cam.add(lamp.target); const LV = () => [lamp.intensity, lamp.angle, lamp.penumbra, lamp.decay, lamp.distance, lamp.color.getHex(), lamp.matrixWorldAutoUpdate, lamp.target.matrixWorldAutoUpdate, lamp.visible]; const lamp0 = LV();
    const him = []; S.filmHead = (n) => ({ a: a.G, b: b.G })[n] || null; S.filmHim = (on) => { him.push(on); };
    E.renderer.render = function (s, c) { if (s === E.scene && c === cam && !this.getRenderTarget()) { const L = E.life(); seen.push({ m: Array.from(c.matrixWorld.elements), fov: c.fov, him: him[him.length - 1] === true, ax: a.G.position.x, b: b.G.visible, lamp: LV(), at: Array.from(lamp.matrixWorld.elements).slice(12, 15), now: L.shots && L.shots.now, n: L.n, faces: L.faces, notes: L.notes }); } return raw.apply(this, arguments); };
    const AT = [0.3, 0.9, 1.5, 2.1, 2.7, 3.3, 3.9], play = async (life, times = AT, skipAt) => { if (life === undefined) delete C.filmLife; else C.filmLife = life; const n0 = E.life().lays; if (!(await until(() => E.getState() === 'play')) || !E.kit.film('life')) return null; await until(() => E.getState() === 'cine'); const o = {};
      for (const t of times) { E.cine.seek(t); await frames(4); const q = seen[seen.length - 1]; o[t] = { ...q, own: own(), left: [a.G.position.x, b.G.visible, ...LV()], wide: cam.fov }; if (t === skipAt) break; } const lays = E.life().lays - n0; E.cine.skip(); await until(() => E.getState() === 'play'); await frames(3); const l = E.life(); return { o, lays, after: same(seen[seen.length - 1].m, own()) && !l.laid && cam.matrixWorldAutoUpdate === true && him[him.length - 1] !== true, notes: l.notes }; };
    const see = (q, P) => { const m = q.m, h = Math.tan(q.fov * RAD / 2), w = h * cam.aspect, dx = P[0] - m[12], dy = P[1] - m[13], dz = P[2] - m[14], z = -(dx * m[8] + dy * m[9] + dz * m[10]); return [(dx * m[0] + dy * m[1] + dz * m[2]) / (z * w), (dx * m[4] + dy * m[5] + dz * m[6]) / (z * h), z]; };
    try {
      const f0 = cam.fov, A = await play(undefined), none = await play({ life: { shots: [] } }), bare = Object.values(A.o)[0]; R.absent.film = !!A && A.lays === 0; R.absent.empty = !!none && none.lays === 0 && AT.every(t => same(none.o[t].m, A.o[t].own));
      const LIST = [{ t: 0, eyes: true }, { t: 0.6, face: 'a', size: 0.3, side: 20, up: 0, far: 1.3, x: 0.1, torch: 0, stand: { b: [0.5, 0, 0] }, out: ['b'] }, { t: 1.2, over: 'b', on: 'a', size: 0.2 }, { t: 1.8, two: ['a', 'b'], cut: 'waist', key: { side: 50, up: 30, k: 1.5, far: 2, wide: 30, color: 0x88aaff } }, { t: 2.4, thing: [0.2, 0.8, -1], r: 0.1, far: 0.9, side: 15, up: 0.3 }, { t: 3, wide: [2.5, 2.2, 2.5], at: [0.5, 1, 0], fov: 44, to: { eye: [2.1, 2.2, 2.5] }, stand: { a: [0.3, 0, 0] } }, { t: 3.6, with: 'a', from: 'behind', far: 1.7 }, { t: 3.7, face: 'b', only: cam.aspect < 1 ? 'desktop' : 'phone' }];
      const D = { life: { shots: LIST } }, d = await play(D), e = await play(D), back = await play(D, AT.slice().reverse()), o = d.o;
      const face = (q, w) => { const f = q.faces.find(n => n[0] === w.head.id); return f && { p: f.slice(1, 4), tall: f[4], f: f.slice(5, 8) }; }, FA = face(o[0.9], a), FB = face(o[2.1], b), dist = (m, p) => Math.hypot(m[12] - p[0], m[13] - p[1], m[14] - p[2]);
      R.kinds.eyes = same(o[0.3].m, o[0.3].own) && o[0.3].him === false;
      { const y = 0.95 + 20 * RAD, q = see(o[0.9], FA.p), size = 0.19 * FA.tall / (2 * q[2] * Math.tan(o[0.9].fov * RAD / 2) * 0.78); R.kinds._face = r3([...q, size, dist(o[0.9].m, FA.p), ...FA.p, ...FA.f]); R.kinds.face = dist(o[0.9].m, [FA.p[0] + Math.sin(y) * 1.3, FA.p[1], FA.p[2] + Math.cos(y) * 1.3]) < 0.03 && Math.abs(size - 0.3) < 0.012 && Math.abs(q[0] - 0.1) < 0.02 && q[1] > 0 && q[1] < 0.5; }
      { const m = o[1.5].m, q = see(o[1.5], FA.p), n = see(o[1.5], FB.p); R.kinds._over = r3([...q, ...n]); R.kinds.over = (m[12] - FB.p[0]) * (FA.p[0] - FB.p[0]) + (m[14] - FB.p[2]) * (FA.p[2] - FB.p[2]) < 0 && Math.abs(q[0]) < 0.7 && n[2] > 0 && n[2] < q[2] && Math.sign(n[0]) !== Math.sign(q[0]); }
      { const q = see(o[2.1], FA.p), n = see(o[2.1], FB.p); R.kinds._two = r3([...q, ...n]); R.kinds.two = [q, n].every(v => v[2] > 0 && Math.abs(v[0]) < 0.95 && Math.abs(v[1]) < 0.78); }
      { const q = see(o[2.7], [0.2, 0.8, -1]); R.kinds._thing = r3([...q, dist(o[2.7].m, [0.2, 0.8, -1])]); R.kinds.thing = Math.abs(dist(o[2.7].m, [0.2, 0.8, -1]) - 0.9) < 1e-6 && Math.hypot(q[0], q[1]) < 1e-6; }
      R.kinds._wide = r3(o[3.3].m.slice(12, 15)); R.kinds.wide = Math.abs(o[3.3].m[12] - 2.3) < 1e-6 && Math.abs(o[3.3].m[13] - 2.2) < 1e-6 && Math.abs(o[3.3].fov - 44) < 1e-9; { const m = o[3.9].m, x = m[12] - FA.p[0], z = m[14] - FA.p[2], s = Math.sin(0.95), c = Math.cos(0.95); R.kinds._with = r3([x * s + z * c, x * c - z * s]); R.kinds.with = Math.abs(x * s + z * c + 1.7) < 0.06; }
      R.kept.film = AT.every(t => same(o[t].own, A.o[t].own) && o[t].wide === A.o[t].wide); R.kept.again = !!e && AT.every(t => same(e.o[t].m, o[t].m) && e.o[t].fov === o[t].fov); R.kept._sought = AT.map(t => Math.max(...back.o[t].m.map((v, i) => Math.abs(v - o[t].m[i])))); R.kept.sought = [0.3, 0.9, 2.7, 3.3, 3.9].every(t => Math.max(...back.o[t].m.map((v, i) => Math.abs(v - o[t].m[i]))) < 1e-9);
      R.kept.him = AT.every(t => o[t].him === (t !== 0.3)) && d.after; R.kept.dressed = o[0.9].b === false && o[0.9].left[1] === true && Math.abs(o[3.3].ax - 0.75) < 1e-9 && o[3.3].left[0] === 0.45 && o[1.5].b === true; R.kept.lens = AT.every(t => o[t].left.slice(2).every((v, i) => v === lamp0[i])) && cam.fov === f0; R.kept.seen = AT.every(t => o[t].lamp[8] === true);
      R.words.torch = o[0.9].lamp[0] === 0 && o[1.5].lamp[0] === 5 && Math.hypot(...o[1.5].at.map((v, i) => v - (o[1.5].own[12 + i] + o[1.5].own[i] * 0.1 - o[1.5].own[4 + i] * 0.1))) < 1e-6; { const mid = FA.p.map((v, i) => (v + FB.p[i]) / 2), k = o[2.1].lamp; R.words._key = r3([...o[2.1].at, ...mid, k[0], k[1]]); R.words.key = Math.abs(Math.hypot(...o[2.1].at.map((v, i) => v - mid[i])) - 2) < 0.02 && Math.abs(k[0] - 6) < 1e-9 && k[5] === 0x88aaff && o[2.1].at[1] > mid[1] + 0.9; }
      R.words.otherScreen = !!o[3.9].now && o[3.9].now.t0 === 3.6;
      /* a wall all round him: the place as it is written, and with nothing written his own eyes, said either way */
      { const W = new T.Box3(new T.Vector3(FA.p[0] - 6, 0, FA.p[2] - 6), new T.Vector3(FA.p[0] + 6, 3, FA.p[2] + 6)), holds = W.containsPoint.bind(W); W.containsPoint = (v) => holds(v) && Math.hypot(v.x - FA.p[0], v.z - FA.p[2]) > 0.5; const BL = S.blockers; BL.push(W); const y = 0.95, at = [FA.p[0] + Math.sin(y) * 0.9, FA.p[1], FA.p[2] + Math.cos(y) * 0.9];
        const u = await play({ life: { shots: [{ t: 0, face: 'a', side: 0, up: 0, far: 0.9, as: 'said' }, { t: 0.6, face: 'a' }] } }, [0.3, 0.9]); BL.splice(BL.indexOf(W), 1); R.words._said = r3([dist(u.o[0.3].m, at)]); R.words.asWritten = dist(u.o[0.3].m, at) < 0.03; R.words.wall = same(u.o[0.9].m, u.o[0.9].own) && u.o[0.9].him === false; R.words._notes = u.notes.map(n => n.t + ' ' + n.why); R.words.told = u.notes.some(n => n.t === 0 && /solid/.test(n.why)) && u.notes.some(n => n.t === 0.6 && /his own eyes/.test(n.why)); }
      /* (over somebody who is not there: the other alone, one shot from its first picture to its last, never found again at every frame; the first cut's fault, found by the motion check) */
      { const u = await play({ life: { shots: [{ t: 0, over: 'nobody', on: 'a' }] } }, [0.3, 0.6, 0.9, 1.5]), v = Object.values(u.o); R.words._alone = v.map(x => x.n); R.words.alone = v.every(x => x.n === v[0].n && !same(x.m, x.own)) && u.notes.some(n => /nobody is not there: a alone/.test(n.why)); }
      /* a light that stands in the place: on the line from their eyes to it, so many metres along, never beyond it; and a face asked for larger than the longest lens draws it from there is told */
      { const far = [FA.p[0] + 3, FA.p[1] + 1.2, FA.p[2] + 1], by = [FA.p[0] + 0.6, FA.p[1] + 0.3, FA.p[2]], u = await play({ life: { shots: [{ t: 0, face: 'a', size: 0.3, key: { at: far, k: 1, far: 1.5 } }, { t: 1, face: 'a', size: 0.3, key: { at: by, k: 2 } }, { t: 2, face: 'a', size: 0.3, eye: [FA.p[0], FA.p[1], FA.p[2] + 20] }] } }, [0.5, 1.5, 2.5]), want = (P, f) => { const w = P.map((v, i) => v - FA.p[i]), l = Math.hypot(...w), g = Math.min(f, l); return [w.map((v, i) => FA.p[i] + v / l * g), g * g]; }, a1 = want(far, 1.5), a2 = want(by, 2.4), near = (q, w) => Math.hypot(...q.map((v, i) => v - w[i])) < 0.02;
        R.words._at = [r3(u.o[0.5].at), r3(a1[0]), +u.o[0.5].lamp[0].toFixed(3), r3(u.o[1.5].at), r3(a2[0]), +u.o[1.5].lamp[0].toFixed(3)]; R.words.at = near(u.o[0.5].at, a1[0]) && Math.abs(u.o[0.5].lamp[0] - a1[1]) < 0.02 && near(u.o[1.5].at, a2[0]) && Math.abs(u.o[1.5].lamp[0] - 2 * a2[1]) < 0.02 && u.after; R.words.tooFar = E.life().notes.some(n => /no lens is long enough/.test(n.why)); }
      /* marks: where they are told to stand for the whole film, his own eyes' pictures too, by so much and no more whatever the film does; back to the film's places when it says; and nowhere but in the picture */
      { const G = a.G.position, at = [], h = E.renderer.render; E.renderer.render = function (s, c) { if (s === E.scene && c === cam && !this.getRenderTarget()) at.push([G.x, G.z, a.G.rotation.y]); return h.apply(this, arguments); }; const u = await play({ life: { shots: [{ t: 0, eyes: true }, { t: 0.6, face: 'a', stand: { a: [0.1, 0, 0] } }], marks: { a: [0.95, -0.5, 10], until: 2, over: 1 } } }, [0.3, 0.9, 1.5, 3.5]), q = Object.values(u.o); E.renderer.render = h; R.words._marks = q.map(x => [+x.ax.toFixed(4), x.left[0]]);
        R.words.marks = Math.abs(q[0].ax - 0.95) < 1e-9 && Math.abs(q[1].ax - 1.05) < 1e-9 && Math.abs(q[2].ax - 1.05) < 1e-9 && Math.abs(q[3].ax - 0.55) < 1e-9 && q.every(x => x.left[0] === 0.45) && same(q[0].m, q[0].own) && at.some(v => Math.abs(v[2] - 0.95 - 10 * RAD) < 1e-9) && a.G.rotation.y === 0.95 && G.z === -0.3 && u.after; }
      /* THE LENS BECOMES HIS EYES, and leaves them: somebody stood wherever the film's own eyes are for as long as he is asked for. It begins behind the shoulder that is named, he in the picture; comes nearer all the way; he is let go of once, with nothing of his head in the picture, and is not asked for again; at its last moment it stands on the film's own eyes, and the next
         picture is those eyes to the last bit, with no cut counted. Out of them: at its first moment on the film's own eyes (which move under it), then behind the other shoulder, where it stays; he comes once. The film's own lens the same under both, and all of it put back */
      { const me = person(0, 0, 0), asked = [], E0 = FA.p.map((v, i) => v - [0.45, 0, -0.3][i]), c9 = Math.cos(-0.95), s9 = Math.sin(-0.95), off = [E0[0] * c9 + E0[2] * s9, E0[1], -E0[0] * s9 + E0[2] * c9], fh = S.filmHead, fm = S.filmHim; me.G.visible = false;
        S.filmHead = (n) => (n === 'zavier' ? me.G : fh(n)); S.filmHim = (on, t) => { asked.push(on); fm(on); me.G.visible = on; if (!on) return; const m = own(), y = Math.atan2(m[8], m[10]) + Math.PI, c = Math.cos(y), s = Math.sin(y); me.G.rotation.y = y; me.G.position.set(m[12] - off[0] * c - off[2] * s, m[13] - off[1], m[14] + off[0] * s - off[2] * c); me.G.updateMatrixWorld(true); };
        const side = (q) => { const o = q.own, d = [12, 13, 14].map(i => q.m[i] - o[i]); return { r: d[0] * o[0] + d[2] * o[2], f: -(d[0] * o[8] + d[2] * o[10]), d: Math.hypot(...d), turn: Math.acos(Math.min(1, q.m[8] * o[8] + q.m[9] * o[9] + q.m[10] * o[10])) / RAD }; };
        try {
          const TI = [0.1, 0.32, 0.5, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.499, 1.52, 1.7], DI = { life: { shots: [{ t: 0, eyes: true }, { t: 0.3, into: 'eyes', from: 'right', secs: 1.2 }] } }, u = await play(DI, TI), v = await play(DI, TI), q = TI.map(t => u.o[t]), w = q.map(side), was = q.map(x => x.him), go = was.indexOf(false, 1);
          R.kinds._into = w.map((x, i) => [TI[i], ...r3([x.f, x.r, x.d, x.turn]), was[i], q[i].n]); const c = q[1].own.slice(12, 15);
          R.kinds.into = same(q[0].m, q[0].own) && w[1].f < -0.5 && w[1].f > -1 && w[1].r > 0.12 && w[1].r < 0.5 && was[1] === true && q[1].fov < q[1].wide - 5 && w.slice(1, 12).every((x, i, L) => !i || x.d <= L[i - 1].d + 1e-9) && w[11].d < 2e-3 && w[11].turn < 0.02 && Math.abs(q[11].fov - q[11].wide) < 0.05 && same(q[12].m, q[12].own) && same(q[13].m, q[13].own) && q[12].fov === q[12].wide;
          R.kinds.intoLetGo = go > 2 && go < 12 && was.slice(1, go).every(x => x) && was.slice(go).every(x => !x) && w[go].f > -0.45 && w[go].r > 0.1; R.kinds.intoNoCut = q[1].n > q[0].n && q[12].n === q[11].n && q[13].n === q[1].n; R.kinds.intoAgain = TI.every(t => same(u.o[t].m, v.o[t].m)) && TI.every(t => same(u.o[t].own, v.o[t].own)) && u.after && v.after && !u.notes.some(n => n.kind === 'into' && /not there|own eyes instead/.test(n.why));
          const TO = [1.7, 1.86, 1.95, 2.05, 2.2, 2.4, 2.6, 2.8, 3, 3.2, 3.4, 3.8, 4.2], z = await play({ life: { shots: [{ t: 0, eyes: true }, { t: 1.86, into: 'left', secs: 1.4 }] } }, TO), h = TO.map(t => z.o[t]), g = h.map(side), is = h.map(x => x.him), come = is.indexOf(true);
          R.kinds._outOf = g.map((x, i) => [TO[i], ...r3([x.f, x.r, x.d, x.turn]), is[i], h[i].n]); R.kinds.outOf = same(h[0].m, h[0].own) && g[1].d < 1e-6 && g[1].turn < 1e-3 && g[10].f < -0.5 && g[10].r < -0.12 && Math.abs(g[11].d - g[12].d) < 0.02 && come > 1 && is.slice(0, come).every(x => !x) && is.slice(come).every(x => x) && h[2].n === h[1].n && z.after;
          const TE = [2.5, 3, 3.5, 4, 4.3], y = await play({ life: { shots: [{ t: 0, eyes: true }, { t: 2.4, into: 'eyes', from: 'shoulder' }] } }, TE), e = TE.map(t => side(y.o[t])); R.kinds._intoPlay = e.map((x, i) => [TE[i], ...r3([x.f, x.r, x.d, x.turn]), y.o[TE[i]].him]); R.kinds.intoPlay = e[0].d > 0.5 && e.every((x, i) => !i || x.d < e[i - 1].d) && e[4].d < 0.02 && y.o[2.5].him === true && y.o[4.3].him === false && y.after;
          const nb = await play({ life: { shots: [{ t: 0, into: 'eyes', secs: 1, who: 'nobody' }] } }, [0.5]); R.kinds.intoNobody = same(nb.o[0.5].m, nb.o[0.5].own) && nb.notes.some(n => /nobody is not there/.test(n.why)); } finally { S.filmHead = fh; S.filmHim = fm; E.scene.remove(me.G); me.g.dispose(); } }
      /* SOFT BY ITS DISTANCE, IN A MIDDLE SHOT GENTLY: a face that fills the picture has a hand's breadth sharp, as ever; one of a tenth of its height has the metre behind it too; and what the director writes is his */
      { const band = async (o) => { await play({ life: { focus: true, shots: [Object.assign({ t: 0, face: 'a', side: 0, far: 2.4 }, o)] } }, [0.5], 0.5); return focusAt; }; let focusAt = null; const h = E.renderer.render; E.renderer.render = function (s, c) { if (s === E.scene && c === cam && !this.getRenderTarget() && E.getState() === 'cine') focusAt = E.focus(); return h.apply(this, arguments); }; const near = await band({ size: 0.42 }), mid = await band({ size: 0.12 }), his = await band({ size: 0.12, band: 0.2 }); E.renderer.render = h;
        R.words._band = [near, mid, his].map(q => q && [q.range, q.blur, q.dist, q.to]); R.words.band = !!near && !!mid && !!his && near.range < 0.5 && mid.range > 0.8 && mid.range < 1.3 && Math.abs(his.range - 0.2) < 1e-9 && near.blur > mid.blur; }
      /* THE EDGES OF HIS SIGHT IN A FILM SHOT AGAIN: the cold, the press and the red asked for by one film twice over, with a list of pictures and without. Without: the page's own layers, as ever, and the pass never drawn. With: none of them; one pass, in his own eyes' picture alone, never over another's; and there is not one point of the picture that is lighter for it, a black one stays black, its middle is
         hardly touched, a corner clearly darker. All of it gone when the film is */
      { const read = [], h = E.renderer.render, gl = E.renderer.getContext(), pts = []; for (let j = 0; j < 40; j++) for (let i = 0; i < 40; i++) pts.push([(i + 0.5) / 40, (j + 0.5) / 40]); const grab = () => { const w = gl.drawingBufferWidth, hh = gl.drawingBufferHeight, b = new Uint8Array(w * hh * 4); gl.readPixels(0, 0, w, hh, gl.RGBA, gl.UNSIGNED_BYTE, b); return pts.map(([x, y]) => { const i = (Math.floor(y * hh) * w + Math.floor(x * w)) * 4; return [b[i], b[i + 1], b[i + 2]]; }); };
        E.renderer.render = function (s, c) { const r = h.apply(this, arguments); if (!this.getRenderTarget() && s !== E.scene && E.getState() === 'cine' && s.children.length === 1 && s.children[0].material && s.children[0].material.uniforms && s.children[0].material.uniforms.kC) read.push(grab()); else if (!this.getRenderTarget() && s === E.scene && c === cam) last = E.getState() === 'cine' && !read.stop ? grab() : last; return r; }; let last = null;
        const vis = (id) => !document.getElementById(id).classList.contains('hide'), K0 = E.stage && window.__enc.kit, ask = (k) => { K0.chill(k ? 0.9 : 0, { secs: 0, cine: true }); K0.edge(k ? { color: [190, 20, 16], k: 0.5, secs: 0.01, cine: true } : null); }, run = async (life, t) => { if (life === undefined) delete C.filmLife; else C.filmLife = life; await until(() => E.getState() === 'play'); E.kit.film('life'); await until(() => E.getState() === 'cine'); ask(1); E.cine.seek(t); await frames(6); await new Promise(r => setTimeout(r, 60)); await frames(3); const o = { layers: ['chillBlur', 'chillTint', 'edgeGlow'].map(vis), filter: E.renderer.domElement.style.filter, sight: E.sight(), n: read.length, was: last, now: read[read.length - 1] }; ask(0); await frames(2); E.cine.skip(); await until(() => E.getState() === 'play'); await frames(2); return o; };
        const n0 = E.sight().drawn, old = await run(undefined, 0.6), nOld = E.sight().drawn, L2 = { life: { shots: [{ t: 0, eyes: true }, { t: 1.2, face: 'a' }] } }, own = await run(L2, 0.6), nOwn = E.sight().drawn, other = await run(L2, 1.5), nOther = E.sight().drawn; E.renderer.render = h; const lum = (c) => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2], share = (f) => { let a = 0, b = 0; pts.forEach((p, i) => { if (f(p)) { a += lum(own.was[i]); b += lum(own.now[i]); } }); return b / Math.max(1e-6, a); };
        const mid = share(([x, y]) => Math.hypot(x - 0.5, y - 0.5) < 0.12), corner = share(([x, y]) => Math.min(x, 1 - x) < 0.08 && Math.min(y, 1 - y) < 0.12), lighter = own.now ? Math.max(...own.now.map((c, i) => lum(c) - lum(own.was[i]))) : 99; R.words._sight = [old.layers, old.filter, nOld - n0, own.layers, own.filter, nOwn - nOld, nOther - nOwn, own.sight, +mid.toFixed(3), +corner.toFixed(3), lighter, E.sight().held];
        R.words.sightAsEver = old.layers.every(v => v) && old.filter !== '' && nOld === n0; R.words.sight = own.layers.every(v => !v) && own.filter === '' && nOwn > nOld && nOther === nOwn && other.layers.every(v => !v) && lighter <= 9 /* (what is out of focus there spreads a little of what is beside it, its lights let down first: never more) */ && mid > 0.7 && corner < 0.8 && corner < mid - 0.1 && E.sight().held === false; }
      const cutShort = await play(D, AT, 2.1); R.kept.leftHalfway = !!cutShort && cutShort.after && LV().every((v, i) => v === lamp0[i]) && a.G.position.x === 0.45 && b.G.visible === true && cam.fov === f0;
      /* under the curtain: each of the list's shots staged once by the film, drawn twice, through its own lens; and all of it back */
      { C.filmLife = D; const m0 = own(), got = [], log = []; const F = { begin() { log.push('begin'); }, frame(t) { log.push(+t.toFixed(2)); E.yaw.rotation.y += 0.3; E.yaw.position.x += 0.2; }, end() { log.push('end'); } }; for (const v of S.rollShots('life', F, 4.4)) { got.push([v === 'all', E.life().laid, r3(Array.from(cam.matrixWorld.elements).slice(12, 15))]); } R.rolled._log = log; R.rolled.each = same(log, ['begin', 0.04, 0.64, 1.24, 1.84, 2.44, 3.04, 3.64, 'end']) && got.length === 14 && got.every((g, i) => g[0] === (i % 2 === 1) && g[1] === (i > 1)); R.rolled.lens = Math.abs(got[2][2][0] - o[0.9].m[12]) < 0.02 && got[10][2][0] > 2.4; R.rolled.back = same(own(), m0) && !E.life().laid && cam.fov === f0 && LV().every((v, i) => v === lamp0[i]) && him[him.length - 1] !== true;
        const n = [...S.rollShots('another', F, 4.4)].length; R.rolled.nothing = n === 0;
        /* and an opening that is shot again owes it until it is done, a chapter that shoots nothing again owes nothing */
        const none = E.rollOwed(true); C.filmLife = { intro: D.life }; const owes = E.rollOwed(true), all = [...S.rollShots('intro', F, 4.4)].length; R.rolled.owed = none === null && /under the curtain/.test(owes || '') && all === 14 && E.rollOwed(true) === null; C.filmLife = D; }
    } finally { window.__shotEdges = E.focus().edges - edge0; E.renderer.render = raw; if (had) { /* (never: the fixture declares none) */ } else delete C.filmLife; S.filmHead = was[0]; S.filmHim = was[1]; cam.remove(lamp); cam.remove(lamp.target); for (const q of [a, b]) { E.scene.remove(q.G); q.g.dispose(); } }
    return R; }).catch(e => ({ threw: String(e && e.stack || e).slice(0, 600) }));
  const good = (q) => !!q && Object.entries(q).every(([k, v]) => k[0] === '_' || v === true); K.shotsAbsent = good(shotsProof.absent); K.shotsKinds = good(shotsProof.kinds); K.shotsKept = good(shotsProof.kept); K.shotsWords = good(shotsProof.words); K.shotsRolled = good(shotsProof.rolled); if (!(K.shotsAbsent && K.shotsKinds && K.shotsKept && K.shotsWords && K.shotsRolled)) console.log('shots proof parts:', JSON.stringify(shotsProof)); }
/* SHOTS-PROOF-END */
/* v35.0 · THE FINALE'S BODIES FOR ANYBODY (the hundred-and-twelfth seam, `ctx.lib.people`; R238 to R242) — a body of twenty bones with a stand and a walk of a metre a second, slid along at three quarters of that by a film of the check's own, stepped a fifteenth of a second at a time. Nobody named: nothing is ever laid. Named: after every frame each of its
   joints, its group and its hips are what the film made them, to the last bit; the foot it stands on as drawn stays where it came down, where the film has it slide; a jump of pose is gone into, but never across a cut; somebody a chapter says is carried is let be; behind a card nothing is laid; one who rocks from foot to foot stands still where the chapter asks for it and nowhere else, an arm that stands off the side comes in to it by the shoulder and the elbow alone, and one whose take is held by the hips, its group drawn back under it, is not thrown; when it is let go nothing is left; and one whose takes throw as they are read, or whose arm comes out as no number, is given back and let go for good, said once, the film going on over it as it was made */
{ const peopleProof = await p.evaluate(async () => {
    const E = window.__enc, C = window.__CHAPTERS__.chtest, T = E.stage.three, lib = E.stage.lib, R = { absent: {}, laid: {} }, raw = E.renderer.render, frames = (n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), until = async (f, ms = 60000) => { const t = performance.now(); while (!f() && performance.now() - t < ms) await frames(1); return !!f(); };
    const none = E.people(); R.absent.handed = !!lib && typeof lib.people === 'function'; R.absent.nothing = none.sets === 0 && none.frames === 0 && none.laid === false && Object.keys(none.who).length === 0;
    /* the body: bones by the names Meshy gives them, a skin of two points a bone; its walk is worked out from where the feet go */
    const B = {}, bone = (n, up, x, y, z) => { const b = new T.Bone(); b.name = n; b.position.set(x, y, z); if (up) B[up].add(b); B[n] = b; return b; }; bone('Hips', null, 0, 0.96, 0); bone('Spine02', 'Hips', 0, 0.12, 0); bone('Spine01', 'Spine02', 0, 0.12, 0); bone('Spine', 'Spine01', 0, 0.12, 0); bone('neck', 'Spine', 0, 0.14, 0); bone('Head', 'neck', 0, 0.09, 0.01);
    for (const [s, k] of [['Left', 1], ['Right', -1]]) { bone(s + 'Shoulder', 'Spine', 0.05 * k, 0.1, 0); bone(s + 'Arm', s + 'Shoulder', 0.12 * k, 0, 0); bone(s + 'ForeArm', s + 'Arm', 0.02 * k, -0.26, 0); bone(s + 'Hand', s + 'ForeArm', 0, -0.24, 0); bone(s + 'UpLeg', 'Hips', 0.09 * k, -0.04, 0); bone(s + 'Leg', s + 'UpLeg', 0, -0.42, 0); bone(s + 'Foot', s + 'Leg', 0, -0.42, 0); bone(s + 'ToeBase', s + 'Foot', 0, -0.06, 0.13); }
    const L = Object.values(B), g = new T.BufferGeometry(), pt = [], si = [], sw = [], half = (n) => /Hand/.test(n) ? [0.014, 0.16, 0.04] : /Arm/.test(n) ? [0.035, 0.24, 0.035] : /UpLeg/.test(n) ? [0.075, 0.4, 0.075] : /Leg/.test(n) ? [0.05, 0.4, 0.05] : /Foot|Toe/.test(n) ? [0.04, 0.05, 0.07] : /Head|neck/.test(n) ? [0.07, -0.16, 0.09] : [0.15, 0.12, 0.09]; B.Hips.updateMatrixWorld(true);
    L.forEach((b, i) => { const [hx, hy, hz] = half(b.name), e = b.matrixWorld.elements; for (const u of [0, 0.35, 0.65, 1]) for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 1], [0, -1]]) { pt.push(e[12] + x * hx, e[13] - u * hy, e[14] + z * hz); si.push(i, 0, 0, 0); sw.push(1, 0, 0, 0); } }); g.setAttribute('position', new T.Float32BufferAttribute(pt, 3)); g.setAttribute('skinIndex', new T.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new T.Float32BufferAttribute(sw, 4));
    const mat = new T.MeshBasicMaterial({ color: 0x8899aa }), body = new T.SkinnedMesh(g, mat), model = new T.Group(), who = new T.Group(); body.frustumCulled = false; body.add(B.Hips); model.add(body); who.add(model); who.updateMatrixWorld(true); body.bind(new T.Skeleton(L)); const mixer = new T.AnimationMixer(model), Q = new T.Quaternion(), X = new T.Vector3(1, 0, 0), KEY = 24, tm = [], tr = {};
    for (let i = 0; i <= KEY; i++) { tm.push(i / KEY); for (const [s, off] of [['Left', 0], ['Right', 0.5]]) { const u = (i / KEY + off) % 1, z = u < 0.6 ? 0.3 - u : -0.3 + 0.6 * (u - 0.6) / 0.4, y = u < 0.6 ? 0 : 0.09 * Math.sin(Math.PI * (u - 0.6) / 0.4), hy = 0.84 * 0.97 - y, d = Math.min(0.839, Math.hypot(z, hy)), a = Math.acos(d / 0.84), up = -Math.atan2(z, hy) - a; for (const [b, v] of [['UpLeg', up], ['Leg', 2 * a], ['Foot', -up - 2 * a]]) (tr[s + b] = tr[s + b] || []).push(...Q.setFromAxisAngle(X, v).toArray()); } }
    const hips = (y) => new T.VectorKeyframeTrack('Hips.position', [0, 1], [0, y, 0, 0, y, 0]), walk = new T.AnimationClip('Walking', 1, [hips(0.945), new T.QuaternionKeyframeTrack('Spine02.quaternion', [0, 1], [0, 0, 0, 1, 0, 0, 0, 1]), ...Object.entries(tr).map(([b, v]) => new T.QuaternionKeyframeTrack(b + '.quaternion', tm, v))]), stand = new T.AnimationClip('Idle_1', 1, [hips(0.96), ...Object.keys(tr).map(b => new T.QuaternionKeyframeTrack(b + '.quaternion', [0, 1], [0, 0, 0, 1, 0, 0, 0, 1]))]), rock = new T.AnimationClip('Idle_2', 1, [new T.VectorKeyframeTrack('Hips.position', [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => i / 8), [0, 0.03, 0, -0.03, 0, 0.03, 0, -0.03, 0].flatMap(x => [x, 0.12 + 0.84 * Math.cos(0.14), 0])), ...['Left', 'Right'].flatMap(s => [['UpLeg', -0.14], ['Leg', 0.28], ['Foot', -0.14]].map(([b, v]) => new T.QuaternionKeyframeTrack(s + b + '.quaternion', [0, 1], [...Q.setFromAxisAngle(X, v).toArray(), ...Q.toArray()])))]), out = new T.AnimationClip('Idle_3', 1, [hips(0.96), ...['Left', 'Right'].map((s, i) => new T.QuaternionKeyframeTrack(s + 'Arm.quaternion', [0, 1], [...Q.setFromAxisAngle(new T.Vector3(0, 0, 1), i ? -0.3 : 0.3).toArray(), ...Q.toArray()]))]), turn1 = new T.AnimationClip('Turn_1', 1, [hips(0.96), new T.QuaternionKeyframeTrack('Hips.quaternion', [0, 0.25, 0.5, 0.75, 1], [0, 0.25, 0.5, 0.75, 1].flatMap(k => Q.setFromAxisAngle(new T.Vector3(0, 1, 0), -Math.PI * k).toArray()))]), apart = new T.AnimationClip('Idle_4', 1, [new T.VectorKeyframeTrack('Hips.position', [0, 1], [0.3, 0.96, 0, 0.3, 0.96, 0])]), aside1 = new T.AnimationClip('Idle_5', 1, [hips(0.96), new T.QuaternionKeyframeTrack('Spine02.quaternion', [0, 1], [...Q.setFromAxisAngle(new T.Vector3(0, 1, 0), -0.7).toArray(), ...Q.toArray()])]), bow = new T.AnimationClip('Bow_1', 1, [new T.QuaternionKeyframeTrack('Spine02.quaternion', [0, 1], [...Q.setFromAxisAngle(X, 0.9).toArray(), ...Q.toArray()])]);
    const acts = { Walking: mixer.clipAction(walk), Idle_1: mixer.clipAction(stand), Bow_1: mixer.clipAction(bow), Idle_2: mixer.clipAction(rock), Idle_3: mixer.clipAction(out), Turn_1: mixer.clipAction(turn1), Idle_4: mixer.clipAction(apart), Idle_5: mixer.clipAction(aside1) }, P = { group: who, model, mixer, acts, head: B.Head, hips: B.Hips, cur: 'Idle_1' }; for (const k in acts) { acts[k].play(); acts[k].setEffectiveWeight(0); }
    const at = new T.Vector3(), feet = () => ['Left', 'Right'].map(s => { B[s + 'ToeBase'].getWorldPosition(at); return [at.x, at.y, at.z]; }), all = () => { const o = []; for (const b of [who, model, ...L]) { o.push(...b.position.toArray(), ...b.quaternion.toArray(), b.rotation.x, b.rotation.y, b.rotation.z); } return o; }, same = (a, b) => !!a && !!b && a.length === b.length && a.every((v, i) => v === b[i]); let drawn = null, made = null, bent = 0, pics = 0, aside = 0, arm = 0, wrist = 0, stood = 'Idle_1', holds = false, rounds = false, crosses = false, swings = false, fades = false, face = 0, look = 0;
    E.renderer.render = function (s, c) { if (s === E.scene && c === E.camera && !this.getRenderTarget()) { pics++; drawn = feet(); aside = B.Hips.getWorldPosition(at).x; arm = B.LeftHand.getWorldPosition(at).x - aside; wrist = Math.abs(B.LeftHand.quaternion.w); B.Spine02.getWorldQuaternion(Q); bent = 2 * Math.acos(Math.min(1, Math.abs(Q.w))); at.set(0, 0, 1).applyQuaternion(B.Hips.getWorldQuaternion(Q)); face = Math.atan2(at.x, at.z); at.set(0, 0, 1).applyQuaternion(B.Head.getWorldQuaternion(Q)); look = Math.atan2(at.x, at.z); } return raw.apply(this, arguments); };
    const had = C.films.peopleProof; C.films.peopleProof = (c, s, api) => { const { camTo, yawTo, pitchTo, step } = api, A = { x: 2.6, y: 1.4, z: 0.4 }, D = { x: 2.4, y: 1.2, z: -0.6 }; camTo(0, 0.02, A, A); yawTo(0, 0.02, 1.5, 1.5); pitchTo(0, 0.02, -0.12, -0.12); camTo(4.5, 4.51, D, D); yawTo(4.5, 4.51, 1.9, 1.9);
      c.tracks.push({ t0: 0, t1: 6, ease: k => k, fn: (k, t) => { const w = t >= 0.5 && t < 2.5 && !rounds && !crosses && !swings && !fades; const hl = holds ? 0.6 * Math.max(0, Math.min(1, (t - 2.8) / 0.25)) : 0; who.position.set(-0.4 - hl, 0, -1.2 + (rounds || crosses || swings || fades ? 0 : 0.75 * Math.max(0, Math.min(2, t - 0.5)))); const tn = rounds && t >= 0.5 && t < 1.5, x4 = crosses ? Math.max(0, Math.min(1, (t - 1) / 0.5)) : 0, x5 = fades ? Math.max(0, Math.min(1, (t - 0.95) / 0.25)) : 0, u5 = Math.max(0, Math.min(1, (t - 0.6) / 0.55)); who.rotation.y = rounds && t >= 1.5 ? -Math.PI : swings && t >= 1 ? 0.6 : fades ? -2.2 * u5 * u5 * (3 - 2 * u5) : 0; model.position.x = -0.3 * x4; acts.Walking.setEffectiveWeight(w ? 1 : 0); for (const n of ['Idle_1', 'Idle_2', 'Idle_3']) acts[n].setEffectiveWeight(!w && !tn && n === stood ? 1 - x4 - x5 : 0); acts.Turn_1.setEffectiveWeight(tn ? 1 : 0); acts.Idle_4.setEffectiveWeight(x4); acts.Idle_5.setEffectiveWeight(x5); acts.Bow_1.setEffectiveWeight(t >= 3.5 && t < 4.5 ? 1 : 0); P.cur = w ? 'Walking' : tn ? 'Turn_1' : t >= 3.5 && t < 4.5 ? 'Bow_1' : x4 > 0 ? 'Idle_4' : x5 > 0 ? 'Idle_5' : stood; for (const n in acts) acts[n].time = t % 1; if (tn) acts.Turn_1.time = t - 0.5; mixer.update(0); if (holds) B.Hips.position.x = hl; made = all(); } }); step(6.2, () => {}); };
    E.scene.add(who);
    const run = async (o, T1 = 5) => { const H = o ? lib.people(T, { who: { walker: { P: () => P, ...o } } }) : null; await until(() => E.getState() === 'play'); await frames(2); if (!E.kit.film('peopleProof')) return null; await until(() => E.getState() === 'cine'); const S = []; for (let i = 0; i * 0.0667 < T1; i++) { const n0 = pics; E.cine.seek(i * 0.0667); await until(() => pics > n0); S.push({ t: i * 0.0667, drawn, bent, aside, arm, wrist, face, look, exact: same(all(), made), who: E.people().who.walker }); } E.cine.skip(); await until(() => E.getState() === 'play'); await frames(2); const left = E.people(); if (H) H.drop(); return { S, left }; };
    /* how far the foot it stands on (of the two that are low, the one that goes least) goes while it walks */
    const slid = (S) => { let a = 0; for (let i = 1; i < S.length; i++) { if (S[i].t < 0.6 || S[i].t > 2.45) continue; const d = [0, 1].filter(k => S[i].drawn[k][1] < 0.055 && S[i - 1].drawn[k][1] < 0.055).map(k => Math.hypot(S[i].drawn[k][0] - S[i - 1].drawn[k][0], S[i].drawn[k][2] - S[i - 1].drawn[k][2])); if (d.length) a += Math.min(...d); } return a; };
    try { const a = await run(null), b = await run({}), c = await run({ carried: () => true }), d = await run({ in: ['another'] }); const f0 = E.people().frames;
      R.absent.asDrawn = !!a && a.S.every(x => x.exact) && f0 > 0 && a.left.frames === 0; R.absent.notItsFilm = !!d && d.S.every((x, i) => x.exact && same(x.drawn.flat(), a.S[i].drawn.flat()));
      R.laid._slid = [slid(a.S), slid(b.S), slid(c.S)].map(v => +v.toFixed(3)); R.laid.footHeld = slid(a.S) > 0.2 && slid(b.S) < 0.09;      // (a foot that lands is braked in a frame or two, never stopped dead)
      R.laid.carriedLetBe = slid(c.S) > 0.2; R.laid.takenOff = b.S.every(x => x.exact) && c.S.every(x => x.exact) && b.left.laid === false;
      const bow1 = b.S.findIndex(x => x.t >= 3.5), un = b.S.findIndex(x => x.t >= 4.5); R.laid._bent = [a.S[bow1].bent, b.S[bow1].bent, b.S[bow1 + 8].bent, a.S[un].bent, b.S[un].bent].map(v => +v.toFixed(2)); R.laid.eased = a.S[bow1].bent > 0.8 && b.S[bow1].bent < 0.3 && b.S[bow1 + 8].bent > 0.8; R.laid.neverAcrossACut = Math.abs(b.S[un].bent - a.S[un].bent) < 0.02;
      const way = (x) => { const v = x.S.map(q => q.aside); return Math.max(...v) - Math.min(...v); }, foot = (x) => Math.max(...x.S.map(q => Math.hypot(q.drawn[0][0] - x.S[0].drawn[0][0], q.drawn[0][2] - x.S[0].drawn[0][2]))); stood = 'Idle_2'; const st = await run({}, 0.5), qu = await run({ rock: true }, 0.5); stood = 'Idle_3'; const a0 = await run({}, 0.5), a1 = await run({ arms: true }, 0.5); stood = 'Idle_1'; holds = true; const he = await run({}, 3.4); holds = false; rounds = true; const ro = await run({}, 3.4); rounds = false; crosses = true; const cr = await run({}, 2.4); crosses = false; swings = true; const sg = await run({}, 2.4); swings = false; fades = true; const fd = await run({}, 2.8); fades = false; model.position.x = 0; who.rotation.y = 0;
      R.laid._rocks = [way(st), way(qu), foot(st), foot(qu)].map(v => +v.toFixed(4)); R.laid.standsStill = way(st) > 0.05 && way(qu) < 0.02 && foot(qu) < 0.004 && qu.S.every(x => x.exact);      // (`rock`: a stand that sways six centimetres sways about one, its feet where they are; unasked, it sways as it did)
      R.laid._arms = [a0.S[0].arm, a1.S[0].arm, a1.S[6].arm, a1.S[6].wrist].map(v => +v.toFixed(3)); R.laid.armHangs = a0.S.every(x => x.arm > 0.32) && a1.S[6].arm < a0.S[6].arm - 0.06 && a1.S[6].arm > 0.14 && a1.S.every(x => x.exact && x.wrist > 1 - 1e-6);      // (`arms`: a hand that stood 34 cm aside hangs nearer the thigh; its wrist as its take has it; unasked, as it was)
      R.laid._held = +way(he).toFixed(4); R.laid.heldIsNotThrown = way(he) < 0.02 && he.S.every(x => x.exact);      // (its group goes sixty centimetres in a quarter of a second under a body that stands)
      const turnedBy = (x) => { let a = 0; for (let i = 1; i < x.S.length; i++) { const v = x.S[i].face - x.S[i - 1].face; a += Math.abs(v - Math.round(v / (2 * Math.PI)) * 2 * Math.PI); } return a; }; R.laid._round = +turnedBy(ro).toFixed(3); R.laid.roundOnce = turnedBy(ro) > 2.9 && turnedBy(ro) < 4.2 && ro.S.every(x => x.exact);      // (half a turn made by a take's own hips, the group put round under it in the picture it ends: one body going one way, never the whole way round again)
      R.laid._crosses = +way(cr).toFixed(4); R.laid.crossesInPlace = way(cr) < 0.012 && cr.S.every(x => x.exact);      // (two takes 30 cm apart that cross in half a second, the root moved back under them by as much: nobody goes anywhere)
      { const v = sg.S.map(x => x.look), i = sg.S.findIndex(x => x.t >= 1), step = Math.max(...v.slice(1).map((q, j) => Math.abs(q - v[j]))); R.laid._swings = [step, v[v.length - 1], sg.S[i + 3].look - sg.S[i + 3].face].map(q => +q.toFixed(3)); R.laid.headTakesTime = step < 0.25 && Math.abs(v[v.length - 1] - 0.6) < 0.05 && sg.S[i + 3].look > sg.S[i + 3].face + 0.02 && sg.S.every(x => x.exact); }      // (swung round by thirty-four degrees in one picture: the head goes first and takes a third of a second, never in that picture)
      { const v = fd.S.map(x => x.look); let back = -9; for (let i = 1; i < v.length; i++) { const q = v[i] - v[i - 1]; back = Math.max(back, q - Math.round(q / (2 * Math.PI)) * 2 * Math.PI); } R.laid._fades = [back, v[v.length - 1]].map(q => +q.toFixed(3)); R.laid.fadesAsHeTurns = back < 0.03 && Math.abs(v[v.length - 1] + 2.9) < 0.06 && fd.S.every(x => x.exact); }      // (brought round on the spot while one standing take crosses into another whose chest is turned aside: he goes on the one way, never a step back as the greater take changes hands)
      const said = [], err0 = console.error; console.error = (...m) => said.push(m.join(' ')); try { const f1 = E.people().frames, bad = { ...P, acts: { get Idle_1() { throw new Error('planted'); } } }, x = await run({ P: () => bad }, 1), y = await run({ open: { back: Infinity, up: 0 } }, 1); R.laid._said = said.slice(0, 3).map(m => m.slice(0, 160)); R.laid.neverStops = said.length === 2 && /walker/.test(said[0]) && /planted/.test(said[0]) && /no number/.test(said[1]) && !!x && !!y && [...x.S, ...y.S].every((q, i, A) => q.exact && q.drawn.flat().every(Number.isFinite)) && E.people().sets === 0 && E.people().frames - f1 < 6 && E.getState() === 'play'; } finally { console.error = err0; }
      const n = E.people(); await frames(3); R.laid.letGo = n.sets === 0 && E.people().frames === n.frames;
    } finally { E.renderer.render = raw; E.scene.remove(who); g.dispose(); mat.dispose(); if (had) C.films.peopleProof = had; else delete C.films.peopleProof; if (E.cine.active()) E.cine.skip(); await until(() => E.getState() === 'play'); }
    return R; }).catch(e => ({ threw: String(e && e.message || e) }));
  const good = (q) => !!q && Object.entries(q).every(([k, v]) => k[0] === '_' || v === true); K.peopleAbsent = good(peopleProof.absent); K.peopleLaid = good(peopleProof.laid); if (!(K.peopleAbsent && K.peopleLaid)) console.log('people proof parts:', JSON.stringify(peopleProof)); }
/* v35.0 · THE FINALE'S LIGHT ON ANYBODY (the hundred-and-twenty-first seam, `ctx.lib.light`; R238 to R242): a body of five bones and a lit skin, two metres before the lens. Nobody named: nothing is ever laid, and it is drawn with its own paint. Named, and one lamp in the table to its left: drawn with another paint and given its own back before anything else runs, its left the lit side and its right the
   shaded one; the lamp on its right, the other way about; no light more in the scene than there was; where `today` asks, its own paint; let go, nothing is left; and a lamp that gives no number: given back for good, said once, the game going on */
{ const lightProof = await p.evaluate(async () => {
    const E = window.__enc, T = E.stage.three, lib = E.stage.lib, R = { absent: {}, laid: {} }, raw = E.renderer.render, frames = (n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), until = async (f, ms = 60000) => { const t = performance.now(); while (!f() && performance.now() - t < ms) await frames(1); return !!f(); };
    const none = E.light(); R.absent.handed = !!lib && typeof lib.light === 'function'; R.absent.nothing = none.sets === 0 && none.frames === 0 && none.laid === false && Object.keys(none.who).length === 0; await until(() => E.getState() === 'play');
    const B = {}, bone = (n, up, x, y, z) => { const b = new T.Bone(); b.name = n; b.position.set(x, y, z); if (up) B[up].add(b); B[n] = b; return b; }; bone('Hips', null, 0, 0.96, 0); bone('Spine', 'Hips', 0, 0.42, 0); bone('Head', 'Spine', 0, 0.16, 0); bone('LeftArm', 'Spine', 0.18, 0, 0); bone('RightArm', 'Spine', -0.18, 0, 0);
    const L = Object.values(B), g = new T.SphereGeometry(0.3, 48, 32), n = g.attributes.position.count, si = [], sw = []; g.translate(0, 1.6, 0); for (let i = 0; i < n; i++) { si.push(2, 0, 0, 0); sw.push(1, 0, 0, 0); } g.setAttribute('skinIndex', new T.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new T.Float32BufferAttribute(sw, 4));
    const mat = new T.MeshStandardMaterial({ color: 0xb9a08c, roughness: 0.9, metalness: 0 }), body = new T.SkinnedMesh(g, mat), model = new T.Group(), who = new T.Group(); body.frustumCulled = false; body.add(B.Hips); model.add(body); who.add(model); who.updateMatrixWorld(true); body.bind(new T.Skeleton(L)); const P = { group: who, model };
    /* it stands where the lens looks, its face to it; what is drawn at its left and its right is read off the picture as it is drawn */
    const cam = E.camera, d = cam.getWorldDirection(new T.Vector3()), at = cam.getWorldPosition(new T.Vector3()); d.y = 0; d.normalize(); const mid = at.clone().addScaledVector(d, 2), right = new T.Vector3(-d.z, 0, d.x); who.position.set(mid.x, at.y - 1.6, mid.z); who.rotation.y = Math.atan2(-d.x, -d.z); E.scene.add(who);
    let seen = null, lamps = 0, busy = false; const gl = E.renderer.getContext(), px = new Uint8Array(4), read = (s) => { const v = new T.Vector3().copy(mid).addScaledVector(right, s * 0.21).addScaledVector(d, -0.2).project(cam); if (Math.abs(v.x) > 1 || Math.abs(v.y) > 1) return null; gl.readPixels(Math.round((v.x * 0.5 + 0.5) * gl.drawingBufferWidth), Math.round((v.y * 0.5 + 0.5) * gl.drawingBufferHeight), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return px[0] + px[1] + px[2]; };
    const count = () => { let c = 0; E.scene.traverse(o => { if (o.isLight) c++; }); return c; }; E.renderer.render = function (s, c) { const mine = s === E.scene && c === E.camera && !this.getRenderTarget(), m = body.material, r = raw.apply(this, arguments); if (mine) { seen = { own: m === mat, l: read(-1), r: read(1), lights: count() }; busy = true; } return r; };
    const look = async (n2 = 6) => { seen = null; await frames(n2); await until(() => seen); return { ...seen, back: body.material === mat }; };
    try { const plainly = await look(); lamps = plainly.lights; R.absent.asDrawn = plainly.own && plainly.back && E.light().frames === 0;
      const place = (s) => { const v = mid.clone().addScaledVector(right, s * 2).addScaledVector(d, -0.6); return [v.x, at.y + 0.4, v.z]; }; let side = -1, k = 40, quiet = false; const H = lib.light(T, { who: { ball: { P: () => P, hair: 0.01 } }, lamps: [{ name: 'one', at: () => place(side), c: 0xffffff, k: () => k }], today: () => quiet });
      await until(() => E.light().frames > 3); const a = await look(12); side = 1; const b = await look(12); quiet = true; const c = await look(4); quiet = false; R.laid._seen = { plainly, a, b, c, who: E.light().who.ball };
      R.laid.otherPaint = !a.own && !b.own && a.back && b.back; R.laid.sides = a.l > a.r * 1.25 && b.r > b.l * 1.25; R.laid.noLightAdded = a.lights === lamps && b.lights === lamps; R.laid.todaysOwn = c.own && c.back && Math.abs(c.l - plainly.l) < 24 && Math.abs(c.r - plainly.r) < 24;
      H.drop(); const e0 = E.light(), e = await look(4); R.laid.letGo = e0.sets === 0 && e.own && E.light().frames === e0.frames;
      const said = [], err0 = console.error; console.error = (...m) => said.push(m.join(' ')); try { lib.light(T, { who: { ball: { P: () => P, lit: NaN } }, lamps: [{ at: () => place(1), k: 40 }] }); await until(() => said.length > 0, 20000); const f = await look(6); R.laid._said = said.slice(0, 2).map(m => m.slice(0, 160)); R.laid.neverStops = said.length === 1 && /ball/.test(said[0]) && f.own && f.back && E.light().sets === 0 && E.getState() === 'play'; } finally { console.error = err0; }
    } finally { E.renderer.render = raw; E.scene.remove(who); g.dispose(); mat.dispose(); }
    return R; }).catch(e => ({ threw: String(e && e.message || e) }));
  const good = (q) => !!q && Object.entries(q).every(([k, v]) => k[0] === '_' || v === true); K.lightAbsent = good(lightProof.absent); K.lightLaid = good(lightProof.laid); if (!(K.lightAbsent && K.lightLaid)) console.log('light proof parts:', JSON.stringify(lightProof)); }
K.farSeam = await p.evaluate(() => {
  const E = window.__enc, f = E.farFor, fx = window.__CHAPTERS__.chtest;
  return typeof f === 'function' && !!(fx && fx.render && fx.render.far == null) && f(fx) === 160 && f(null) === 160 && f({}) === 160
      && f({ render: {} }) === 160 && f({ render: { far: 0 } }) === 160 && f({ render: { far: 400 } }) === 400 && E.camera.far === 160;
}).catch(() => false);
/* v34.0 (24 Dec 2026, H-SPEED; R157) · WHAT STANDS NEAR IS DRAWN BEFORE WHAT STANDS BEHIND IT (the hundred-and-thirteenth seam, `render: { frontFirst }`; tools/patchthree.mjs): absent 0, true 25 m, a number that many metres; the fixture declares none, and its renderer is
   asked for none. Then the library's own list, with five things whose paints were made in this order: a room's shell, a wall far off, a table, a cup, and a body with bones. With the seam the body is first, then the cup, the table, the shell, and the wall, which reaches past
   the limit, last; asked for the people alone, the body and then three's order; without it three's order; and with one thing among them painted by its turn (it keeps no depth) the whole drawing keeps three's order. The picture is the same each way, point for point */
{ const front = await p.evaluate(() => {
  const E = window.__enc, f = E.frontFor, fx = window.__CHAPTERS__.chtest, T = E.stage.three, R = E.renderer, was = R.encFront, own = [];
  const said = f(fx) === 0 && f(null) === 0 && f({}) === 0 && f({ render: {} }) === 0 && f({ render: { frontFirst: false } }) === 0 && f({ render: { frontFirst: true } }) === 25 && f({ render: { frontFirst: 60 } }) === 60 && f({ render: { frontFirst: 'people' } }) === 1e-6 && was === 0;
  const S = new T.Scene(), C = new T.PerspectiveCamera(60, 1, 0.1, 400), rt = new T.WebGLRenderTarget(64, 64), px = () => { const a = new Uint8Array(64 * 64 * 4); R.readRenderTargetPixels(rt, 0, 0, 64, 64, a); return a; };
  const add = (name, w, x, y, z, m, K = T.Mesh) => { const g = new T.BoxGeometry(w, w, w), q = new K(g, new T.MeshBasicMaterial(m)); own.push(g, q.material); q.name = name; q.position.set(x, y, z); S.add(q); return q; };
  add('shell', 12, 0, 0, -3, { color: 0x204060, side: T.BackSide }); add('far', 40, 0, 0, -80, { color: 0x806020 }); add('table', 1, 0.3, -0.4, -3, { color: 0x604020 }); add('cup', 0.3, 0.1, 0, -2, { color: 0xe0e0e0 });
  { const b = add('body', 1.2, -0.6, 0, -4, { color: 0xa06050 }, T.SkinnedMesh), n = b.geometry.attributes.position.count, w = new Float32Array(n * 4), bone = new T.Bone(); for (let i = 0; i < n; i++) w[i * 4] = 1; b.geometry.setAttribute('skinIndex', new T.Uint16BufferAttribute(new Uint16Array(n * 4), 4)); b.geometry.setAttribute('skinWeight', new T.BufferAttribute(w, 4)); b.add(bone); S.updateMatrixWorld(true); b.bind(new T.Skeleton([bone])); }
  const wasT = R.getRenderTarget(), ask = (front) => { R.encFront = front; R.setRenderTarget(rt); R.render(S, C); const l = R.renderLists.get(S, 0).opaque.map(q => q.object.name).join(' '); return [l, px()]; }, same = (a, b) => a.every((v, i) => v === b[i]);
  try { const N = ask(0), A = ask(1e-6), B = ask(25), odd = add('turn', 0.2, -0.5, 0.5, -2, { color: 0x30c030, depthWrite: false }), D = ask(25); S.remove(odd); const Z = ask(undefined);
    const o = { said, nothing: N[0] === 'shell far table cup body', people: A[0] === 'body shell far table cup', near: B[0] === 'body cup table shell far', byTurn: D[0] === 'shell far table cup body turn', back: Z[0] === N[0], picture: same(A[1], B[1]) && same(A[1], Z[1]) && same(A[1], N[1]) && new Set(A[1]).size > 6 }; return Object.values(o).every(v => v === true) ? true : { o, l: [N[0], A[0], B[0], D[0], Z[0]] };
  } finally { R.encFront = was; R.setRenderTarget(wasT); rt.dispose(); for (const q of own) q.dispose(); }
}).catch(e => String(e && e.message || e)); K.frontSeam = front === true; if (!K.frontSeam) console.log('front seam:', JSON.stringify(front)); }
/* v35.0 (25 Dec 2026, H-OWED) · PLAY BEGINS UNDER ITS CARD (the hundred-and-eighteenth seam, `playUnder: true`): the fixture declares none, and its play begins when the card has gone, as ever. Declared, play is there while the card is still black, more than one of its
   frames has passed before the card begins to go, the card lies over what play lays over everything, and it is the same play when it has gone (begun once); and the stage has been asked, once and before play, to unpack what the phase says first */
{ const c = await b.newContext({ viewport: { width: 900, height: 600 } }), q = await c.newPage(); q.on('pageerror', e => errs.push('pageerror (play under the card): ' + e.message)); try {
  const go = async (on) => { await q.goto(PAGE + (PAGE.includes('?') ? '&' : '?') + 'ch=chtest', { waitUntil: 'load', timeout: 180000 }); await q.waitForFunction(() => !!window.__enc, null, { timeout: 180000 }); return q.evaluate((on) => new Promise(done => { const E = window.__enc, S = E.stage, el = document.getElementById('chapter'), u0 = S.updateNotes, o = { declared: E.chapter.playUnder === true, black: 0, going: 0, after: 0, z: 0, seen: [], warm: [] }; S.warmPhase = (p) => o.warm.push(E.getState());
      if (on) E.chapter.playUnder = true; S.updateNotes = function (...a) { if (E.getState() === 'play') { const k = el.classList; if (k.contains('hide')) { if (++o.after === 3) { S.updateNotes = u0; delete S.warmPhase; done(o); } } else { if (k.contains('in')) o.black++; else o.going++; o.z = +getComputedStyle(el).zIndex; } } return u0.apply(this, a); };
      const w = setInterval(() => { const s = E.getState() + ' ' + (el.classList.contains('hide') ? 'gone' : el.classList.contains('in') ? 'black' : 'going'); if (o.seen[o.seen.length - 1] !== s) o.seen.push(s); if (o.after > 2) clearInterval(w); }, 15); document.getElementById('startBtn').click(); }), on); };
  const a = await go(false), r = await go(true); K.playUnderAbsent = !a.declared && a.black === 0 && a.going === 0 && a.after === 3 && !a.warm.length; K.playUnder = r.black >= 2 && r.after === 3 && r.z === 14 && r.warm.join() === 'chapter' && r.seen.filter(s => s.startsWith('play')).join() === 'play black,play going,play gone'; if (!K.playUnderAbsent || !K.playUnder) console.log('play under the card:', JSON.stringify([a, r])); } finally { await c.close(); } }
/* v35.0 (25 Dec 2026, H-LOAD) · THE ENGINE RESTS UNDER THE BLACK (the hundred-and-seventeenth seam, `render: { curtainRest: true }`): how many of the page's own frames the engine works out under a loading screen that a stage not ready holds for sixty of them: every one where nothing is declared, four a second where it is, and play comes all the same.
   Each of those sixty is told to the page as a sixtieth of a second, whatever it took: held against a clock the count hung on the machine (with sixteen browsers on it a page has four frames in two seconds) */
{ const c = await b.newContext({ viewport: { width: 900, height: 600 } }), q = await c.newPage(); q.on('pageerror', e => errs.push('pageerror (curtain rest): ' + e.message)); try {
  await q.addInitScript(() => { const own = window.requestAnimationFrame.bind(window), C = window.__even = { on: false, n: 0, t: 0, seen: -1 }; window.requestAnimationFrame = (f) => own((now) => { if (now !== C.seen) { C.seen = now; if (C.on) { C.t += 1000 / 60; C.n++; } else C.t = now; } f(C.t); }); });
  const under = async (rest) => { await q.goto(PAGE + (PAGE.includes('?') ? '&' : '?') + 'ch=chtest', { waitUntil: 'load', timeout: 180000 }); await q.waitForFunction(() => !!window.__enc, null, { timeout: 180000 }); const n = await q.evaluate((rest) => new Promise((res) => { const E = window.__enc, S = E.stage, C = window.__even, r0 = S.ready, u0 = S.updateFire; let n = 0, t0 = 0, done = false;
      if (rest) E.chapter.render = { ...E.chapter.render, curtainRest: true }; S.updateFire = function (...a) { if (C.on) n++; return u0.apply(this, a); };
      S.ready = () => { if (!t0 && document.getElementById('title').classList.contains('hide')) t0 = performance.now(); if (!done && !C.on && t0 && performance.now() - t0 > 400 && E.worldCovered()) { C.on = true; C.n = n = 0; } if (C.on && C.n >= 60) { C.on = false; done = true; res(n); } return done && r0(); };      // (asked first as the loading screen goes up, once the chapter's card has stood)
      document.getElementById('startBtn').click(); }), rest);
    await q.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 180000 }); return n; };
  const a = await under(false), r = await under(true); K.curtainRestAbsent = a >= 56; K.curtainRest = r >= 3 && r <= 6; if (!K.curtainRestAbsent || !K.curtainRest) console.log('of sixty frames under the black the engine worked out:', a, r); } finally { await c.close(); } }
/* v35.0 (25 Dec 2026, H-SPEED; found by H-LIGHT) · A PICTURE COPIED TWICE WITH NOTHING DRAWN BETWEEN LANDS BOTH TIMES (tools/patchthree.mjs): three forgets to choose the place when the place already holds it, and the copy went wherever the last one chosen was */
K.copyTwice = await p.evaluate(() => { const E = window.__enc, T = E.stage.three, R = E.renderer, gl = R.getContext(), t = new T.FramebufferTexture(8, 8), was = R.getRenderTarget(); try { R.setRenderTarget(null); R.copyFramebufferToTexture(t); while (gl.getError()) { /* what was there before */ }
  R.state.bindTexture(gl.TEXTURE_2D, R.properties.get(t).__webglTexture, gl.TEXTURE0); R.state.activeTexture(gl.TEXTURE0 + 3); gl.bindTexture(gl.TEXTURE_2D, null); R.copyFramebufferToTexture(t); return gl.getError() === gl.NO_ERROR; } finally { R.setRenderTarget(was); t.dispose(); R.resetState(); } }).catch(e => String(e && e.message || e)); if (K.copyTwice !== true) console.log('a picture copied twice:', K.copyTwice);
/* v35.0 (25 Dec 2026, H-SPEED; R157, R239) · WHAT IS HIDDEN IS NOT GONE THROUGH (the hundred-and-sixteenth seam, `render: { restHidden }`): the fixture declares none, and a hidden thing's place is worked out in every frame as ever. Asked for (?opt=restAll:1): a thing moved inside a hidden one is left
   where it was by the frame's own walk, and told rightly when asked by its own function, by a box round it, by a ray, by a walk of its own, and as the bone of a skin that is shown; shown again it stands where it was moved to, and so it does where the drawing itself shows it, after the frame's walk (as the finale's mirrors do); and with the word gone every hidden thing is gone through again */
{ const rest = await p.evaluate(async () => {
  const E = window.__enc, T = E.stage.three, S = E.scene, O = E.opt, was = O.restAll, own = [], X = (o) => o.matrixWorld.elements[12], raf = () => new Promise(r => requestAnimationFrame(r)), drawn = async (n) => { const f = E.renderer.info.render.frame + n, t = performance.now(); while (E.renderer.info.render.frame < f && performance.now() - t < 30000) await raf(); };
  const o = { said: E.restFor(window.__CHAPTERS__.chtest) === null && E.restFor(null) === null && E.restFor({ render: {} }) === null && E.restFor({ render: { restHidden: true } }) === true && E.restFor({ render: { restHidden: false } }) === false && was === true && E.resting() === true };      /* (1 Jan 2027, R402: asked of every chapter that does not say no: the word is on, and gone through again only where it is taken back) */ O.restAll = false;
  const out = new T.Group(), hid = new T.Group(), at = new T.Group(), g = new T.BoxGeometry(0.2, 0.2, 0.2), q = new T.MeshBasicMaterial(), m = new T.Mesh(g, q), bone = new T.Bone(); own.push(g, q); at.add(m, bone); hid.add(at); out.add(hid); out.position.y = -50; S.add(out);
  const sg = new T.BoxGeometry(0.1, 0.1, 0.1), n = sg.attributes.position.count, w = new Float32Array(n * 4); for (let i = 0; i < n; i++) w[i * 4] = 1; sg.setAttribute('skinIndex', new T.Uint16BufferAttribute(new Uint16Array(n * 4), 4)); sg.setAttribute('skinWeight', new T.BufferAttribute(w, 4)); own.push(sg); const sk = new T.Skeleton([bone], [new T.Matrix4()]);
  try { hid.visible = false; await drawn(2); at.position.x = 1; await drawn(6); o.asEver = E.resting() === false && X(m) === 1;
    O.restAll = true; await drawn(6); o.rests = E.resting() === true; at.position.x = 2; await drawn(6); o.left = X(m) === 1;
    o.function = m.getWorldPosition(new T.Vector3()).x === 2; at.position.x = 3; o.box = Math.abs(new T.Box3().setFromObject(m).min.x - 2.9) < 1e-6;
    at.position.x = 4; o.ray = new T.Raycaster(new T.Vector3(4, -49, 0), new T.Vector3(0, -1, 0)).intersectObject(out, true).length > 0; at.position.x = 5; m.updateMatrixWorld(); o.walk = X(m) === 5;
    at.position.x = 6; sk.update(); o.bone = X(bone) === 6; at.position.x = 7; hid.visible = true; await drawn(6); o.shown = X(m) === 7;
    hid.visible = false; await drawn(6); at.position.x = 9; m.frustumCulled = false; let during = null; const sb = S.onBeforeRender; m.onBeforeRender = () => { if (during === null) during = X(m); }; S.onBeforeRender = function (...a) { hid.visible = true; return sb.apply(this, a); };      // (shown by the drawing itself, when the frame's walk is over)
    try { await drawn(6); } finally { S.onBeforeRender = sb; delete m.onBeforeRender; } o.drawn = during === 9;
    hid.visible = false; O.restAll = false; await drawn(6); at.position.x = 8; await drawn(6); o.again = E.resting() === false && X(m) === 8; return Object.values(o).every(v => v === true) ? true : o; }
  finally { O.restAll = was; S.remove(out); sk.dispose(); for (const d of own) d.dispose(); }
}).catch(e => String(e && e.message || e)); K.restSeam = rest === true; if (!K.restSeam) console.log('rest seam:', JSON.stringify(rest)); }
/* v35.0 (25 Dec 2026, H-SPEED; R157) · WHAT CANNOT BE SEEN IS NOT SENT (the hundred-and-nineteenth seam, `render: { onlySeen }`): the fixture declares none, and whatever stands in the lens's cone by its ball is drawn as ever, even in a group laid out of sight. With the rule: a long bar whose ball touches the picture and whose box does not is left out;
   a group given 0 is not gone through, given null it is; given the cones of an opening, what stands behind the opening is drawn and what stands beside it is not; a body is asked by its bones and their reach, and one told -1 never; an opening behind the lens is 0, a lens standing in the opening null */
{ const seen = await p.evaluate(() => {
  const E = window.__enc, T = E.stage.three, R = E.renderer, S = new T.Scene(), own = [], C = new T.PerspectiveCamera(60, 1, 0.05, 100), t = new T.WebGLRenderTarget(64, 64); C.position.set(0, 0, 5); C.updateMatrixWorld();
  const g = (x, y, z) => { const b = new T.BoxGeometry(x, y, z); own.push(b); return b; }, q = new T.MeshBasicMaterial(); own.push(q, t); const mk = (geo, x, y, z, P = S) => { const m = new T.Mesh(geo, q); m.position.set(x, y, z); P.add(m); return m; };
  const small = g(0.1, 0.1, 0.1), mid = mk(small, 0, 0, 0), bar = mk(g(0.1, 40, 0.1), 6, 0, 0), side = mk(small, 2, 0, 0), in0 = new T.Group(), inN = new T.Group(), inC = new T.Group(); S.add(in0, inN, inC); const a0 = mk(small, 0.3, 0, 0, in0), aN = mk(small, -0.3, 0, 0, inN), cA = mk(small, 0, 0.3, 0, inC), cB = mk(small, 1.5, 0.3, 0, inC);
  const bone = new T.Bone(), sg = g(0.1, 0.1, 0.1), n = sg.attributes.position.count, w = new Float32Array(n * 4); for (let i = 0; i < n; i++) w[i * 4] = 1; sg.setAttribute('skinIndex', new T.Uint16BufferAttribute(new Uint16Array(n * 4), 4)); sg.setAttribute('skinWeight', new T.BufferAttribute(w, 4)); const body = new T.SkinnedMesh(sg, q); body.frustumCulled = false; const hold = new T.Group(); hold.add(bone); S.add(hold, body); S.updateMatrixWorld(true); body.bind(new T.Skeleton([bone]));
  const look = (rule) => { const had = new Set(), put = R.renderBufferDirect, was = R.encSee, rt = R.getRenderTarget(); R.encSee = rule ? E.see : null; R.renderBufferDirect = function (cam, sc, geo, mat, ob) { had.add(ob); return put.apply(this, arguments); }; try { R.setRenderTarget(t); R.render(S, C); } finally { R.renderBufferDirect = put; R.encSee = was; R.setRenderTarget(rt); } return had; };
  try { const o = { said: E.seeFor(window.__CHAPTERS__.chtest) === false && E.seeFor(null) === false && E.seeFor({ render: {} }) === false && E.seeFor({ render: { onlySeen: 'yes' } }) === false && E.seeFor({ render: { onlySeen: true } }) === true && E.seeing() === false && !R.encSee && E.thingsSeen() === false }; E.see.people = true;      // (2 Jan 2027: the older chapters ask it of things alone, `people` false; the fixture is none of them)
    const door = (z) => [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].map(([x, y]) => new T.Vector3(x, y, z)), cone = E.seeThrough(C, door(2)); o.cone = !!cone && cone.length >= 16; o.behind = E.seeThrough(C, door(8)) === 0; o.within = E.seeThrough(C, door(5)) === null;
    in0.encPart = 0; inC.encPart = [cone]; let h = look(false); o.asEver = [mid, bar, side, a0, aN, cA, cB, body].every(m => h.has(m));
    h = look(true); o.box = h.has(mid) && h.has(side) && !h.has(bar); o.none = !h.has(a0) && h.has(aN); o.through = h.has(cA) && !h.has(cB); o.body = h.has(body);
    hold.position.x = 30; h = look(true); o.away = !h.has(body); E.see.people = false; h = look(true); o.things = h.has(body) && !h.has(bar) && h.has(mid); E.see.people = true; body.encReach = -1; h = look(true); o.never = h.has(body); body.encReach = 40; h = look(true); o.reach = h.has(body);
    inC.encPart = [cone, E.seeThrough(C, door(2).map(v => (v.x += 1.2, v)))]; in0.encPart = null; h = look(true); o.two = h.has(cA) && h.has(cB) && h.has(a0); return Object.values(o).every(v => v === true) ? true : o; }
  finally { body.skeleton.dispose(); for (const d of own) d.dispose(); }
}).catch(e => String(e && e.message || e)); K.seenSeam = seen === true; if (!K.seenSeam) console.log('only what is seen:', JSON.stringify(seen)); }
/* v35.0 (25 Dec 2026, DESK B; R238) · A POINT OF A POSED BODY READ WHERE ITS NUMBERS LIE (applyBoneTransform and normalizeSkinWeights, main.js) IS THREE'S OWN, TO THE LAST BIT: a body of 4,000 points on nine bones, its lists of every kind a file may carry (bytes, shorts and whole numbers for the weights, lists apart and laced
   into one), each point asked of both; a point of no weight at all; a point asked for in four numbers. And the check itself: one weight moved by a thousandth is found */
{ const skin = await p.evaluate(() => { const E = window.__enc, T = E.stage.three, three = E.skin3, SM = T.SkinnedMesh.prototype; if (!three || SM.applyBoneTransform === three.applyBoneTransform) return 'not laid'; let seed = 11; const R = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }, N = 4000, NB = 9, out = [], turn = () => new T.Quaternion(R() - 0.5, R() - 0.5, R() - 0.5, R() - 0.5).normalize();
    const bones = [], inv = []; for (let i = 0; i < NB; i++) { const q = new T.Bone(); q.matrixWorld.compose(new T.Vector3(R() * 4, R() * 2, R() * 4), turn(), new T.Vector3(1.2, 1.2, 1.2)); bones.push(q); inv.push(new T.Matrix4().compose(new T.Vector3(R(), R(), R()), turn(), new T.Vector3(1, 1, 1)).invert()); }
    for (const [W0, m] of [[Uint8Array, 255], [Uint16Array, 65535], [Float32Array, 0]]) for (const laced of [false, true]) { const P = new Int16Array(N * 3), I = new Uint8Array(N * 4), W = new W0(N * 4), g = new T.BufferGeometry(); for (let i = 0; i < P.length; i++) P[i] = Math.round((R() * 2 - 1) * 32767);
      for (let i = 0; i < N; i++) for (let j = 0; j < 4; j++) { I[i * 4 + j] = Math.floor(R() * NB); const w = i === 7 || R() < 0.3 ? 0 : R(); W[i * 4 + j] = m ? Math.round(w * m) : w; }
      const put = (n, A, w, nrm, st, at) => { if (!laced) return g.setAttribute(n, new T.BufferAttribute(A, w, nrm)); const L = new A.constructor(N * st); for (let i = 0; i < N; i++) for (let j = 0; j < w; j++) L[i * st + at + j] = A[i * w + j]; g.setAttribute(n, new T.InterleavedBufferAttribute(new T.InterleavedBuffer(L, st), w, at, nrm)); }; put('position', P, 3, true, 4, 0); put('skinIndex', I, 4, false, 5, 1); put('skinWeight', W, 4, !!m, 6, 2);
      const b = new T.SkinnedMesh(g, new T.MeshBasicMaterial()); b.skeleton = new T.Skeleton(bones, inv); b.bindMatrix.compose(new T.Vector3(0.1, 0.2, 0.3), turn(), new T.Vector3(1.1, 1.1, 1.1)); b.bindMatrixInverse.copy(b.bindMatrix).invert();
      const a = g.attributes.skinWeight, A = a.array, first = A.slice(); SM.normalizeSkinWeights.call(b); const mine = A.slice(); A.set(first); three.normalizeSkinWeights.call(b); let bad = 0; for (let i = 0; i < A.length; i++) if (!Object.is(A[i], mine[i])) bad++;
      const u = new T.Vector3(), v = new T.Vector3(), ask = () => { let q = 0; for (let i = 0; i < N; i++) { u.fromBufferAttribute(g.attributes.position, i); v.copy(u); three.applyBoneTransform.call(b, i, u); SM.applyBoneTransform.call(b, i, v); if (!Object.is(u.x, v.x) || !Object.is(u.y, v.y) || !Object.is(u.z, v.z)) q++; } return q; }; bad += ask(); const x = new T.Vector4(1, 2, 3, 1), y = x.clone(); three.applyBoneTransform.call(b, 5, x); SM.applyBoneTransform.call(b, 5, y); if (!x.equals(y)) bad++;
      out.push(bad); if (laced && !m) { const go = SM.applyBoneTransform; SM.applyBoneTransform = function (i, t) { go.call(this, i, t); if (i === 9) t.x += 1e-3; return t; }; out.push(ask() === 1 ? 0 : 'the check is blind'); SM.applyBoneTransform = go; } g.dispose(); }
    return out.every(v => v === 0) ? true : out; }).catch(e => String(e && e.message || e)); K.skinSame = skin === true; if (!K.skinSame) console.log('a posed point, the quick way against three:', JSON.stringify(skin)); }
/* v35.0 (25 Dec 2026, DESK B; R238, R239) · THE FILES READ BESIDE THE PAGE (readAside, main.js). On this page, long in play: some came by the reader, none had to be asked for again. Then the reader planted DEAF (made, and never a word from it): the page finds it out, asks for every file itself, and play comes all the same;
   and planted as a browser that will not have it (its making throws): the page asks for itself from the first */
{ const now = await p.evaluate(() => window.__enc.readAside()); K.asideReads = now.at === true && now.off === false && now.read > 0 && now.back === 0; if (!K.asideReads) console.log('the reader:', JSON.stringify(now));
  const plant = (deaf) => { const B = window.Blob, U = URL.createObjectURL.bind(URL), W = window.Worker, mine = new Set(); window.Blob = class extends B { constructor(q, o) { super(q, o); this.mine = Array.isArray(q) && typeof q[0] === 'string' && q[0].includes('fetch(d.u'); } };
    URL.createObjectURL = (x) => { const u = U(x); if (x && x.mine) mine.add(u); return u; }; window.Worker = function (u, o) { if (!mine.has(u)) return new W(u, o); window.__planted = (window.__planted || 0) + 1; if (!deaf) throw new Error('planted: no reader'); return { postMessage() {}, terminate() {} }; }; };
  const open = async (deaf) => { const c = await b.newContext({ viewport: { width: 900, height: 600 } }), q = await c.newPage(); q.on('pageerror', e => errs.push('pageerror (the reader): ' + e.message)); try { await q.addInitScript(plant, deaf); await q.goto(PAGE + (PAGE.includes('?') ? '&' : '?') + 'ch=chtest', { waitUntil: 'load', timeout: 180000 });
    await q.waitForFunction(() => { const E = window.__enc, r = E && E.readAside(); return r && r.off && !r.waits; }, null, { timeout: 180000, polling: 200 }); if (deaf) { await q.evaluate(() => document.getElementById('startBtn').click()); await q.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 180000 }); }
    return await q.evaluate(() => ({ ...window.__enc.readAside(), planted: window.__planted || 0, ready: window.__enc.getState() })); } finally { await c.close(); } };
  const deaf = await open(true), none = await open(false); K.asideDeaf = deaf.planted === 1 && deaf.off && !deaf.at && deaf.read === 0 && deaf.back > 0 && deaf.ready === 'play'; K.asideNone = none.planted === 1 && none.off && !none.at && none.read === 0; if (!K.asideDeaf || !K.asideNone) console.log('the reader planted deaf, and refused:', JSON.stringify([deaf, none])); }
/* v35.0 (25 Dec 2026, H-SPEED; R157) · WHO IS NOT IN THE PICTURE NEED NOT BE POSED (the hundred-and-fifteenth seam, `ctx.cullBySphere(..., seen)`): two small things side by side, one whose sphere carries a word and one whose sphere carries none, before the lens, behind it, behind it
   with ?opt=poseSeen:0, and before it again: the word is called once at each drawing the thing stands in the picture of, never behind the lens unless the switch asks for everybody; both are hidden and shown exactly alike; and the drawings are counted, but while the switch asks for everybody */
{ const seen = await p.evaluate(() => {
  const E = window.__enc, T = E.stage.three, cam = E.camera, g = new T.BoxGeometry(0.2, 0.2, 0.2), m = new T.MeshBasicMaterial(), mk = () => { const q = new T.Group(); q.add(new T.Mesh(g, m)); E.scene.add(q); return q; }, a = mk(), b = mk(), V = new T.Vector3(), was = E.opt.poseSeen; let n = 0;
  E.cullBySphere(a, 0, 0, 0, 0.3, () => { n++; }); E.cullBySphere(b, 0, 0, 0, 0.3);
  const ask = (d) => { cam.updateWorldMatrix(true, false); V.set(0, 0, d).applyMatrix4(cam.matrixWorld); for (const q of [a, b]) { q.position.copy(V); q.updateMatrixWorld(true); } n = 0; const t = E.cullTurns(); E.cullInstances(false); return [n, a.children[0].layers.mask, b.children[0].layers.mask, E.cullTurns() - t].join(); };
  try { const L = [ask(-3), ask(3)]; E.opt.poseSeen = false; L.push(ask(3)); E.opt.poseSeen = was; L.push(ask(-3)); return was === true && L.join(' ') === '1,1,1,1 0,0,0,1 1,0,0,0 1,1,1,1' ? true : L.join(' '); }
  finally { E.opt.poseSeen = was; for (const q of [a, b]) E.scene.remove(q); g.dispose(); m.dispose(); E.cullInstances(false); }
}).catch(e => String(e && e.message || e)); K.seenSeam = seen === true; if (!K.seenSeam) console.log('seen seam:', JSON.stringify(seen)); }
/* v33.0 (R109 of episode 5 chapter 5) · A STAGE'S COMING SHOTS, DRAWN UNDER THE CURTAIN (the hundred-and-seventh seam) — a stage with a `preroll()` has each step of its
   iterator drawn once by the engine before the curtain lifts, and the iterator closed (its own finally puts the world back); a stage without one is not touched. The
   fixture's stages two moments of its drum, a metre and two up: both were drawn, the second once more as `'all'` (everything staged, into one pixel), the drum is back where it
   rests, and with the preroll taken away the engine runs nothing */
K.prerollOn = await p.evaluate(() => { const E = window.__enc, S = E.stage, q = E.preroll(), c = S && S.preCount;
  return !!c && q.runs >= 1 && q.n === 3 && q.all === 1 && q.capped === false && q.on === false && c.runs === q.runs && c.n === 2 * c.runs && c.back === c.runs; }).catch(() => false);
/* (the step that answers 'all' is drawn with nothing left out for being outside the picture; after it, as after every step, exactly as many things are tested again as before) */
K.prerollAllPutBack = await p.evaluate(() => { const c = window.__enc.stage.preCount.cull; return Array.isArray(c) && c.length === 4 && c[0] > 0 && c.every(v => v === c[0]); }).catch(() => false);
K.prerollPutBack = await p.evaluate(() => { const S = window.__enc.stage; return Math.abs(S.drum.position.y - S.drumRestY) < 1e-9; }).catch(() => false);
K.prerollAbsent = await p.evaluate(async () => { const E = window.__enc, S = E.stage, keep = S.preroll, q0 = E.preroll(), c0 = Object.assign({}, S.preCount);
  delete S.preroll; let q1; try { await E.prerollRun(); q1 = E.preroll(); } finally { S.preroll = keep; }
  return q1.runs === q0.runs && q1.n === 0 && S.preCount.runs === c0.runs && S.preCount.n === c0.n; }).catch(() => false);
/* v34.0 (24 Dec 2026) · A PLAY DRAWN WITH NO LIGHT AT ALL (`render.noLight`) — a device that remembers a state of no light asks for it where a chapter says nothing, as it always did; a chapter that says its play is drawn with none has it asked for ahead
   by name, and passes the memory's over. And the asking ahead itself (THE PROGRAMS ASKED FOR AHEAD): programs were asked for before the curtain wanted them, and not one stand-in is left waiting */
K.noLightSeam = await p.evaluate(() => { const E = window.__enc, C = window.__CHAPTERS__.chtest, KEY = 'mz.encounters.lightsets', N = '0,0,0,0,0,0,0,0', was = localStorage.getItem(KEY);
  try { const all = JSON.parse(was || '{}'); for (const k of ['chtest', 'chtest:low', 'chtest:own', 'chtest:low:own']) all[k] = [...(all[k] || []), N]; localStorage.setItem(KEY, JSON.stringify(all)); const off = E.lightMem().includes(N); C.render.noLight = true; const on = E.lightMem().includes(N); delete C.render.noLight; return off && !on && E.lightMem().includes(N); }
  finally { if (was === null) localStorage.removeItem(KEY); else localStorage.setItem(KEY, was); } }).catch(() => false);
K.askedAhead = await p.evaluate(() => { const a = window.__enc.ahead(); return a.asked > 0 && a.left === 0; }).catch(() => false);
/* (and the graphics lost on the title and given back: asked for again, from the first) */
{ const q = await b.newPage({ viewport: { width: 900, height: 600 } }); try { await q.goto(PAGE + sep + 'ch=chtest', { waitUntil: 'load' }); const all = () => q.waitForFunction(() => { const a = window.__enc && window.__enc.ahead(); return a && a.asked > 0 && a.left === 0 && window.__enc.loads().pending === 0; }, null, { timeout: 120000, polling: 100 }); await all(); await q.waitForTimeout(600);
    const n = await q.evaluate(() => { const E = window.__enc, x = E.renderer.getContext().getExtension('WEBGL_lose_context'); window.__lost = x; const n = E.ahead().asked; x.loseContext(); return n; }); await q.waitForTimeout(300); const gone = await q.evaluate(() => window.__enc.ahead().left); await q.evaluate(() => window.__lost.restoreContext());
    K.askedAgain = gone === 0 && await q.waitForFunction((n) => { const a = window.__enc.ahead(); return a.asked > n && a.left === 0 && window.__enc.renderer.info.programs.length > 0; }, n, { timeout: 60000, polling: 100 }).then(() => true, () => false); } catch (e) { console.log('asked again threw', e && e.message); K.askedAgain = false; } finally { await q.close(); } }
if (!(K.prerollOn && K.prerollPutBack && K.prerollAbsent && K.prerollAllPutBack)) console.log('preroll', JSON.stringify(await p.evaluate(() => ({ q: window.__enc.preroll(), c: window.__enc.stage.preCount, y: window.__enc.stage.drum.position.y, y0: window.__enc.stage.drumRestY })).catch(() => null)));
/* v31.0 (R58) · A CHAPTER'S OWN MIX (the eighty-seventh seam) — a chapter that declares no `mix` has the game's duck under a
   voice (0.40) and no limiter laid between the master and the speakers; one that declares `mix: { duck, limit }` has its
   own duck and the limiter (the compressor at -2 dBFS after MIX_LIM_PRE, 0.877); taken away again, both are as they were.
   (With no sound yet the master does not exist and nothing can be laid: then only the duck is checked) */
K.mixSeam = await p.evaluate(() => {
  const E = window.__enc, fx = window.__CHAPTERS__.chtest;
  const had = 'mix' in fx, a = E.mix(), d0 = E.duck().floor;
  fx.mix = { duck: 0.25, limit: true }; const on = E.mixSync(); const m = E.mix(), d1 = E.duck().floor;
  delete fx.mix; const off = E.mixSync(); const c = E.mix(), d2 = E.duck().floor;
  const laid = !m.master || (on === true && m.limit === true && m.thr === -2 && m.pre === 0.877);
  return !had && a.duck === 0.4 && a.limit === false && d0 === 0.4 && laid && m.duck === 0.25 && d1 === 0.25
      && off === false && c.limit === false && c.duck === 0.4 && d2 === 0.4;
}).catch(() => false);
await settle();

/* v27.0: SPIRIT VISION (the fiftieth seam) — a chapter that declares `vision` has the eye on its HUD (body.hasVision) and
   V: V opens it (on, its wave going out), a held radius is the radius drawn and its openness the first six metres of it,
   the pass draws every frame while the wave is out (`drawn`) and stops the frame it is home (the world drawn straight to
   the screen again), a hold let go while it is shut runs home, the eye button closes it as V does; the spirit handed to
   ctx.spirit lives on the vision's own layer, which the world's lens never draws; and the pass itself built and ran
   (`ok`, no error). (kitReset shutting it is proved at the end, with the others a reset clears.) */
await lbl('vision');
K.visionSeam = await p.evaluate(async () => {
  const E = window.__enc, R = {};
  const frames = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  const poll = async (fn, ms) => { const t0 = performance.now(); while (!fn()) { if (performance.now() - t0 > ms) return false; await frames(1); } return true; };
  const s0 = E.vision();
  R.declared = s0.decl === true && s0.on === false && s0.r === 0 && s0.drawn === 0;
  const sp = E.chapterWorld().getObjectByName('spirit');
  R.spiritLayer = !!sp && sp.layers.mask === (1 << 9) && !E.camera.layers.test(sp.layers);
  R.hud = document.body.classList.contains('hasVision') && !!document.getElementById('visionBtn');
  document.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyV', key: 'v', bubbles: true }));
  await frames(2);
  const s1 = E.vision(); R.keyOpens = s1.on === true && s1.dir === 1 && s1.switches === 1;
  E.kit.vision({ r: 3, moving: false }); await frames(3);
  const s2 = E.vision(); R.held = s2.r === 3 && Math.abs(s2.k - 0.5) < 1e-3;
  await frames(3);
  const s3 = E.vision(); R.passRuns = s3.drawn > s2.drawn && s3.ok === true && s3.err === null;
  /* closed by the eye button over the hold: the hold is let go and the wave runs home from 3 m */
  /* (read on the same tick: from 3 m the wave is home in 0.14 s of its clock, which two drawn frames of this box's
     capped 0.1 s already pass, so a read two frames later found it home and called the press a failure) */
  E.kit.vision(null);
  document.getElementById('visionBtn').click();
  const s4 = E.vision(); R.buttonCloses = s4.on === false && s4.dir === -1 && s4.switches === 2;
  R.home = await poll(() => E.vision().r === 0 && E.vision().dir === 0, 90000);
  const d0 = E.vision().drawn; await frames(4);
  R.passStops = E.vision().drawn === d0;
  /* a hold let go while shut runs home, never out */
  E.kit.vision({ r: 2, moving: true }); await frames(2);
  E.kit.vision(null);
  R.releaseHome = E.vision().dir === -1 && await poll(() => E.vision().r === 0, 90000);
  /* (R131) a LOCK keeps his sight as it is: opened, then locked, a press of the eye (its button, and V) is refused (still
     on, the switch count unmoved), the lock's own words said under the reticle, the eye lit as in use (`locked`, never the
     dimmed `held`), and its wave left to run out (never held at a radius); kit.vision(false) lets it go and closes it */
  E.kit.vision(true); E.kit.vision({ lock: true, why: 'fixture lock words' }); await frames(2);
  const sw0 = E.vision().switches;
  document.getElementById('visionBtn').click();
  document.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyV', key: 'v', bubbles: true }));
  await frames(2);
  const s5 = E.kit.vision(), vb = document.getElementById('visionBtn'), nf = document.getElementById('nofire');
  R.lockRefuses = s5.on === true && s5.held === true && E.vision().switches === sw0;
  /* (the refusal's words keep a pause of 0.9 s from the last words said (weaponBlockSay), and the fixture's plain page draws
     fast, so both presses above could fall inside the pause left by the held check's refusal and nothing new was said: it
     failed in three runs of four. Pressed again, a frame at a time, until the pause is over and the lock's words are said,
     as a player pressing twice sees them; 8 s at most) */
  R.lockWords = !!nf && await poll(() => { if (document.getElementById('nofire').textContent === 'fixture lock words') return true;
    document.getElementById('visionBtn').click(); return false; }, 8000);
  R.lockLit = vb.classList.contains('locked') && vb.classList.contains('on') && !vb.classList.contains('held');
  R.lockWaveRuns = await poll(() => E.vision().r > 3, 90000);
  E.kit.vision(false); await frames(2);
  R.lockLets = E.kit.vision().held === false && E.kit.vision().on === false && !vb.classList.contains('locked');
  R.lockHome = await poll(() => E.vision().r === 0 && E.vision().dir === 0, 90000);
  window.__visionSeam = R;
  return Object.values(R).every(v => v === true);
}).catch(() => false);
if (!K.visionSeam) console.log('visionSeam parts:', JSON.stringify(await p.evaluate(() => window.__visionSeam || null)));
await settle();
/* v31.0 (R22 of episode 5 chapter 3): THE EYE PRESSED AS A FINGER COMES DOWN. A tap made while another finger holds the stick
   makes no click, so a finger's (or a pen's) pointerdown on the eye presses it, and the click that follows is that same
   press, never a second; a mouse's pointerdown is left, its click presses as it always did. Read by the switch count */
K.visionDownOnce = await p.evaluate(async () => {
  const E = window.__enc, R = {}, vb = document.getElementById('visionBtn');
  const frames = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  const poll = async (fn, ms) => { const t0 = performance.now(); while (!fn()) { if (performance.now() - t0 > ms) return false; await frames(1); } return true; };
  if (E.vision().on) { vb.click(); await poll(() => E.vision().r === 0 && E.vision().dir === 0, 90000); }
  await new Promise(r => setTimeout(r, 950));
  const w0 = E.vision().switches;
  vb.dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'touch', pointerId: 21, isPrimary: false, bubbles: true, cancelable: true }));
  R.touchOpens = E.vision().on === true && E.vision().switches === w0 + 1;
  vb.click();                                                   // (the click a lone finger's tap sends after it)
  R.clickAfterIsSame = E.vision().on === true && E.vision().switches === w0 + 1;
  await new Promise(r => setTimeout(r, 950));
  vb.dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'mouse', pointerId: 1, isPrimary: true, bubbles: true, cancelable: true }));
  R.mouseDownLeft = E.vision().on === true && E.vision().switches === w0 + 1;
  vb.click();
  R.mouseClickPresses = E.vision().on === false && E.vision().switches === w0 + 2;
  R.home = await poll(() => E.vision().r === 0 && E.vision().dir === 0, 90000);
  window.__visionDown = R;
  return Object.values(R).every(v => v === true);
}).catch(() => false);
if (!K.visionDownOnce) console.log('visionDownOnce parts:', JSON.stringify(await p.evaluate(() => window.__visionDown || null)));
await settle();

/* v27.0: HIS HANDS UNDER THE VISION ARE THE HANDS DRAWN THIS FRAME. A film may hold the vision open while it hides his hands
   (episode 4 chapter 4's trance): the hands' target is cleared and nothing is drawn into it, and a multisample target that
   is cleared and never rendered to is never resolved, so its texture kept play's last hands and the picture showed them
   (seen first in the chapter's own photographs, 18 Nov). Proved on the picture itself: the hands' corner with the vision
   held open and his hands shown, then hidden (it must change), then hidden with the vision's gate switched off, the old
   way (it must look as the shown one did: so the check is seen to catch the fault in the same run) */
await lbl('vision-hands');
{
  /* (24 Dec 2026: ONLY THE WORLD IS IN THEM: a banner fading out or a button breathing over the corner runs on the browser's clock, not the page's, and moved the picture by 18 where the hands move it by 6) */
  await p.evaluate(() => { const el = document.createElement('style'); el.id = '__handsBare'; el.textContent = 'body *{visibility:hidden!important}#scene{visibility:visible!important}'; document.head.appendChild(el); });
  /* (24 Dec 2026: THE MEAN OF SIX PICTURES, NOT ONE. The scene is never still (the hands breathe, a spirit flickers, the film grain moves), and one picture against one read 1.5 to 18.6 with nothing changed (docs/OPEN-ITEMS.md C22, 10); what moves averages out, what is hidden stays hidden) */
  const one = async () => { const vp = p.viewportSize();
    const b = await p.screenshot({ clip: { x: Math.round(vp.width * 0.5), y: Math.round(vp.height * 0.55), width: Math.round(vp.width * 0.45), height: Math.round(vp.height * 0.4) } });
    return (await sharp(b).removeAlpha().raw().toBuffer({ resolveWithObject: true })).data; };
  /* (24 Dec 2026, later: AND THE WORLD STANDS STILL WHILE THEY ARE TAKEN. On a graphics card the mean of six still read 14 to 35 with nothing changed, on the live build, three tries running. The page's clock is held from the first shown picture to the last:
     what is left between two pictures of one thing is what a frame draws at random, and what the hands' going changes is the hands) */
  const corner = async () => { let m = null; for (let k = 0; k < 6; k++) { const d = await one(); if (!m) m = new Float32Array(d.length); for (let i = 0; i < d.length; i++) m[i] += d[i] / 6; await held(1); } return m; };
  const held = (n) => p.evaluate((n) => window.__clk.frames(n), n);
  const diff = (a, b) => { let t = 0; for (let i = 0; i < a.length; i++) t += Math.abs(a[i] - b[i]); return t / a.length; };
  const fr = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
  /* (26 Nov, build 116: on a box building two versions and deploying a third the first picture was taken before the vision
     had drawn the hold: two shown pictures differed by 19.38, the hands' change 23.98, and the check failed on a picture of
     the world without the vision; run alone it read 1.37 and 6.25. Each picture now also waits for the vision's own pass to
     have drawn twice since the change before it (its `drawn` count), whatever the frames cost) */
  const drawn = async (n) => { const d0 = await p.evaluate(() => window.__enc.vision().drawn);
    await p.waitForFunction(([d0, n]) => window.__enc.vision().drawn >= d0 + n, [d0, n], { timeout: 120000, polling: 50 }); };
  /* (8 Dec 2026, build 36: THREE TRIES. The check has now failed five times on its own noise, the last time with nothing
     running beside it (a noise of 2.40 where it usually reads 0.7 to 1.8: the limit its two answers are judged
     against rose over one of them; the dedicated probe, tools/probes/visionhands.mjs, read the build and the build
     before it the same). A REAL fault fails every try: with the hands not hidden under the gate, "shown against
     hidden" is the noise itself, every time. So the whole measure is taken up to three times and passes on the first
     try that passes; every try is printed) */
  for (let tryN = 0; tryN < 3 && !K.visionHandsHidden; tryN++) {
  await p.evaluate(() => window.__enc.kit.vision({ r: 60, moving: false })); await fr(4); await drawn(2);
  await p.evaluate(() => window.__clk.hold()); await held(2); await drawn(2);
  const shown = await corner(); await held(2); await drawn(2);
  /* (18 Nov: the picture is never still (the hands breathe, a spirit flickers), and two shown pictures with nothing changed
     between them differed by 1.5 to 1.7 (tools/probes/visionhands.mjs), more than a quarter of the hidden hands' 6: the
     check failed on its own noise. That noise is measured in the run, and the two answers are judged against it) */
  const shown2 = await corner();
  await p.evaluate(() => { window.__enc.handsRoot.visible = false; }); await held(4); await drawn(2);
  const hidden = await corner();
  const gated = await p.evaluate(() => window.__enc.visionGate(false)); await held(4); await drawn(2);
  const stale = await corner();
  /* (24 Nov, build 64: the old way's picture is taken three pictures after the shown one, the noise one picture after it,
     and in a quiet run (0.68) the noise's limit fell under the old way's own drift (1.61, where it had read 1.43 to 2.67
     in five runs that passed): the check failed on how far apart its pictures were. The drift is now also measured over the
     old way's own span, the hands shown again with the gate on after it (shownLate), and the old way is judged against the
     larger; never past half the hidden hands' change, so an old way that hid them too is still caught) */
  await p.evaluate(() => { const E = window.__enc; E.visionGate(true); E.handsRoot.visible = true; }); await held(4); await drawn(2);
  const shownLate = await corner(); await p.evaluate(() => window.__clk.go());
  await p.evaluate(() => { const E = window.__enc; E.kit.vision(null); E.kit.vision(false); }); await fr(4);
  /* (and on build 65 the drift over that span was 3.97, the hidden hands' change 6.29: the scene moves nearly as much in
     three pictures' time as the hands do, so the old way is judged instead against the picture taken just before it, the
     hands hidden the new way, one step apart: the old way must differ from it about as much as the shown hands do (it
     still shows them), never only by a step's noise (it hid them too)) */
  const dHidden = diff(shown, hidden), dStale = diff(shown, stale), dNoise = diff(shown, shown2), dLate = diff(shown, shownLate), dHS = diff(hidden, stale);
  K.visionHandsHidden = gated && dHidden > 3 && dHidden > 2.5 * dNoise && dHS > Math.max(2.5 * dNoise, 0.5 * dHidden);
  console.log('vision-hands: shown vs hidden', dHidden.toFixed(2), '| hidden vs the old way', dHS.toFixed(2), '| shown vs the old way', dStale.toFixed(2), '| shown vs shown (its noise)', dNoise.toFixed(2), '| over the old way\'s span', dLate.toFixed(2), '| try', tryN + 1, K.visionHandsHidden ? 'passed' : 'failed');
  }
  await p.evaluate(() => { const el = document.getElementById('__handsBare'); if (el) el.remove(); });
}
await settle();

/* v27.0: THE STAKES AND THE CALL (Chad, 18 Nov: episode 4 chapter 4's holy-water fight) — the fifty-fourth to fifty-sixth
   seams and the eye button's two asks, on a chapter the engine has never seen. HEALTH (54): absent, no bar; asked, its
   label the chapter's, its fill the share asked and a fall marked `hit`; over the place `at` names while it is in view,
   at the screen's edge (its arrow) when it is behind the lens; null takes it off. THE EDGE (56): a colour at the screen's
   edges at the share asked, and gone again. THE WATER'S COLOUR: held, and given back. THE EYE (visionUrge): 'open' asks
   while the sight is shut, 'close' only while it is open, false neither. THE SHOWCASE (55): golden, its three lines the
   chapter's, no Close to press, gone by itself after `auto`, the chapter told once; the plain splash after it is the
   sheet's own again */
await lbl('stakes');
K.stakesHealth = await p.evaluate(async () => {
  const E = window.__enc, el = document.getElementById('lifeBar');
  const frames = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  const off0 = !el.classList.contains('on') && E.stakes().life.on === false;
  E.camera.updateMatrixWorld();
  const V = E.camera.position.constructor, eye = new V().setFromMatrixPosition(E.camera.matrixWorld), fw = E.camera.getWorldDirection(new V());
  const ahead = [eye.x + fw.x * 3, eye.y + fw.y * 3, eye.z + fw.z * 3], behind = [eye.x - fw.x * 3, eye.y - fw.y * 3, eye.z - fw.z * 3];
  let at = ahead;
  E.kit.health({ label: 'Her', k: 1, at: () => at }); await frames(4);
  const on = el.classList.contains('on') && el.querySelector('.lbName').textContent === 'Her' && !el.classList.contains('edge');
  E.kit.health({ k: 0.5 }); await frames(4);
  const half = /^50(\.0)?%$/.test(el.querySelector('.lbFill').style.width) && el.classList.contains('hit') && E.stakes().life.k === 0.5;
  at = behind; await frames(4);
  const edge = el.classList.contains('edge') && el.classList.contains('on');
  E.kit.health(null); await frames(4);
  const off = !el.classList.contains('on') && E.stakes().life.on === false;
  console.log('stakesHealth', JSON.stringify({ off0, on, half, edge, off }));
  return off0 && on && half && edge && off;
}).catch(e => { console.log('stakesHealth threw', e.message); return false; });
K.stakesEdge = await p.evaluate(async () => {
  const E = window.__enc, el = document.getElementById('edgeGlow');
  const frames = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  const until = async (f, ms) => { const t0 = performance.now(); while (!f() && performance.now() - t0 < ms) await frames(1); return f(); };
  const off0 = el.classList.contains('hide') && E.stakes().edge.k === 0;
  E.kit.edge({ color: [255, 200, 90], k: 0.8, secs: 0.05 });
  const on = await until(() => !el.classList.contains('hide') && Math.abs(parseFloat(el.style.opacity) - 0.8) < 0.01, 20000)
    && /255,200,90/.test(el.style.background.replace(/\s/g, ''));
  E.kit.edge(null);
  const gone = await until(() => el.classList.contains('hide') && E.stakes().edge.k === 0, 20000);
  console.log('stakesEdge', JSON.stringify({ off0, on, gone }));
  return off0 && on && gone;
}).catch(e => { console.log('stakesEdge threw', e.message); return false; });
K.stakesSpray = await p.evaluate(() => {
  const E = window.__enc, s0 = E.stakes().spray;
  const a = E.kit.sprayColor(0xffc24a, { size: 1.6 }), s1 = E.stakes().spray;
  const b = E.kit.sprayColor(null), s2 = E.stakes().spray;
  return a === true && b === true && s0.col === null && s0.scale === 1 && s1.col === 0xffc24a && Math.abs(s1.scale - 1.6) < 1e-9 && s2.col === null && s2.scale === 1;
}).catch(() => false);
K.stakesUrge = await p.evaluate(async () => {
  const E = window.__enc, b = document.getElementById('visionBtn');
  const frames = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  const until = async (f, ms) => { const t0 = performance.now(); while (!f() && performance.now() - t0 < ms) await frames(1); return f(); };
  const shut0 = E.vision().on === false;
  /* (v30.0, build 43: the two words under the eye are a real piece of the button since build 41, `.vAsk`, written from the
     sheet as an ask begins and emptied as it ends; until then they were two attributes the stylesheet read, and this
     check asked for the attributes: red on builds 41 and 42, the harness's own, mine) */
  const word = () => { const a = b.querySelector('.vAsk'); return a ? (a.textContent || '').trim() : null; };
  E.kit.visionUrge('open'); await frames(3);
  const open = b.classList.contains('urge') && !b.classList.contains('urgeClose');
  const wOpen = word();
  E.kit.visionUrge('close'); await frames(3);
  const closeWhileShut = !b.classList.contains('urge') && !b.classList.contains('urgeClose');
  E.kit.vision(true); await until(() => E.vision().on, 20000); await frames(2);
  const closeWhileOpen = b.classList.contains('urgeClose') && !b.classList.contains('urge');
  const wClose = word();
  E.kit.visionUrge(false); await frames(3);
  const none = !b.classList.contains('urge') && !b.classList.contains('urgeClose') && E.stakes().urge === false;
  const wNone = word();
  E.kit.vision(false); await until(() => E.vision().r === 0 && E.vision().dir === 0, 90000);
  const words = !!wOpen && !!wClose && wOpen !== wClose && wNone === '';
  console.log('stakesUrge', JSON.stringify({ shut0, open, closeWhileShut, closeWhileOpen, none, words, wOpen, wClose, wNone }));
  return shut0 && open && closeWhileShut && closeWhileOpen && none && words;
}).catch(e => { console.log('stakesUrge threw', e.message); return false; });
/* v27.0 (19 Nov, R95/R96): THE STRAIN OF HIS SIGHT, the fifty-ninth seam: absent, no ring; asked, the ring on the eye
   button's edge filled by the share asked (its dash offset the circle's length times what is left), red only from the
   mark `warn`, beating only once full; null takes it off, and kitReset would too */
K.stakesStrain = await p.evaluate(async () => {
  const E = window.__enc, b = document.getElementById('visionBtn'), ring = b && b.querySelector('.strainRing'), fill = ring && ring.querySelector('.srFill');
  const frames = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  const C = 2 * Math.PI * 21.5, off = () => parseFloat(fill.style.strokeDashoffset);
  const shown = () => b.classList.contains('strain') && getComputedStyle(ring).display !== 'none';
  const off0 = !!ring && !!fill && !b.classList.contains('strain') && getComputedStyle(ring).display === 'none' && E.stakes().strain === null;
  E.kit.visionStrain(0.5, { warn: 0.85 }); await frames(3);
  const half = shown() && Math.abs(off() - C * 0.5) < 0.2 && !b.classList.contains('strainHot') && !b.classList.contains('strainFull') && E.stakes().strain === 0.5;
  E.kit.visionStrain(0.9); await frames(3);
  const hot = shown() && Math.abs(off() - C * 0.1) < 0.2 && b.classList.contains('strainHot') && !b.classList.contains('strainFull') && E.stakes().strainWarn === 0.85;
  E.kit.visionStrain(1.25); await frames(3);
  const full = shown() && off() < 0.01 && b.classList.contains('strainHot') && b.classList.contains('strainFull');
  E.kit.visionStrain(0); await frames(3);
  const empty = shown() && Math.abs(off() - C) < 0.2 && !b.classList.contains('strainHot');
  E.kit.visionStrain(null); await frames(3);
  const gone = !b.classList.contains('strain') && !b.classList.contains('strainHot') && getComputedStyle(ring).display === 'none' && E.stakes().strain === null;
  console.log('stakesStrain', JSON.stringify({ off0, half, hot, full, empty, gone }));
  return off0 && half && hot && full && empty && gone;
}).catch(e => { console.log('stakesStrain threw', e.message); return false; });
/* v28.0 (R63): THE PHONE BUZZED, the seventy-second seam: in play kit.buzz sends its pattern to navigator.vibrate and says
   so; not in play (the title, a menu) it sends nothing and says so */
K.buzzSeam = await p.evaluate(async () => {
  const E = window.__enc, got = [], keep = navigator.vibrate;
  try { Object.defineProperty(navigator, 'vibrate', { configurable: true, writable: true, value: (pt) => { got.push(JSON.stringify(pt)); return true; } });
    const inPlay = E.getState() === 'play', sent = E.kit.buzz([12, 30, 44]);
    const okPlay = inPlay && sent === true && got.length === 1 && got[0] === '[12,30,44]';
    console.log('buzzSeam', JSON.stringify({ inPlay, sent, got }));
    return okPlay;
  } finally { try { Object.defineProperty(navigator, 'vibrate', { configurable: true, writable: true, value: keep }); } catch {} }
}).catch(e => { console.log('buzzSeam threw', e.message); return false; });
K.stakesShowcase = await p.evaluate(async () => {
  const E = window.__enc, el = document.getElementById('unlock');
  const frames = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  const until = async (f, ms) => { const t0 = performance.now(); while (!f() && performance.now() - t0 < ms) await frames(1); return f(); };
  const label0 = el.querySelector('.unLabel').textContent, sub0 = 'Added to your bag';
  let told = 0;
  /* (25 Dec 2026, DESK B: the look is read as the showing opens and at every change of it after, never only after three frames, which on a machine without a graphics card may take longer than the showing) */
  const lookNow = () => E.getState() === 'unlock' && el.classList.contains('gold') && el.querySelector('.unLabel').textContent === 'L1'
    && document.getElementById('unName').textContent === 'N1' && el.querySelector('.unSub').textContent === 'S1'
    && getComputedStyle(document.getElementById('unClose')).visibility === 'hidden';
  let look = false; const ob = new MutationObserver(() => { look = look || lookNow(); }); ob.observe(el, { attributes: true, subtree: true, childList: true, characterData: true });
  /* (auto 6 s, not 1.2: on a box drawing a frame a second, the three frames waited for before the look is read outlast a
     1.2 s showing, and build 20's run read a splash already gone: the game was right, the wait was the fault) */
  /* (18 Nov: auto 20 s. With two software renderers on the box three frames took longer than 6 s, and the look was read
     after the showing had gone: the same fault as build 20's, one step further) */
  const t0 = performance.now(), shown = E.kit.unlock('amulet', { gold: true, auto: 20, label: 'L1', name: 'N1', sub: 'S1', sound: 'itemunlock', onClose: () => { told++; } });
  look = look || lookNow(); for (let k = 0; k < 3 && E.getState() === 'unlock'; k++) { await frames(1); look = look || lookNow(); } ob.disconnect();
  const gone = await until(() => E.getState() === 'play', 60000) && told === 1 && performance.now() - t0 > 600 && E.unlockState().id === null;
  await until(() => el.classList.contains('hide'), 5000);
  const plain = E.kit.unlock('amulet'); await frames(3);
  const back = !el.classList.contains('gold') && el.querySelector('.unLabel').textContent === label0 && el.querySelector('.unSub').textContent === sub0
    && getComputedStyle(document.getElementById('unClose')).visibility !== 'hidden';
  await new Promise(r => setTimeout(r, 900)); E.unlockClose('key');
  const closed = await until(() => E.getState() === 'play', 20000);
  return { shown, look, gone, told, plain, back, closed, label0 };
}).then(R => { const ok = !!(R.shown && R.look && R.gone && R.plain && R.back && R.closed); if (!ok) console.log('stakesShowcase parts:', JSON.stringify(R)); return ok; }, e => { console.log('stakesShowcase threw', e.message); return false; });
await settle();
/* v27.0 (seam 55, Chad 18 Nov: "no need for text at the top and bottom ... different from the 'item unlocked' effect. It
   should not totally obscure the whole screen"): `showcase` draws its own layer, not the splash: no word in it, nothing
   laid over the room (its layer is transparent where it has no light), the splash hidden; it flares before it goes, goes
   by itself, says so once, and hands play back */
K.stakesShowcaseOwn = await p.evaluate(async () => {
  const E = window.__enc, sc = document.getElementById('showcase'), un = document.getElementById('unlock');
  const frames = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  const until = async (f, ms) => { const t0 = performance.now(); while (!f() && performance.now() - t0 < ms) await frames(1); return f(); };
  let told = 0;
  /* (25 Dec 2026, DESK B: red once at GitHub, green everywhere else: the flare is 1.2 s long, its timer and the end's are the wall's, and what was asked is what the page looked like in the frames that machine drew. Every change of the layer's classes is kept now, with its millisecond) */
  const trace = [], T0 = performance.now(), ob = new MutationObserver(() => trace.push([Math.round(performance.now() - T0), sc.className, E.getState()])); ob.observe(sc, { attributes: true, attributeFilter: ['class'] });
  const had = (c, from = 0) => trace.slice(from).some(q => q[1].split(' ').includes(c));
  /* (auto 6 s, as the splash's check above: three frames on a slow box outlasted 1.6 s) */
  const shown = E.kit.unlock('amulet', { showcase: true, auto: 6, sound: 'itemunlock', onClose: () => { told++; } });
  await frames(3);
  const look = E.getState() === 'unlock' && !sc.classList.contains('hide') && un.classList.contains('hide') && sc.textContent.trim() === ''
    && getComputedStyle(sc).backgroundColor === 'rgba(0, 0, 0, 0)' && E.stakes().show === 'amulet' && !!document.getElementById('scCv')
    && !sc.classList.contains('sw') && getComputedStyle(sc.querySelector('.scShaft')).display !== 'none';
  const flared = await until(() => had('flare') || E.getState() === 'play', 20000) && had('flare');
  const gone = await until(() => E.getState() === 'play', 20000) && told === 1 && E.unlockState().id === null && E.stakes().show === null;
  const hidden = await until(() => sc.classList.contains('hide'), 5000);
  /* (R122) the same showcase asked to gather the Castlevania way (`gather: 'swirl'`): its own class on the layer (its shaft
     hidden, its birth held back: shell.html), and it flares, goes by itself and says so once, as the plain one does; the
     plain one above wore none of it */
  let told2 = 0; const at = trace.length;
  const swirl = E.kit.unlock('amulet', { showcase: true, gather: 'swirl', auto: 7, sound: 'itemunlock', onClose: () => { told2++; } }), opened = E.getState();
  await frames(3);
  const swLook = opened === 'unlock' && had('sw', at) && getComputedStyle(sc.querySelector('.scShaft')).display === 'none';
  const swFlared = await until(() => had('flare', at) || E.getState() === 'play', 30000) && had('flare', at);
  const swGone = await until(() => E.getState() === 'play', 30000) && told2 === 1 && E.unlockState().id === null;
  ob.disconnect(); return [{ shown, look, flared, gone, told: told === 1, hidden, swirl, swLook, swFlared, swGone }, trace];
}).then(([R, trace]) => { const ok = Object.values(R).every(v => v === true); if (!ok) console.log('stakesShowcaseOwn parts:', JSON.stringify(R), 'the layer, ms and state:', JSON.stringify(trace)); return ok; }, e => { console.log('stakesShowcaseOwn threw', e.message); return false; });      // (24 Dec 2026: what failed is said here, not in the page's own console, where nobody reads it)
await settle();
/* v27.0 (seam 57, Chad 18 Nov: "empowers with a golden glow that spreads throughout the scene, tracing every item and
   silhouette similar to how the spirit vision works"): kit.wave goes out from him on wall time with his sight SHUT, drawn
   by the vision's pass (its frame count rises while the sight is shut), and ends by itself; null stops one at once */
K.stakesWave = await p.evaluate(async () => {
  const E = window.__enc;
  const frames = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  const until = async (f, ms) => { const t0 = performance.now(); while (!f() && performance.now() - t0 < ms) await frames(1); return f(); };
  const v0 = E.vision(), w0 = E.stakes().wave;
  const off0 = !v0.on && v0.r === 0 && w0.on === false;
  /* (8 s, not 0.9: the wave runs on wall time, and on a box drawing a frame a second it had ended before its first read) */
  const ok = E.kit.wave({ color: 0xffc552, secs: 8, reach: 12 });
  await frames(3);
  const w1 = E.stakes().wave, d1 = E.vision().drawn;
  await frames(4);
  const w2 = E.stakes().wave, d2 = E.vision().drawn;
  const going = w1.on && w2.on && w2.R >= w1.R && w2.M > 0 && d2 > d1 && !E.vision().on;
  const ended = await until(() => E.stakes().wave.on === false, 20000) && E.stakes().wave.R === 0;
  const again = E.kit.wave({ secs: 5 }); await frames(2);
  const stopped = again && E.kit.wave(null) && E.stakes().wave.on === false;
  console.log('stakesWave', JSON.stringify({ off0, ok, w1, w2, d1, d2, going, ended, stopped }));
  return off0 && ok && going && ended && stopped;
}).catch(e => { console.log('stakesWave threw', e.message); return false; });
await settle();
/* v27.0 (seam 58, Chad 18 Nov, R50: "When looking at the old photo, i want the old photo to pop up in the middle of the
   screen in its full high resolution so that the player can actually see what it is, with a button to close it once the
   player is done seeing it."): A PICTURE, LOOKED AT. A picture the build does not carry is refused. The fixture's own
   spot, woken with a picture's key and pressed by a real E, opens kit.picture: a state of its own, nothing opening over it
   (not a second picture, not a splash), the world not drawn under it, and the very E that opened it refused by its guard;
   the picture drawn WHOLE at its own aspect from its own bytes (an episode-4 photograph, on the hosted build the suite
   drives), inside the window and centred, Close under it, its canvas at the screen's pixels and never past the file's own;
   past the guard a real click on Close shuts it, the chapter is told once, play and the world's drawing come back, the
   spot is retired, and the picture and its pixels are let go. Opened again from the kit, Esc shuts it */
await lbl('picture');
await p.evaluate(() => { window.__enc.stats.sanity = 100; });   // (v30.0: pinned again; on a loaded box the ghost's drain fainted the run in the press checks, twice: see the note at 'own')
const picFrom = await p.evaluate(() => { const e = window.__enc;
  return { x: e.yaw.position.x, y: e.yaw.position.y, z: e.yaw.position.z, ry: e.yaw.rotation.y, px: e.pitch.rotation.x, cov: e.worldCovered() }; });
K.pictureRefusesUnknown = await p.evaluate(() => { const E = window.__enc;
  return E.getState() === 'play' && E.kit.picture('no_such_picture') === false && E.kit.pictureOpen() === false && E.getState() === 'play'; });
await p.evaluate(() => { const h = window.__enc.stage.hotspots.find(x => x.id === 'photo'); h.armed = 'w4t_oldphoto'; });
await aimFrom9(6, -4);
await until(() => window.__enc.kitDebug().hotspot === 'photo', 20000).catch(() => {});
K.pictureOffered = (await spotNow()) === 'photo';
await p.keyboard.press('KeyE');
K.pictureOpens = await until(() => window.__enc.getState() === 'picture', 20000).then(() => true, () => false)
  && await p.evaluate(() => { const E = window.__enc, el = document.getElementById('picture'), s = E.pictureState();
    return s.key === 'w4t_oldphoto' && s.open && E.kit.pictureOpen() === true && !el.classList.contains('hide')
      && document.body.classList.contains('pictureopen') && E.worldCovered() === true
      && E.kit.picture('w4t_oldphoto') === false && E.kit.unlock('amulet') === false && E.getState() === 'picture'; });
/* (the E that opened it reached the window's own keys as well, and its guard refused it: still open) */
K.pictureGuards = await p.evaluate(() => window.__enc.pictureState().guarded >= 1 && window.__enc.getState() === 'picture');
const picLook = await until(() => { const s = window.__enc.pictureState(), bx = document.querySelector('#picture .picBox');
    return s.drawn > 0 && !document.getElementById('picture').classList.contains('wait') && bx.getAnimations().every(a => a.playState === 'finished'); }, 30000)
  .then(() => p.evaluate(() => {
    const s = window.__enc.pictureState(), cv = document.getElementById('picImg'), r = cv.getBoundingClientRect(), b = document.getElementById('picClose').getBoundingClientRect();
    const d = cv.getContext('2d').getImageData(cv.width >> 1, cv.height >> 1, 1, 1).data;
    return { s, r: { l: r.left, t: r.top, w: r.width, h: r.height }, b: { t: b.top, bt: b.bottom, l: b.left, rt: b.right }, a: d[3], vw: innerWidth, vh: innerHeight };
  }), () => null);
K.pictureWhole = !!picLook && !!picLook.s.nat && (() => { const { s, r, b, a, vw, vh } = picLook;
  return Math.abs(r.w / r.h - s.nat.w / s.nat.h) < 0.01                                                // whole, at its own aspect
    && r.l >= 0 && r.t >= 0 && r.l + r.w <= vw && r.t + r.h <= vh && Math.abs(r.l + r.w / 2 - vw / 2) < 2   // inside the window, centred
    && b.t >= r.t + r.h && b.bt <= vh && b.l >= 0 && b.rt <= vw                                       // Close under it, on the screen
    && s.canvas.w <= s.nat.w && s.canvas.h <= s.nat.h && r.w <= s.nat.w + 0.5 && s.canvas.w >= Math.round(r.w) - 1   // its own pixels at most; the screen's
    && a === 255; })();
if (!K.pictureWhole) console.log('picture', JSON.stringify(picLook));
await until(() => (window.__enc.pictureState().age || 0) > 700, 20000).catch(() => {});   // past the guard, certainly
await p.click('#picClose', { force: true }).catch(err => console.log('picClose click failed:', err.message.split('\n')[0]));
K.pictureClosesOnButton = await until(() => window.__enc.getState() === 'play' && window.__enc.pictureState().key === null, 20000).then(() => true, () => false)
  && await p.evaluate((cov) => { const E = window.__enc, h = E.stage.hotspots.find(x => x.id === 'photo');
    return h.seen === 1 && h.done === true && E.kit.pictureOpen() === false && !document.body.classList.contains('pictureopen') && E.worldCovered() === cov; }, picFrom.cov);
K.pictureLetsGo = await until(() => document.getElementById('picture').classList.contains('hide'), 20000).then(() => true, () => false)
  && await p.evaluate(() => { const s = window.__enc.pictureState(); return s.nat === null && s.canvas.w === 0 && s.canvas.h === 0; });
const picEsc = await p.evaluate(() => { window.__picTold = 0; return window.__enc.kit.picture('w4t_oldphoto', { onClose: () => { window.__picTold++; } }); });
await until(() => (window.__enc.pictureState().age || 0) > 700, 20000).catch(() => {});
await p.keyboard.press('Escape');
K.pictureEsc = picEsc && await until(() => window.__enc.getState() === 'play' && window.__picTold === 1, 20000).then(() => true, () => false);
/* (whatever happened above, the window is not left up over the checks that follow, and he stands where he stood) */
await p.evaluate((f) => { const e = window.__enc; if (e.kit.pictureOpen()) e.pictureClose('click');
  e.yaw.position.set(f.x, f.y, f.z); e.yaw.rotation.y = f.ry; e.pitch.rotation.x = f.px; }, picFrom);
await settle();

/* v22.0: THE COLD (the thirty-third, -fourth and -fifth seams) — kit.chill shows the edge layer with a blur and
   puts a filter on the canvas, and at 0 takes both away entirely; kit.pulse beats on the wall clock at the rate
   asked (a beat is counted as it lands), its erratic heart comes early and drops beats, and null hands the monitor
   back; kit.smear lays the last frame over this one (it draws and copies, with no GL error) and at 0 frees its
   texture. Before and after, nothing of any of them is left: no layer, no filter, no heart, no texture */
await lbl('cold');
await p.evaluate(() => { window.__enc.stats.sanity = 100; });   // (v30.0: pinned again; on a loaded box the ghost's drain fainted the run in the press checks, twice: see the note at 'own')
K.coldSeam = await p.evaluate(async () => {
  const E = window.__enc;
  const frames = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  const until = async (f, ms) => { const t0 = performance.now(); while (!f() && performance.now() - t0 < ms) await frames(1); return f(); };
  const c0 = E.cold();
  const clean0 = !c0.chill.shown && c0.chill.filter === '' && !c0.pulse && !c0.smear.tex;
  E.kit.chill(1, { secs: 0 });
  await frames(3);
  const c1 = E.cold();
  const chilled = c1.chill.shown && /blur\(/.test(c1.chill.backdrop) && /saturate/.test(c1.chill.filter);
  /* v25.0: THE FOG — the same cold in grey when a chapter names the tint, and the Yin shop's blue again the moment it
     is unset (an unnamed tint paints the very strings it always did; the browser reads a colour back with spaces) */
  const blue0 = /104,\s*158,\s*232/.test(c1.chill.tintBg) && c1.chill.tint === null;
  E.kit.chill(1, { secs: 0, tint: 'grey' });
  await frames(3);
  const cg = E.cold();
  const grey = /156,\s*158,\s*162/.test(cg.chill.tintBg) && !/104,\s*158,\s*232/.test(cg.chill.tintBg) && cg.chill.tint !== null;
  E.kit.chill(1, { secs: 0, tint: null });
  await frames(3);
  const blue1 = /104,\s*158,\s*232/.test(E.cold().chill.tintBg) && E.cold().chill.tint === null;
  const fog = blue0 && grey && blue1;
  E.kit.pulse({ bpm: 150, secs: 0.05 });
  const b0 = E.cold().beats.beats;
  const beats = await until(() => E.cold().beats.beats - b0 >= 3, 20000);      // 150 a minute: ~2.5 beats a second
  E.kit.pulse({ bpm: 120, erratic: 1 });
  const e0 = E.cold().beats;
  const wild = await until(() => { const e = E.cold().beats; return e.early > e0.early && e.dropped >= e0.dropped && e.beats - e0.beats >= 6; }, 30000);
  E.kit.smear(1, { secs: 0 });
  await until(() => E.cold().smear.copied > 3, 20000);
  const s1 = E.cold().smear;
  const smeared = s1.ok && s1.copied > 3 && s1.drawn > 2 && s1.tex;
  E.kit.chill(0, { secs: 0 }); E.kit.pulse(null); E.kit.smear(0, { secs: 0 });
  await frames(3);
  const c2 = E.cold();
  const clean = !c2.chill.shown && c2.chill.filter === '' && !c2.pulse && !c2.smear.tex;
  console.log('coldSeam', JSON.stringify({ clean0, chilled, fog, beats, wild, smeared, clean, smear: s1 }));
  return clean0 && chilled && fog && beats && wild && smeared && clean;
}).catch(e => { console.log('coldSeam threw', e.message); return false; });
await settle();

/* v29.0 · THE PRESSURE (the eighty-first seam: kit.press) — ABSENT, nothing built, copied or drawn, and the picture is the
   picture (two pictures taken apart are its own noise); WARMED (kit.press(0)), its program built and still nothing copied
   or drawn, the picture the same; ON, the frame copied and drawn back every frame with no GL error, the screen's edges
   darkened and changed while its middle is left as it is (read off the picture itself); eased back to 0 on wall time, its
   texture let go and nothing drawn again, the picture the same as before it was ever called. A film that has not asked
   paints none of it; a film that asks (`cine: true`) paints it, and gives it back. (kitReset's clear: at the end, with
   the others.) And the two briefing pictures the chapter names, 'bowl' and 'circle', open with their own pieces drawn */
await lbl('press');
await p.evaluate(() => { window.__enc.stats.sanity = 100; });   // (v30.0: pinned again; on a loaded box the ghost's drain fainted the run in the press checks, twice: see the note at 'own')
{
  const vp = p.viewportSize();
  const grab = async (x, y, w, h) => (await sharp(await p.screenshot({ clip: { x, y, width: w, height: h } })).removeAlpha().raw().toBuffer());
  const regions = () => [[0, 0, vp.width, 36], [0, vp.height - 36, vp.width, 36], [0, 0, 36, vp.height], [vp.width - 36, 0, 36, vp.height]];
  const edges = async () => Buffer.concat(await Promise.all(regions().map(r => grab(...r))));
  const mid = () => grab(Math.round(vp.width / 2 - 60), Math.round(vp.height / 2 - 25), 120, 50);
  const pics = async () => ({ e: await edges(), m: await mid() });
  const diff = (a, b) => { let t = 0; for (let i = 0; i < a.length; i++) t += Math.abs(a[i] - b[i]); return t / a.length; };
  const mean = (a) => { let t = 0; for (let i = 0; i < a.length; i++) t += a[i]; return t / a.length; };
  const fr = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
  const st = () => p.evaluate(() => window.__enc.press());
  const R = {};
  /* (the pictures are of the world alone: every layer over the canvas hidden while they are taken, since the HUD's own
     moving parts were as large a change in the middle as anything the pass does) */
  const bare = (on) => p.evaluate((on) => { let el = document.getElementById('__pressBare');
    if (on && !el) { el = document.createElement('style'); el.id = '__pressBare';
      el.textContent = 'body *{visibility:hidden!important}#scene{visibility:visible!important}'; document.head.appendChild(el); }
    if (!on && el) el.remove(); }, on);
  await bare(true);
  await fr(3);
  const s0 = await st();
  R.absent = s0.built === false && s0.calls === 0 && s0.drawn === 0 && s0.copied === 0 && s0.tex === false && s0.k === 0;
  const A = await pics(); await fr(3); const A2 = await pics();
  await p.evaluate(() => window.__enc.kit.press(0)); await fr(4);
  const s1 = await st();
  R.warmNothingDrawn = s1.built === true && s1.drawn === 0 && s1.copied === 0 && s1.tex === false && s1.k === 0;
  const W = await pics();
  await p.evaluate(() => window.__enc.kit.press(1, { secs: 0 }));
  await p.waitForFunction(() => window.__enc.press().drawn >= 3, null, { timeout: 120000, polling: 50 });
  await fr(2);
  const s2 = await st();
  R.drawsWhenOn = s2.ok === true && s2.err === 0 && s2.drawn >= 3 && s2.copied >= 3 && s2.tex === true && s2.k === 1 && s2.live === true;
  const B = await pics();
  R.readable = await p.evaluate(() => window.__enc.kit.pressState().k === 1 && window.__enc.kit.pressState().to === 1);
  /* v29.0 (R105): `tint`, `beat`, `flare`: the closing edge a colour where it was black (the edges' red well over their
     green and blue), each kept as named; and a call naming null and the defaults puts the edges back as they were (black,
     against the same press's picture before any tint) */
  const chan = (buf, c) => { let t = 0, n = 0; for (let i = c; i < buf.length; i += 3) { t += buf[i]; n++; } return t / n; };
  await p.evaluate(() => window.__enc.kit.press(1, { secs: 0, tint: [0.6, 0.03, 0.02], beat: 0.6, flare: 1 })); await fr(3);
  const Rd = await pics(), sT = await st();
  R.tintRed = chan(Rd.e, 0) > 1.5 * chan(Rd.e, 1) + 6 && chan(Rd.e, 0) > 1.5 * chan(Rd.e, 2) + 6
    && Array.isArray(sT.tint) && sT.tint[0] === 0.6 && sT.beatK === 0.6 && sT.flare === 1;
  await p.evaluate(() => window.__enc.kit.press(1, { secs: 0, tint: null, beat: 0.15, flare: 0 })); await fr(3);
  const Bk = await pics(), sU = await st();
  R.tintGone = sU.tint === null && sU.beatK === 0.15 && sU.flare === 0 && diff(Bk.e, B.e) <= Math.max(6, 4 * diff(A.e, A2.e))
    && !(chan(Bk.e, 0) > 1.3 * chan(Bk.e, 1) + 6);
  console.log('press: tinted edges r/g/b', [0, 1, 2].map(c => chan(Rd.e, c).toFixed(1)).join('/'), '| untinted again', [0, 1, 2].map(c => chan(Bk.e, c).toFixed(1)).join('/'));
  /* off at once, and the picture taken again straight away: the world moves on between pictures (its own noise grows with
     the time between two), so each claim is read between two pictures taken one step apart */
  await p.evaluate(() => window.__enc.kit.press(0, { secs: 0 }));
  await p.waitForFunction(() => window.__enc.press().tex === false, null, { timeout: 120000, polling: 50 });
  const d0 = (await st()).drawn; await fr(3);
  const s3 = await st();
  R.offNothingDrawn = s3.drawn === d0 && s3.tex === false && s3.k === 0;
  const C = await pics();
  /* eased on wall time: the first k read under 1 after the call is still over 0 (2 s to go, and no frame steps more than
     a quarter of a second); and once home, nothing drawn and its texture let go */
  await p.evaluate(() => window.__enc.kit.press(1, { secs: 0 }));
  await p.waitForFunction(() => window.__enc.press().drawn > 0 && window.__enc.press().k === 1, null, { timeout: 120000, polling: 50 }); await fr(2);
  await p.evaluate(() => window.__enc.kit.press(0, { secs: 2 }));
  await p.waitForFunction(() => window.__enc.press().k < 1, null, { timeout: 120000, polling: 20 });
  const kMid = (await st()).k;
  R.eases = kMid > 0 && kMid < 1;
  R.easesHome = await p.waitForFunction(() => { const s = window.__enc.press(); return s.k === 0 && s.tex === false && s.beat === 0; }, null, { timeout: 120000, polling: 50 }).then(() => true, () => false);
  const nE = diff(A.e, A2.e), nM = diff(A.m, A2.m);
  const lim = (n) => Math.max(1.5, 3 * n);
  R.absentSame = diff(A2.e, W.e) <= lim(nE);                                       // warmed at 0: the edges as they were (and nothing drawn: above)
  R.offSame = diff(W.e, C.e) <= lim(nE);                                           // and back at 0, the edges as they were
  const dE = diff(W.e, B.e), dM = diff(B.m, C.m), mA = mean(W.e), mB = mean(B.e);
  R.edgesPressed = dE > Math.max(6, 4 * nE) && (mA < 10 || mB < 0.5 * mA);         // the edges change, and go dark
  /* the middle is left as it is. The world in the middle moves (the fire's smoke and embers, the ghost walking), so the
     claim is read on PAIRS taken the same few frames apart: pressed then not, against not then not, three times each, by
     their medians (a ghost walking through one pair does not decide it) */
  /* (v30.0, build 43: AND THE TWO PAIRS ARE REALLY THE SAME TIME APART. Between "pressed" and "not" stand a call, a wait
     for the pass's texture to go and two frames; between "not" and "not" stood three frames only, so on this box the
     first pair was the longer one and carried more of the world's own motion: red by a hundredth on build 42's files
     (10.57 against a limit of 10.56), with nothing beside it. The second pair now waits as long on the wall as the
     first took, and the ghost is stood down for the three readings, so what moves in the middle is the fire's smoke
     and embers alone) */
  /* (24 Dec 2026, DESK B: AND NOW THE CLOCK STANDS STILL FOR ALL THREE. Red again on H-SPEED's cut, on a machine with eight browsers open: smoke and embers do not drift by the same amount in two equal waits. With the page's clock held nothing in the middle moves at all, so pressed and
     not pressed are one picture, or the pass has touched the middle: no pairs, no medians, no luck) */
  const ghost0 = await p.evaluate(() => { const E = window.__enc; if (!E.ghostOff) return null; E.ghostOff(true); return true; });
  const on2 = [], same2 = [], hf = (n) => p.evaluate((n) => window.__clk.frames(n), n);
  await hf(2); await p.evaluate(() => window.__clk.hold()); await hf(3);
  for (let i = 0; i < 3; i++) {
    await p.evaluate(() => window.__enc.kit.press(1, { secs: 0 }));
    await p.waitForFunction(() => window.__enc.press().tex === true, null, { timeout: 120000, polling: 20 }); await hf(3);
    const X = await mid();
    await p.evaluate(() => window.__enc.kit.press(0, { secs: 0 }));
    await p.waitForFunction(() => window.__enc.press().tex === false, null, { timeout: 120000, polling: 20 }); await hf(3);
    const Y = await mid(); await hf(3); const Z = await mid();
    on2.push(diff(X, Y)); same2.push(diff(Y, Z));
  }
  await p.evaluate(() => window.__clk.go());
  if (ghost0 !== null) await p.evaluate(() => window.__enc.ghostOff(false));
  R.middleKept = Math.max(...on2) <= 1.5 && Math.max(...same2) <= 1;
  console.log('press: the middle, pressed against not', on2.map(v => v.toFixed(2)).join(' '), '| not against not', same2.map(v => v.toFixed(2)).join(' '));
  console.log('press: edges pressed', dE.toFixed(2), '(mean', mA.toFixed(1), '->', mB.toFixed(1) + ') | middle on/off once', dM.toFixed(2),
              '| noise edges', nE.toFixed(2), 'middle', nM.toFixed(2), '| warmed', diff(A2.e, W.e).toFixed(2),
              '| off again', diff(W.e, C.e).toFixed(2), '| eased k', kMid);
  await bare(false);
  /* a film that has not asked: nothing painted while it plays; a film that asks: painted, and given back at its end */
  const filmRun = (key, before) => p.evaluate(async ([key, before]) => {
    const E = window.__enc;
    const frames = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
    if (before) E.kit.press(before, { secs: 0 });
    await frames(2);
    const o = { first: null, last: null, liveSeen: false, cineSeen: false };
    let done = false;
    const f = () => { if (E.getState() === 'cine') { const s = E.press(); if (o.first === null) o.first = s.drawn; o.last = s.drawn; o.cineSeen = true; if (s.live) o.liveSeen = true; }
                      if (!done) requestAnimationFrame(f); };
    requestAnimationFrame(f);
    o.started = E.kit.film(key, { onDone: () => { done = true; } }) === true;
    const t0 = performance.now();
    while (!done && performance.now() - t0 < 120000) await frames(1);
    await frames(3);
    o.after = E.press();
    return o;
  }, [key, before]);
  const fNo = await filmRun('phone', 0.8);
  R.filmNotAsked = fNo.started && fNo.cineSeen && fNo.liveSeen === false && fNo.last === fNo.first && fNo.after.live === true && fNo.after.drawn > fNo.last;
  await p.evaluate(() => window.__enc.kit.press(0, { secs: 0 }));
  await p.waitForFunction(() => window.__enc.press().tex === false, null, { timeout: 60000, polling: 50 });
  const fYes = await filmRun('press', 0);
  R.filmAsks = fYes.started && fYes.liveSeen === true && fYes.last > fYes.first && fYes.after.k === 0 && fYes.after.cine === false && fYes.after.tex === false;
  await p.evaluate(() => window.__enc.kit.fade(0, 0.2));
  await until(() => window.__enc.kit.getFade() < 0.02, 30000).catch(() => {});
  if (!Object.values(R).every(v => v === true)) console.log('pressSeam parts:', JSON.stringify({ R, s0, s1, s2, s3, fNo, fYes }));
  K.pressSeam = Object.values(R).every(v => v === true);
  /* the two pictures: the briefing opens with its class, and that picture's own pieces shown (and another's not) */
  const demo = async (name, own, other) => {
    await p.evaluate((n) => { const E = window.__enc; E.kit.event(E.stage.eventDemos[n]); }, name);
    const ok = await until(() => { const d = window.__enc.kitDebug(); return !!(d.event && d.event.briefing); }, 30000)
      .then(() => p.evaluate(([name, own, other]) => {
        const dm = document.getElementById('evDemo'), vis = (s) => { const el = dm.querySelector(s); return !!el && getComputedStyle(el).display !== 'none'; };
        const anim = (s) => { const el = dm.querySelector(s); return !!el && getComputedStyle(el).animationName !== 'none'; };
        return dm.className === name && getComputedStyle(dm).display !== 'none' && own.every(vis) && anim(own[own.length - 1]) && !vis(other);
      }, [name, own, other]), () => false);
    await p.evaluate(() => window.__enc.kit.abortEvent());
    await settle();
    return ok;
  };
  K.bowlDemo = await demo('bowl', ['.dbo', '.dbor', '.dbol', '.dbof'], '.dqr');
  K.blowDemo = await demo('blow', ['.dyc', '.dyd', '.dyl', '.dym', '.dyv', '.dyb', '.dyf'], '.dus');   // v31.0: BACK AWAY's own picture (episode 5 chapter 3)
  K.walkonDemo = await demo('walkon', ['.dzt', '.dzk', '.dzg', '.dzm', '.dzb', '.dzl', '.dzf'], '.dyc');   // v32.0: KEEP THEM WALKING's own picture (episode 5 chapter 4)
  K.circleDemo = await demo('circle', ['.dcib', '.dcit', '.dcis', '.dcif'], '.dtc');
  K.seesawDemo = await demo('seesaw', ['.dssp', '.dssk', '.dssf'], '.dbo');   // v29.0: the seesaw's own picture
  K.tugDemo = await demo('tug', ['.dus', '.dud', '.dur', '.duk', '.duf', '.dug'], '.dssp');   // v30.0: the tug of war's own picture
  K.rhythmDemo = await demo('rhythm', ['.drl', '.drp', '.drb', '.drf'], '.dus');                 // v30.0 (S84): the rhythm game's own picture
  /* v33.0: episode 5 chapter 5's night, its five pictures (the choice, the catch, DON'T MOVE, HOLD YOUR BREATH, the night's card) */
  K.pickDemo = await demo('pick', ['.d5pl', '.d5pr', '.d5pg', '.d5pf'], '.drl');
  K.quickDemo = await demo('quick', ['.d5qm', '.d5qg', '.d5qf'], '.d5pl');
  K.stillDemo = await demo('still', ['.d5sr', '.d5sl', '.d5sf'], '.d5qm');
  K.breathholdDemo = await demo('breathhold', ['.d5bb', '.d5bm', '.d5bf'], '.d5sr');
  K.nightDemo = await demo('night', ['.d5nl', '.d5nm', '.d5nq', '.d5nf'], '.d5bb');
  /* v33.0 (R29): ANSWER IT's own picture (the ninety-third seam) */
  K.echoDemo = await demo('echo', ['.d5el', '.d5e1', '.d5e2', '.d5e3', '.d5eh', '.d5ef'], '.d5nl');
  await p.evaluate(() => { const E = window.__enc; E.kit.event(E.stage.eventDemos.rhythm); });
  K.rhythmBriefLow = await until(() => { const d = window.__enc.kitDebug(); return !!(d.event && d.event.briefing); }, 30000)
    .then(() => p.evaluate(() => { const h = document.getElementById('event'); return h.classList.contains('brief') && h.classList.contains('low'); }), () => false);
  await p.evaluate(() => window.__enc.kit.abortEvent());
  await settle();
  /* (and its briefing stands LOW, so the forehead it is about stays in view above it) */
  await p.evaluate(() => { const E = window.__enc; E.kit.event(E.stage.eventDemos.tug); });
  K.tugBriefLow = await until(() => { const d = window.__enc.kitDebug(); return !!(d.event && d.event.briefing); }, 30000)
    .then(() => p.evaluate(() => { const h = document.getElementById('event'); return h.classList.contains('brief') && h.classList.contains('low'); }), () => false);
  await p.evaluate(() => window.__enc.kit.abortEvent());
  await settle();
}
/* v31.0 (seam 85): THE SHOVE (episode 5 chapter 3's force pushing him back). Never asked, nothing moves; asked, he goes back
   the way it says by the metres it says, his look tipped and given back to the exact radian; into a wall it stops at the
   wall; under the menu its clock stands still and it goes on when play does; kitReset and a film end it. Run in play */
{
  const sv = () => p.evaluate(() => window.__enc.shove());
  const R = {};
  R.inPlay = await p.evaluate(() => window.__enc.getState() === 'play');
  R.absent = await p.evaluate(() => { const q = window.__enc.shove(); return q.on === false && q.n === 0; });
  const open = await p.evaluate(async () => {
    const E = window.__enc, k = E.kit, wait = (ms) => new Promise(r => setTimeout(r, ms));
    const frames = (n) => new Promise(r => { let i = 0; const t = performance.now(), f = () => (++i >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
    /* (24 Dec 2026: on a clock that goes 33 ms a drawn frame, and looked at on every one. It was looked at once, a third of a second in: a machine a little slower found it over, the look already given back, and the live build failed two runs of three) */
    const C = window.__clk; E.yaw.position.set(0, 1.62, 2); E.yaw.rotation.y = 0; E.pitch.rotation.x = 0; C.step(33); await C.frames(2);
    const asked = k.shove({ x: 0, z: 1 }, { m: 1.5, secs: 0.4 });
    let tilt = 0; const way = []; for (let i = 0; i < 40; i++) { await C.frames(1); tilt = Math.max(tilt, E.pitch.rotation.x); if (i < 14) way.push(+E.yaw.position.z.toFixed(2)); } await C.go();
    return { asked, tilt, way, z: E.yaw.position.z, x: E.yaw.position.x, pitch: E.pitch.rotation.x };
  });
  R.asked = open.asked === true;
  R.moved = Math.abs(open.z - 3.5) < 0.08 && Math.abs(open.x) < 0.02;
  R.tilted = open.tilt > 0.03;                                   // (a tip of the look anyone can see: it goes to 0.07)
  R.goes = open.way.every((z, i) => i === 0 || z >= open.way[i - 1]) && open.way[2] > 2.2 && open.way[2] < 3.45;   // (and it is a way he goes, not a jump: still going at its third frame)
  R.lookGivenBack = Math.abs(open.pitch) < 1e-9;
  R.over = (await sv()).on === false;
  const wall = await p.evaluate(async () => {
    const E = window.__enc, wait = (ms) => new Promise(r => setTimeout(r, ms));
    const frames = (n) => new Promise(r => { let i = 0; const t = performance.now(), f = () => (++i >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
    E.yaw.position.set(2, 1.62, 10.2); await frames(2);
    E.kit.shove({ x: 2, z: 9.2 }, { m: 3, secs: 0.3 }); await wait(800); await frames(3);
    return { z: E.yaw.position.z, blocked: E.collideAt(2, 11.4) };
  });
  R.wall = wall.blocked === true && wall.z > 10.3 && wall.z < 11.4;
  await p.evaluate(async () => { const E = window.__enc; E.yaw.position.set(-2, 1.62, 0); E.yaw.rotation.y = 0; E.pitch.rotation.x = 0;
    E.kit.shove({ x: -2, z: -1 }, { m: 2, secs: 1.2 }); });
  await p.keyboard.press('KeyM');
  await p.waitForFunction(() => window.__enc.getState() === 'menu', null, { timeout: 20000, polling: 30 }).catch(() => {});
  const m0 = await p.evaluate(() => ({ z: window.__enc.yaw.position.z, t: window.__enc.shove().t }));
  await p.waitForTimeout(700);
  const m1 = await p.evaluate(() => ({ z: window.__enc.yaw.position.z, t: window.__enc.shove().t, on: window.__enc.shove().on }));
  R.stillUnderMenu = m1.on === true && Math.abs(m1.z - m0.z) < 1e-9 && Math.abs(m1.t - m0.t) < 1e-9;
  await p.keyboard.press('KeyM');
  await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 20000, polling: 30 }).catch(() => {});
  await p.waitForFunction(() => window.__enc.shove().on === false, null, { timeout: 20000, polling: 30 }).catch(() => {});
  const m2 = await p.evaluate(() => ({ z: window.__enc.yaw.position.z, pitch: window.__enc.pitch.rotation.x }));
  R.goesOnAfter = Math.abs(m2.z - 2) < 0.1 && Math.abs(m2.pitch) < 1e-9;
  /* (kitReset's end of a shove is checked further down, beside the other resets in play (shoveResetClears): here, a
     kitReset cleared the conduct banked at the switch and the objective, which timerFires, conductWaits and conductOnCard
     read after it: all three failed from the day this block went in, put down to a slow box until build 15's look) */
  R.refusedOutOfPlay = await p.evaluate(() => { const E = window.__enc; return E.getState() === 'play' ? true : E.kit.shove({ x: 0, z: 0 }) === false; });
  if (!Object.values(R).every(v => v === true)) console.log('shoveSeam parts:', JSON.stringify({ R, open, wall, m0, m1, m2 }));
  K.shoveSeam = Object.values(R).every(v => v === true);
}

await settle();

/* v21.0: A THING IN HIS HAND (the twenty-seventh seam) — kit.hold puts an
   object on the right arm (so it is drawn in the hands' pass), at the clasp's
   middle when asked, lets go on hold(null), and a new hold replaces the old */
K.holdSeam = await p.evaluate(async () => {
  const E = window.__enc;
  const arm = E.armR, Obj = arm.constructor;
  const a = new Obj(), b = new Obj();
  E.kit.hold(a, { clasp: true, lift: 0.02 });
  const clasp = a.parent === arm && E.kit.holding() === a && [a.position.x, a.position.y, a.position.z].every(Number.isFinite)
    && Math.hypot(a.position.x, a.position.y, a.position.z) < 0.4;
  E.kit.hold(b, { pos: [0, 0, -0.1] });
  const swap = a.parent === null && b.parent === arm && E.kit.holding() === b && b.position.z === -0.1;
  E.kit.hold(null);
  const off = b.parent === null && E.kit.holding() === null;
  /* held at the clasp with the hands IN the clasp, the thing sits on the plane
     where the palms meet — the middle between the two hands, in the arm's own
     frame x ≈ the clasp's centre line (v21.0 review) */
  E.kit.pray(true, { secs: 0 });
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));   // the frame lays the clasp
  const c = new Obj(); E.kit.hold(c, { clasp: true });
  c.updateWorldMatrix(true, false);
  const w = c.position.clone(); c.getWorldPosition(w);                  // the hands' pass is drawn from its origin, looking down -z
  const mid = c.parent === arm && E.prayDebug().k === 1 && Math.abs(w.x) < 0.02 && w.z < 0;
  E.kit.hold(null); E.kit.pray(false, { secs: 0 });
  /* v23.0: `bare` — a thing carried with the hand out of sight: the hand's model hidden on the frame while it is held,
     shown again the moment it is let go (the hand's root is the right hand model's parent) */
  const frame2 = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  const hm = E.rightHand && E.rightHand() ? E.rightHand().parent : null;
  const d = new Obj(); E.kit.hold(d, { bare: true }); await frame2();
  const bareHid = !!hm && hm.visible === false && d.parent === arm;
  E.kit.hold(null); await frame2();
  const bareBack = !!hm && hm.visible === true && d.parent === null;
  return clasp && swap && off && mid && c.parent === null && bareHid && bareBack;
}).catch(() => false);
await settle();

/* v18.0: THE HANDS TAKEN (the twenty-fourth seam) — kit.hands lifts both
   hands out of the clasp into the gesture by k, sways the lens with them, and
   gives every bit of it back at zero: the arm where the engine leaves it, the
   roll level, the left arm hidden */
K.handsSeam = await p.evaluate(async () => {
  const E = window.__enc;
  const frames = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  await frames(2);
  const rest = E.prayDebug();
  E.kit.hands(1, { secs: 0.05 });
  const t0 = performance.now();
  while (E.kit.getHands() < 1 && performance.now() - t0 < 30000) await frames(1);
  await frames(3);
  const up = E.prayDebug();
  const moved = Math.hypot(up.ax - rest.ax, up.ay - rest.ay) > 0.02 && up.left;   // the gesture lifts the arm; x alone can come back near rest
  let rolled = 0;
  for (let i = 0; i < 6; i++) { await frames(1); rolled = Math.max(rolled, Math.abs(E.camRoll())); }
  E.kit.hands(0, { secs: 0.05 });
  const t1 = performance.now();
  while (E.kit.getHands() > 0 && performance.now() - t1 < 30000) await frames(1);
  await frames(3);
  const down = E.prayDebug();
  return moved && rolled > 0.001 && E.camRoll() === 0 && !down.left && down.ax === rest.ax && down.ay === rest.ay;
}).catch(() => false);
await settle();

// presence: an unseen thing drains the bar, and the banner uses the chapter's words for it
K.presenceDrains = await p.evaluate(() => { window.__enc.kit.presence(1); return window.__enc.stats.sanity; })
  .then(s0 => p.waitForFunction(x => window.__enc.stats.sanity < x - 0.3, s0, { timeout: 60000 }))
  .then(() => p.evaluate(() => {
    const banner = document.getElementById('haunt');
    const words = document.querySelector('#haunt [data-t="hud.ghostAlarm"]').textContent;
    // the fixture keeps HER, and when she is draining too her words win the
    // banner — the rule is "hers first, the chapter's unseen thing otherwise"
    const hers = window.__enc.ghostDrainRate() > 0;
    window.__enc.kit.presence(0);
    return !banner.classList.contains('hide') && words === (hers ? 'Ghost spotted!' : 'Something is in the room.');
  })).catch(() => false);
await settle();
// with the chapter's presence at zero the banner goes — unless HER drain is what is showing it
K.presenceStops = await p.evaluate(() => window.__enc.kitDebug().presence === 0
  && (document.getElementById('haunt').classList.contains('hide') || window.__enc.ghostDrainRate() > 0));

// events: one system, eight kinds, each resolved by state
async function runEvent(opts, drive) {
  await p.evaluate(o => {
    window.__evR = null;
    // a callback cannot cross into the page, so a check names a counter instead
    if (o.slipTag) { const t = o.slipTag; o.onSlip = () => { window[t] = (window[t] || 0) + 1; window.__sanAtSlip = window.__enc.stats.sanity; }; }
    // v23.0: a craft's steps and its foam, the same way
    if (o.stepTag) { const t = o.stepTag; o.onStep = i => { (window[t] = window[t] || []).push(i); }; }
    if (o.foamTag) { const t = o.foamTag; o.onFoam = () => { window[t] = (window[t] || 0) + 1; }; }
    // v26.0: a breath's reports, its level and its states (each state's first moment on the event's own clock), the same way
    if (o.breathTag) { const t = o.breathTag, G = window[t] = { reps: [], enough: [], idle: [], levels: 0, max: 0, states: [] }, lead = o.breathLead;
      o.onBreath = (r) => { G.reps.push(r); return lead; };
      o.onEnough = (i) => { G.enough.push(i); };
      o.onIdle = (i) => { G.idle.push(i); };
      o.onLevel = (k, held, i, st, gk) => { G.levels++; G.max = Math.max(G.max, k); if (gk != null) G.gk = Math.max(G.gk || 0, gk); const L = G.states[G.states.length - 1];
        if (!L || L[0] !== st || L[1] !== i) G.states.push([st, i, window.__enc.kitDebug().event.t]); }; }
    // v30.0: the tug of war's reports, its warnings, its let-goes, its idle and every frame's level, the same way
    if (o.tugTag) { const t = o.tugTag, G = window[t] = { yanks: [], goods: [], warns: [], idle: 0, levels: 0, max: 0, minS: 1, states: [], yankMin: 9, info: null };
      o.onYank = (r) => { G.yanks.push(r); }; o.onGood = (r) => { G.goods.push(r); }; o.onWarn = (i) => { G.warns.push(i); }; o.onIdle = () => { G.idle++; };
      o.onLevel = (m, st0, held, st, info) => { G.levels++; G.max = Math.max(G.max, m); G.minS = Math.min(G.minS, st0); G.info = info;
        if (st === 'yank') G.yankMin = Math.min(G.yankMin, m); if (G.states[G.states.length - 1] !== st) G.states.push(st); }; }
    // v30.0 (S84): the rhythm game's bars caught, lost and let go, its idle and every frame's level, the same way
    if (o.rhythmTag) { const t = o.rhythmTag, G = window[t] = { hits: [], misses: [], rels: [], idle: 0, levels: 0, max: 0, states: [] };
      o.onHit = (r) => { G.hits.push(r); }; o.onMiss = (r) => { G.misses.push(r); }; o.onRelease = (r) => { G.rels.push(r); }; o.onIdle = () => { G.idle++; };
      o.onLevel = (m, st0, held, st, info) => { G.levels++; G.max = Math.max(G.max, m); if (G.states[G.states.length - 1] !== st) G.states.push(st); }; }
    // v33.0 (R29): ANSWER IT's knocks, its cue, its taps and its misses, the same way; `echoExact` taps every dot at its own
    // moment (with `echoOff` seconds added to each), from inside the page, once the answer's light has set off on the event's clock
    if (o.echoTag) { const t = o.echoTag, G = window[t] = { calls: [], cues: 0, taps: [], misses: [] };
      o.onCall = (i, n) => { G.calls.push([i, n]); }; o.onCue = () => { G.cues++; }; o.onTap = (j, g) => { G.taps.push([j, g]); }; o.onMiss = (j) => { G.misses.push(j); }; }
    // v33.0 (R33, C1): ANSWER IT bare, the same way: every frame's phase, the light's place and the dots' places, and whether
    // the line was off the screen and the word on it while the round ran
    if (o.echoBareTag) { const t = o.echoBareTag, G = window[t] = { phases: [], hs: [], shares: null, frames: 0, barOff: true, wordOn: false, hDown: false };
      o.onFrame = (ph, h, shares) => { G.frames++; if (G.phases[G.phases.length - 1] !== ph) G.phases.push(ph);
        if (ph === 'answer' && G.hs.length && h < G.hs[G.hs.length - 1] - 1e-6) G.hDown = true; if (ph === 'answer') G.hs.push(h);
        G.shares = shares.slice(); const el = document.getElementById('evEcho'), bar = el && el.querySelector('.ebar'), w = el && el.querySelector('.ew');
        if (!el || !el.classList.contains('bare') || !bar || getComputedStyle(bar).display !== 'none') G.barOff = false;
        if (w && getComputedStyle(w).display !== 'none' && w.textContent) G.wordOn = true; }; }
    if (o.echoExact) { const off = o.echoOff || [], strays = o.echoStrays || 0; let done = false;
      const f = () => { if (window.__evR !== null || done) return; const d = window.__enc.kitDebug().event;
        if (!o.bare && document.getElementById('evEcho').classList.contains('bare')) window.__ecPlainBare = true;
        if (d && d.started && !d.briefing && d.ecAns0 != null && d.t >= d.ecAns0) { done = true;
          d.ecB.forEach((b, j) => window.__enc.echoTapAt(d.ecAns0 + d.ecPre + b + (off[j] || 0)));
          for (let k = 0; k < strays; k++) window.__enc.echoTapAt(d.ecAns0 + d.ecPre + d.ecB[d.ecB.length - 1] + 0.6 + 0.05 * k); return; }
        requestAnimationFrame(f); };
      requestAnimationFrame(f); }
    // v30.0 (R33): the rhythm game's bars told as each comes into view (its opt-in onSpawn), the same way
    if (o.spawnTag) { const t = o.spawnTag; window[t] = []; o.onSpawn = (r) => { window[t].push(r); }; }
    // v21.2: a steady focus target's ready() reads a flag the check flips
    if (o.readyTag) { const t = o.readyTag; o.targets = o.targets.map(q => Object.assign({}, q, { ready: () => !!window[t] })); }
    // a rapid-tap event is tapped from inside the page, on its own timer
    const tap = o.tapEvery ? setInterval(() => { window.__enc.evPress(); window.__enc.evRelease(); }, o.tapEvery) : 0;
    /* v19.4: or on the EVENT's own clock — one tap every `tapEveryT` event
       seconds. The event clock steps at most 0.25 s a drawn frame, so on this
       one-frame-a-second box real-time taps outrun a bar that drains on it; a
       rate test must tap on the clock the bar drains on */
    let tapT = 0;
    if (o.tapEveryT) { let next = o.tapEveryT; const f = () => { if (window.__evR !== null) return; const d = window.__enc.kitDebug().event;
      if (d && d.started && !d.briefing && d.t >= next) { window.__enc.evPress(); window.__enc.evRelease(); next += o.tapEveryT; }
      tapT = requestAnimationFrame(f); }; tapT = requestAnimationFrame(f); }
    /* v23.0 CP10: or one press at each of `pressAtT`'s event times, on the event's own clock, from inside the page — a
       graded beat pressed through a round trip from the harness lands late on a loaded box and scores as a miss (the
       heartbeat check below failed two pair runs in three that way) */
    let pressT = 0;
    if (o.pressAtT) {                 // (on the frame NEAREST the beat — the grade is |t − beat|, early or late alike — since a
      const ts = o.pressAtT.slice();  //  loaded box steps this clock up to 0.25 s a frame, and the first frame past it can be that late)
      let prev = null, step = 0;
      const f = () => { if (window.__evR !== null) return; const d = window.__enc.kitDebug().event;
        if (d && d.started && !d.briefing && ts.length) {
          if (prev !== null && d.t > prev) step = d.t - prev;
          prev = d.t;
          if (d.t + step / 2 >= ts[0]) { ts.shift(); window.__enc.evPress(); window.__enc.evRelease(); }
        }
        pressT = requestAnimationFrame(f); };
      pressT = requestAnimationFrame(f);
    }
    window.__enc.kit.event(o).then(r => { if (tap) clearInterval(tap); if (tapT) cancelAnimationFrame(tapT); if (pressT) cancelAnimationFrame(pressT); window.__evR = r; });
  }, opts);
  // started — or already over, for a kind that can resolve on its first frame
  await p.waitForFunction(() => { const d = window.__enc.kitDebug(); return window.__evR !== null || !!(d.event && d.event.started); }, null, { timeout: 30000 });
  if (drive && await p.evaluate(() => window.__evR === null)) await drive();
  await p.waitForFunction(() => window.__evR !== null, null, { timeout: 90000 });
  return p.evaluate(() => window.__evR);
}
const press = () => p.evaluate(() => window.__enc.evPress());
const release = () => p.evaluate(() => window.__enc.evRelease());
const tapOnce = async () => { await press(); await release(); };
const untilT = t => p.waitForFunction(x => { const d = window.__enc.kitDebug(); return !!d.event && d.event.t >= x; }, t, { timeout: 60000 });
const untilIdx = i => p.waitForFunction(x => { const d = window.__enc.kitDebug(); return !d.event || d.event.idx >= x; }, i, { timeout: 60000 });
let r;
/* (v27.0: sanity PINNED. The fixture's own ghost drains it on wall time all through these checks, about 0.8 a second on
   this box (the trace of run 7: 92 at 46 s down to 0 at 204 s, through every block); since the checks of seams 50 to 52
   wait for what they prove, the run is longer, and it fainted before the amulet. Nothing here tests sanity) */
await p.evaluate(() => { window.__enc.stats.sanity = 100; });
await lbl('events');
r = await runEvent({ kind: 'tap', secs: 3 }, tapOnce);                      K.evTap = r.ok === true && r.kind === 'tap';
r = await runEvent({ kind: 'tap', secs: 0.15 });                           K.evTapTimesOut = r.ok === false;
/* (an early press is read with its window two seconds off: this box steps an event's clock up to 0.25 s a drawn frame, so a
   window opening at 0.15 s had often opened before the harness's tap arrived: build 10's run read evTimedEarly false) */
r = await runEvent({ kind: 'timed', open: 2, close: 3 }, tapOnce);          K.evTimedEarly = r.ok === false && r.early === true;
r = await runEvent({ kind: 'timed', open: 0.15, close: 0.9 }, async () => { await untilT(0.16); await tapOnce(); });
K.evTimed = r.ok === true;
/* (the mash lasts three seconds of its own clock, its bar draining slowly: at 0.3 s it was over on this box before a third
   tap from the harness could land, build 10's run read evMash false; what it proves is unchanged: every tap counted, ok) */
r = await runEvent({ kind: 'mash', secs: 3, start: 0.5, decay: 0.1, gain: 0.2 }, async () => { for (let i = 0; i < 4; i++) { await tapOnce(); await p.waitForTimeout(150); } });
K.evMash = r.ok === true && r.hits >= 3;
r = await runEvent({ kind: 'mash', secs: 2, start: 0.2, decay: 6, gain: 0.1 });   K.evMashFails = r.ok === false;
r = await runEvent({ kind: 'hold', secs: 0.25, grace: 2 }, press);         K.evHold = r.ok === true; await release();
r = await runEvent({ kind: 'hold', secs: 2, grace: 2 }, async () => { await press(); await settle(); await release(); });
K.evHoldReleased = r.ok === false;
r = await runEvent({ kind: 'stabilise', secs: 0.25, grace: 2 }, press);    K.evStabilise = r.ok === true && r.score >= 0.9; await release();
// beats at 0.5 and 1.0 with ±0.2 windows: wide enough for a clock that steps 0.05 a frame
/* v9.3: the heartbeat is GRADED now, so a press is scored on how close to
   the beat it lands rather than merely inside a window. Beats at 0.5 and
   1.0; pressing as near them as the event's clock allows must come out ahead
   (v23.0 CP10: pressed from inside the page on that clock — `pressAtT` —
   because through a round trip from here the presses landed late on a loaded
   box and scored as misses) */
r = await runEvent({ kind: 'heartbeat', n: 2, bpm: 120, win: 0.34, zone: 1, lead: 0.5, pressAtT: [0.5, 1.0] });
const beatAnswered = r.sum, beatRun = r;
K.evHeartbeat = r.band.length === 2;
/* v18.0: RESIST (the twenty-fifth seam), a RAPID-TAP fight since 3 Oct.
   Never tapped, the danger runs past `grace` and it is LOST on that frame:
   the chapter is told (onSlip), ok is false and the loss is PAID (lo). Tapped
   faster than it asks the whole way, it is WON and pays. The rates here are
   slow on purpose — this box draws about one frame a second, and the taps
   are real-time stamps fired from the page between frames. */
r = await runEvent({ kind: 'resist', secs: 3, rate0: 2, rate1: 2, window: 1, grace: 0.6, lead: 0.2,
                     award: { stat: 'awareness', lo: -3, hi: 2 }, slipTag: '__slips' }, null);
K.evResistSlips = r.kind === 'resist' && !r.ok && r.delta === -3 && await p.evaluate(() => window.__slips >= 1);
r = await runEvent({ kind: 'resist', secs: 2.5, rate0: 0.8, rate1: 0.8, window: 3, grace: 3, lead: 0.2,
                     award: { stat: 'awareness', lo: -3, hi: 2 }, slipTag: '__slips2', tapEvery: 120 }, null);
K.evResistHeld = r.kind === 'resist' && r.ok && r.delta > 0 && await p.evaluate(() => !window.__slips2);
/* v19.4: the DRAINING BAR — tapped, but slower than the hold rate (2 a second
   of the event's clock against 4: each tap refills a quarter, the bar drains a
   full one a second), it still runs dry and is LOST; a real loss, not a
   timeout */
r = await runEvent({ kind: 'resist', secs: 6, rate0: 4, rate1: 4, empty: 1.0, grace: 1.0, lead: 0.2,
                     award: { stat: 'awareness', lo: -3, hi: 2 }, slipTag: '__slips3', tapEveryT: 0.5 }, null);
K.evResistSlowLoses = r.kind === 'resist' && !r.ok && await p.evaluate(() => window.__slips3 >= 1);
/* v22.0: STEADY (the thirty-first seam). Left alone, the tremor carries the
   mark out of its ring and it SLIPS — lost on that frame, the chapter told
   (onSlip), the floor paid. Answered — a finger down on the overlay and real
   pointer moves that drag the mark back toward the middle every frame — it
   is HELD to the end and pays. Real PointerEvents on the overlay, the v18.3
   law: a minigame probe drives the REAL input path. */
r = await runEvent({ kind: 'steady', secs: 4, amp0: 1.3, amp1: 1.6, tug0: 0.5, tug1: 0.6, grace: 0.5, lead: 0.2,
                     award: { stat: 'awareness', lo: -3, hi: 2 }, slipTag: '__sslip' }, null);
K.evSteadySlips = r.kind === 'steady' && !r.ok && r.delta === -3 && await p.evaluate(() => window.__sslip >= 1);
r = await runEvent({ kind: 'steady', secs: 2.5, amp0: 0.5, amp1: 0.7, tug0: 0.2, tug1: 0.3, grace: 0.8, lead: 0.2,
                     award: { stat: 'awareness', lo: -3, hi: 2 } }, async () => {
  await p.evaluate(() => new Promise(done => {
    const host = document.getElementById('event');
    let x = 200, y = 420, down = false;
    const fire = (type, cx, cy) => host.dispatchEvent(new PointerEvent(type, { pointerType: 'touch', pointerId: 7, isPrimary: true, clientX: cx, clientY: cy, bubbles: true, cancelable: true }));
    const f = () => {
      if (window.__evR !== null) { if (down) fire('pointerup', x, y); return done(); }
      const d = window.__enc.kitDebug().event;
      if (d && d.started && !d.briefing && d.R) {
        if (!down) { fire('pointerdown', x, y); down = true; }
        else { x -= d.mx; y -= d.my; fire('pointermove', x, y); }   // drag the mark back onto the centre
      }
      requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  }));
});
K.evSteadyHeld = r.kind === 'steady' && r.ok && r.score >= 0.6 && r.delta > 0;
/* and its briefing SHOWS the game (Chad's v18.2 rule): the kind's own picture */
r = await runEvent({ kind: 'steady', secs: 0.4, lead: 0.1, grace: 5, brief: 'Keep it in the ring.' }, async () => {
  K.evSteadyIllustrates = await p.evaluate(() => {
    const dm = document.getElementById('evDemo');
    return dm.className === 'steady' && getComputedStyle(dm).display !== 'none'
      && getComputedStyle(dm.querySelector('.dqm')).display !== 'none' && getComputedStyle(dm.querySelector('.dqf')).display !== 'none';
  });
  await tapOnce();                      // START
});
/* v29.0: THE SEESAW (the eighty-second seam). Left alone, the push lays it on the ground and it SLIPS: lost on that
   frame, the chapter told (onSlip), the floor paid. Tapped on its HIGH side (real PointerEvents on the overlay, on the half
   of the screen the plank's high end is on, every frame: the v18.3 law) it is HELD near level to the end through its flips
   and pays; and the keys: D taps the right side down, A the left */
r = await runEvent({ kind: 'seesaw', secs: 4, push0: 2.5, push1: 2.5, inst: 1.4, flipGap0: 9, flipGap1: 9, grace: 0.5, lead: 0.2,
                     award: { stat: 'awareness', lo: -3, hi: 2 }, slipTag: '__wslip' }, null);
K.evSeesawSlips = r.kind === 'seesaw' && !r.ok && r.delta === -3 && await p.evaluate(() => window.__wslip >= 1);
r = await runEvent({ kind: 'seesaw', secs: 3, push0: 0.3, push1: 0.3, inst: 0.3, damp: 3, tap: 0.6, flipGap0: 1.0, flipGap1: 1.0, band: 0.35,
                     grace: 30, lead: 0.2, award: { stat: 'awareness', lo: -3, hi: 2 } }, async () => {
  await p.evaluate(() => new Promise(done => {
    const host = document.getElementById('event');
    const fire = (type, cx) => host.dispatchEvent(new PointerEvent(type, { pointerType: 'touch', pointerId: 9, isPrimary: true, clientX: cx, clientY: innerHeight * 0.5, bubbles: true, cancelable: true }));
    const f = () => {
      if (window.__evR !== null) return done();
      const d = window.__enc.kitDebug().event;
      if (d && d.started && !d.briefing && d.t > 0.25 && Math.abs(d.sa) > 0.04) { const x = d.sa > 0 ? innerWidth * 0.15 : innerWidth * 0.85; fire('pointerdown', x); fire('pointerup', x); }
      requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  }));
});
K.evSeesawHeld = r.kind === 'seesaw' && r.ok && r.score >= 0.5 && r.delta > 0 && r.hits > 0;
if (!K.evSeesawHeld) console.log('seesaw held', JSON.stringify(r));
r = await runEvent({ kind: 'seesaw', secs: 600, push0: 0, push1: 0, inst: 0, damp: 0.5, tap: 0.3, flipGap0: 999, flipGap1: 999, grace: 999, lead: 0.1 }, async () => {
  await untilT(0.3);
  const a0 = await p.evaluate(() => window.__enc.kitDebug().event.sa);
  for (let i = 0; i < 3; i++) { await p.keyboard.press('KeyD'); }
  await p.waitForFunction((a) => { const d = window.__enc.kitDebug().event; return !d || d.sa > a + 0.05; }, a0, { timeout: 30000 }).catch(() => {});
  const a1 = await p.evaluate(() => { const d = window.__enc.kitDebug().event; return d ? d.sa : null; });
  for (let i = 0; i < 6; i++) { await p.keyboard.press('KeyA'); }
  await p.waitForFunction((a) => { const d = window.__enc.kitDebug().event; return !d || d.sa < a - 0.05; }, a1, { timeout: 30000 }).catch(() => {});
  const a2 = await p.evaluate(() => { const d = window.__enc.kitDebug().event; return d ? d.sa : null; });
  K.evSeesawKeys = a1 != null && a2 != null && a1 > a0 + 0.05 && a2 < a1 - 0.05;
  if (!K.evSeesawKeys) console.log('seesaw keys', a0, a1, a2);
  /* v29.0 (R110): with no `good` asked for, the A taps that brought it back (on its high side) set no class: as before */
  K.seesawGoodAbsent = !(await p.evaluate(() => ['good', 'goodL', 'goodR', 'gp0', 'gp1'].some(c => document.getElementById('evSeesaw').classList.contains(c))));
  if (!K.seesawGoodAbsent) console.log('seesaw good absent', await p.evaluate(() => document.getElementById('evSeesaw').className));
  await p.evaluate(() => { if (window.__enc.kitDebug().event) window.__enc.kit.abortEvent(); });
});
/* v29.0 (R110, Chad: "The two minigames react to each good move with a soft sound and a glow"): a chapter's `good` answers a
   GOOD tap (on the high side of a plank not level) with the tapped end's burst (`good`, its side's class); a tap on a level
   plank, or on its low side, is no good tap and sets none */
r = await runEvent({ kind: 'seesaw', secs: 600, push0: 0, push1: 0, inst: 0, damp: 0.5, tap: 0.3, wrong: 0.3, flipGap0: 999, flipGap1: 999, grace: 999, lead: 0.1,
                     good: { sound: 'uiclick', vol: 0.05 } }, async () => {
  await untilT(0.3);
  for (let i = 0; i < 2; i++) { await p.keyboard.press('KeyD'); }
  await p.waitForFunction(() => { const d = window.__enc.kitDebug().event; return !d || d.sa > 0.3; }, null, { timeout: 30000 }).catch(() => {});
  const g0 = await p.evaluate(() => document.getElementById('evSeesaw').classList.contains('good'));
  await p.keyboard.press('KeyA');
  const g1 = await p.waitForFunction(() => { const el = document.getElementById('evSeesaw'); return el.classList.contains('good') && el.classList.contains('goodL') && !el.classList.contains('goodR'); },
    null, { timeout: 15000, polling: 'raf' }).then(() => true).catch(() => false);
  K.seesawGood = !g0 && g1;
  if (!K.seesawGood) console.log('seesaw good', g0, g1, await p.evaluate(() => document.getElementById('evSeesaw').className));
  await p.evaluate(() => { if (window.__enc.kitDebug().event) window.__enc.kit.abortEvent(); });
});
/* v22.0: a TIMED event's own words — `waitWord` until the window opens, `goWord` after */
r = await runEvent({ kind: 'timed', open: 0.5, close: 3, waitWord: 'Hold...', goWord: 'LET GO' }, async () => {
  const before = await p.evaluate(() => document.getElementById('evBtn').textContent);
  await untilT(0.55);
  await p.waitForFunction(() => document.getElementById('evBtn').textContent === 'LET GO', null, { timeout: 20000 }).catch(() => {});
  const after = await p.evaluate(() => document.getElementById('evBtn').textContent);
  K.evTimedWords = before === 'Hold...' && after === 'LET GO';
  await tapOnce();
});
K.evTimedWordsPress = r.ok === true;
/* v27.0 · S52: HOLD THE ROOM. A guard opens on its briefing with its own picture (the eye, the wave, the shape, the
   drop, the fingertip); START, a real tap, answers { ok: true } at once and PLAY comes back (no evopen); the objective's
   bar stands at the share kit.bar gives, steps aside on null, and the reset at the end clears it */
await lbl('guard');
r = await runEvent({ kind: 'guard', brief: 'Keep the room.', label: 'HOLD THE ROOM' }, async () => {
  K.guardIllustrates = await p.evaluate(() => {
    const dm = document.getElementById('evDemo');
    return dm.className === 'guard' && getComputedStyle(dm).display !== 'none'
      && getComputedStyle(dm.querySelector('.dhs')).display !== 'none' && getComputedStyle(dm.querySelector('.dhe')).display !== 'none';
  });
  await tapOnce();                      // START
});
K.guardHandsBack = r.kind === 'guard' && r.ok === true
  && await p.evaluate(() => !document.body.classList.contains('evopen') && window.__enc.getState() === 'play');
/* (polled, never a count of frames, v8.7; the order that stood before is put back as it was, with no COMPLETE either
   way: a first version set its own over it and cleared it after, so the box said COMPLETE twice, the bar rightly stood
   aside under that banner and failed, and the timer's check further on found no order left to paint its box) */
K.guardBar = await p.evaluate(async () => {
  const E = window.__enc;
  const until = (f, ms = 30000) => new Promise(rs => { const t0 = performance.now();
    const g = () => (f() ? rs(true) : performance.now() - t0 > ms ? rs(false) : requestAnimationFrame(g)); requestAnimationFrame(g); });
  const prev = E.kitDebug().objective;
  E.kit.objective('Keep the room', { complete: false });
  E.kit.bar(0.5);
  const el = document.getElementById('objBar');
  const shown = await until(() => !el.classList.contains('hide') && Math.abs(parseFloat(el.firstElementChild.style.width) - 50) < 0.6);
  E.kit.bar(null);
  const gone = await until(() => el.classList.contains('hide')) && E.kitBar() === null;
  E.kit.bar(0.8);                       // left standing for the reset at the end to clear
  E.kit.objective(prev, { complete: false });
  return shown && gone && E.kitBar() === 0.8;
});
await p.evaluate(() => { window.__enc.stats.sanity = 100; });   // (pinned again: see the note before the events)
/* v18.3: TWO THUMBS. A second finger landing while the first is still down
   is a tap — it was dropped, because the event was still "down". Real
   pointer events on the overlay, the second before the first lifts. */
r = await runEvent({ kind: 'resist', secs: 2, rate0: 0.5, rate1: 0.5, window: 1, grace: 5, lead: 0.1,
                     award: { stat: 'awareness', lo: -3, hi: 2 } }, async () => {
  K.evResistTwoThumbs = await p.evaluate(() => {
    const host = document.getElementById('event');
    const fire = (type, id, x) => host.dispatchEvent(new PointerEvent(type, { pointerType: 'touch', pointerId: id, isPrimary: id === 1, clientX: x, clientY: 500, bubbles: true, cancelable: true }));
    fire('pointerdown', 1, 100); fire('pointerdown', 2, 300); fire('pointerup', 1, 100); fire('pointerup', 2, 300);
    return window.__enc.kitDebug().event.taps === 2;
  });
});
/* and MISSING both beats must HURT — the whole of Chad's v9.3 note */
const san0 = await p.evaluate(() => window.__enc.stats.sanity);
r = await runEvent({ kind: 'heartbeat', n: 2, bpm: 120, win: 0.2, zone: 1, lead: 0.4,
                     penalty: { stat: 'sanity', per: 1 }, award: { stat: 'sanity', per: 1 } },
                   null);                                    // never press at all: runEvent waits it out
K.evHeartMissHurts = r.ok === false && r.sum < 0;
/* the point of the whole v9.3 change: answering beats BEATS ignoring them.
   Asserted as a comparison, not as an absolute band, because this box steps
   its clock 0.05 s a frame and a fixed window would be a coin toss (v8.7). */
K.evHeartbeatRewardsTiming = beatAnswered > r.sum;
if (!K.evHeartbeatRewardsTiming) console.log('heartbeat answered:', JSON.stringify({ sum: beatRun.sum, band: beatRun.band, hits: beatRun.hits, misses: beatRun.misses }), 'missed:', JSON.stringify({ sum: r.sum, band: r.band }));
K.evHeartMissCostsSanity = await p.evaluate(s0 => window.__enc.stats.sanity < s0, san0);
/* v9.3: wait until the CURRENT sequence item's slot clock has reached t */
/* (or the event over: on this box a whole 0.2 s item can pass between two polls, and a wait for a slot that never comes
   crashed the run (build 10's first and eighth runs) where it should have read its checks false) */
const untilSlot = (t) => p.waitForFunction(
  (tt) => { const d = window.__enc.kitDebug(); return !d.event || d.event.slotT >= tt; },
  t, { timeout: 60000 });
const untilDot = () => p.waitForFunction(() => !document.getElementById('evDot').classList.contains('hide'), null, { timeout: 60000 });
r = await runEvent({ kind: 'focus', targets: [{ sx: 0.5, sy: 0.5 }, { sx: 0.5, sy: 0.5 }], each: 2 }, async () => { await untilDot(); await tapOnce(); await untilIdx(1); await untilDot(); await tapOnce(); });
K.evFocus = r.ok === true && r.hits === 2;
/* v9.3: a sequence item has a WINDOW. It opens `lead` into the slot, so a
   press has to WAIT for it — the old test tapped on the first frame and
   passed, which is exactly the "any tap is a hit" bug Chad found. */
r = await runEvent({ kind: 'sequence', items: [{ label: 'a' }, { label: 'b' }], each: 2, lead: 0.3, zone: 1 },
                   async () => { await untilSlot(0.9); await tapOnce(); await untilIdx(1); await untilSlot(0.9); await tapOnce(); });
const inWindow = r.sum;
K.evSequence = r.band.length === 2;
/* and a press BEFORE the window opens is the worst band there is */
const san1 = await p.evaluate(() => window.__enc.stats.sanity);
r = await runEvent({ kind: 'sequence', items: [{ label: 'a' }, { label: 'b' }], each: 2, lead: 0.8, zone: 1,
                     penalty: { stat: 'sanity', per: 1 }, award: { stat: 'awareness', per: 1 } },
                   async () => { await tapOnce(); await untilIdx(1); await tapOnce(); });
K.evSeqEarlyIsBroken = r.ok === false && r.sum <= -8 && r.band.every(b => b === -4);
/* and pressing INSIDE the window must be worth more than jabbing early —
   the one claim Chad's note actually rests on */
K.evSeqRewardsTiming = inWindow > r.sum;
K.evSeqEarlyCostsSanity = await p.evaluate(s0 => window.__enc.stats.sanity < s0, san1);
/* v9.4: A FLAT `missCost` is paid per miss and never refunded. Chad:
   "Missed beats will deal 5 sanity damage each." The ladder's own failing
   bands are -2 and -4, so netting a flat cost against them can come out
   POSITIVE after a run of misses and hand sanity back for failing — which is
   what this asserts cannot happen. Two beats, never answered: -10 exactly,
   and the end award adds nothing. */
/* sanity is PINNED first: a dozen sanity-costing checks have already run by
   here, `kitAward` clamps at 0, and at 0 `lose()` fires — so an unpinned
   assertion is both wrong and destructive. `__enc.stats` is the live object. */
await p.evaluate(() => { window.__enc.stats.sanity = 60; });
const sanF = await p.evaluate(() => window.__enc.stats.sanity);
r = await runEvent({ kind: 'heartbeat', n: 2, bpm: 120, win: 0.2, zone: 1, lead: 0.4,
                     missCost: 5, penalty: { stat: 'sanity' },
                     award: { stat: 'sanity', per: 1, lo: 0, hi: 8 } }, null);
/* asserted on the EVENT's own numbers, and on the stat only as an
   inequality. A stat is not a ledger: measured, sanity fell 14.74 for two
   missed beats — 10 of flat cost plus 4.74 of the fixture's own continuous
   drain, which runs under every assertion and in fractions. The ladder's
   report is the exact thing under test. */
K.evMissCostFlat = r.band.length === 2 && r.band.every(b => b === -4) && r.sum === -8
  && await p.evaluate(s0 => window.__enc.stats.sanity <= s0 - 10, sanF);
K.evMissCostNeverRefunds = r.delta === 0;
/* v9.4: THE BEATS ACCELERATE. Chad: "It should get faster and faster per
   beat." The schedule is laid out once, up front, so it is readable — each
   gap must be strictly shorter than the one before it, floored at
   `minPeriod`. */
K.evBeatsAccelerate = await p.evaluate(async () => {
  const e = window.__enc;
  const pr = e.kit.event({ kind: 'heartbeat', n: 5, bpm: 60, win: 0.05, lead: 0.5,
                           accel: 0.8, minPeriod: 0.3 });
  await new Promise(r => setTimeout(r, 60));
  const b = e.evState().beats.slice();
  e.kit.abortEvent(); await pr;
  const gaps = b.slice(1).map((t, i) => +(t - b[i]).toFixed(3));
  return b.length === 5 && gaps.length === 4
    && gaps.every((g, i) => i === 0 || g <= gaps[i - 1] + 1e-6)
    && gaps[gaps.length - 1] >= 0.299;
});
/* v9.4 · DRAG AND MATCH. Chad: "have the player drag item icons on the left
   to the right ... Matching wrong icons damages awareness." Both halves are
   asserted: a right drop locks a slot and a wrong one is paid at once. */
const awM = await p.evaluate(() => window.__enc.stats.awareness);
r = await runEvent({ kind: 'match', pairs: [{ id: 'a', label: 'a' }, { id: 'b', label: 'b' }],
                     secs: 30, fast: 0, slow: 0.05, wrongCost: 3,
                     penalty: { stat: 'awareness' },
                     award: { stat: 'awareness', lo: -5, hi: 9 } }, async () => {
  K.evMatchBuilds = await p.evaluate(() =>
    document.querySelectorAll('#evSrc .mtile').length === 2
    && document.querySelectorAll('#evDst .mslot').length === 2
    && document.getElementById('event').classList.contains('match'));
  // a WRONG drop: 'a' onto b's slot — paid on the spot, nothing locked
  await p.evaluate(() => window.__enc.evDrop('a', 'b'));
  K.evMatchWrongCosts = await p.evaluate(a0 =>
    window.__enc.stats.awareness === a0 - 3
    && window.__enc.kitDebug().event.wrong === 1
    && window.__enc.kitDebug().event.done === 0, awM);
  await p.waitForTimeout(150);      // (`slow` really past: on a real card both drops came inside its 0.05 s and were paid for their speed)
  await p.evaluate(() => { window.__enc.evDrop('a', 'a'); window.__enc.evDrop('b', 'b'); });
});
/* `slow` 0.05 s is past before the first drop, so the score floors at 0 and
   the award pays its floor -- the speed mapping, asserted at one end of it */
K.evMatchCompletes = r.ok === true && r.hits === 2 && r.misses === 1;
K.evMatchScoresSpeed = r.score === 0 && r.delta === -5;
/* v8.7: a BRIEFED event holds everything until START is pressed. The proof
   that it holds is the clock: `each` is a fifth of a second here, so an
   unbriefed run would have missed both items long before the press. */
r = await runEvent({ kind: 'sequence', items: [{ label: 'a' }, { label: 'b' }], each: 0.2,
                     lead: 0.04, zone: 1, brief: 'Two of them. Tap each.' }, async () => {
  K.evBriefHolds = await p.evaluate(() => {
    const d = window.__enc.kitDebug();
    return !!(d.event && d.event.briefing) && d.event.t === 0
      && document.getElementById('event').classList.contains('brief')
      && document.getElementById('evPrompt').textContent === 'Two of them. Tap each.';
  });
  /* v18.2: a briefing that names no picture still SHOWS its game — the
     kind's own (EV_DEMO: a sequence is the bar), drawn, not hidden */
  K.evBriefIllustrates = await p.evaluate(() => {
    const dm = document.getElementById('evDemo');
    return dm.className === 'bar' && getComputedStyle(dm).display !== 'none'
      && getComputedStyle(dm.querySelector('.dbar')).display !== 'none';
  });
  await p.waitForTimeout(900);          // the clock must NOT have moved under the briefing
  K.evBriefStopsClock = await p.evaluate(() => window.__enc.kitDebug().event.t === 0);
  await tapOnce();                      // START
  K.evBriefStarts = await p.evaluate(() => {
    const d = window.__enc.kitDebug();
    return !!d.event && !d.event.briefing && !document.getElementById('event').classList.contains('brief');
  });
  await untilSlot(0.06); await tapOnce(); await untilIdx(1); await untilSlot(0.06); await tapOnce();
});
K.evBriefRuns = r.band.length === 2;
// the award: the fixture's panel hotspot opens a sequence worth up to +6 awareness
await p.evaluate(() => { const e = window.__enc; e.yaw.position.set(6, 1.62, -4.2); e.yaw.rotation.y = 0; });
await settle();
await lbl('hotspot');
K.eventFromHotspot = await p.evaluate(() => {
  const e = window.__enc; window.__aw0 = e.stats.awareness; window.__evR = null;
  return e.kitDebug().hotspot === 'panel' && e.interactNow() === true;
});
await p.waitForFunction(() => { const d = window.__enc.kitDebug(); return !!(d.event && d.event.started); }, null, { timeout: 30000 });
K.hotspotEventBriefs = await p.evaluate(() => !!window.__enc.kitDebug().event.briefing);   // v8.7
await tapOnce();                                                                          // START
for (let i = 0; i < 3; i++) { await tapOnce(); await untilIdx(i + 1); }
await p.waitForFunction(() => !window.__enc.kitDebug().event, null, { timeout: 60000 });
/* v9.3: the fixture's panel sequence is GRADED, so the award is whatever the
   ladder earned rather than a flat +6. The promise is that an award lands and
   the hotspot retires — the size of it is the chapter's business. */
K.eventAwards = await p.evaluate(() => window.__enc.stats.awareness !== window.__aw0 && window.__enc.kitDebug().hotspot === null);   // once: retired

await p.evaluate(() => { window.__enc.stats.sanity = 100; });   // (pinned again: see the note before the events)
await lbl('bed');
// pose: the bed lies him down, walking stops, the neck narrows; the bed stands him up
await p.evaluate(() => { const e = window.__enc; e.yaw.position.set(6, 1.62, 7.8); e.yaw.rotation.y = 0; e.pitch.rotation.x = 0; });   // (build 54: the view too, not what earlier steps left)
await settle();
K.poseLies = await p.evaluate(() => window.__enc.kitDebug().hotspot === 'bed' && window.__enc.interactNow() === true)
  && await p.waitForFunction(() => window.__enc.kitDebug().pose === 'lying' && window.__enc.kitDebug().eyeY < 0.7, null, { timeout: 60000 }).then(() => true).catch(() => false);
/* (v27.0 build 54) when the bed does not lie him down, say what the page held: the state, the spot the badge named, the
   pose and the eye, where he stood and looked (the three pose checks failed together once under two browsers' load) */
if (!K.poseLies) console.log('bed:', JSON.stringify(await p.evaluate(() => { const e = window.__enc, d = e.kitDebug();
  return { st: e.getState(), hotspot: d.hotspot, pose: d.pose, eyeY: d.eyeY, at: [+e.yaw.position.x.toFixed(2), +e.yaw.position.z.toFixed(2)],
           ry: +e.yaw.rotation.y.toFixed(3), px: +e.pitch.rotation.x.toFixed(3), ev: !!d.event }; })));
await p.keyboard.down('KeyW'); await p.waitForTimeout(1500); await p.keyboard.up('KeyW');
K.poseStopsWalking = await p.evaluate(() => Math.abs(window.__enc.yaw.position.z - 7.8) < 0.05);
K.poseStands = await p.evaluate(() => window.__enc.interactNow() === true)
  && await p.waitForFunction(() => window.__enc.kitDebug().pose === 'standing' && window.__enc.kitDebug().eyeY > 1.6, null, { timeout: 60000 }).then(() => true).catch(() => false);

// daylight in play: a tween lands on its target
K.daylightTweens = await p.evaluate(() => { window.__enc.kit.daylight({ fog: [0x000000, 0.05], stars: 0 }, 0.2); return true; })
  && await p.waitForFunction(() => window.__enc.kitDebug().daylightTween === null
      && Math.abs(window.__enc.chapterWorld().parent.fog.density - 0.05) < 1e-4, null, { timeout: 60000 }).then(() => true).catch(() => false);

// timer and waypoint
K.timerFires = await p.evaluate(() => { window.__tf = false; window.__enc.kit.timer(0.2, () => { window.__tf = true; }); return true; })
  && await p.waitForFunction(() => window.__tf === true && document.getElementById('objTimer').classList.contains('hide'), null, { timeout: 60000 }).then(() => true).catch(() => false);
await p.evaluate(() => { const e = window.__enc; e.yaw.position.set(0, 1.62, 9); e.yaw.rotation.y = 0; e.kit.waypoint({ x: 0, y: 1, z: 0 }); });
/* v9.4: POLLED, not sampled after a fixed wait. The waypoint is painted by
   the FRAME, and under the full runner this box can take longer than 700 ms
   to produce one — the check passed standalone and failed in the suite,
   which is the v8.7 law exactly: a fixed wait in a harness is a coin toss,
   which is worse than no check. */
K.waypointShown = await until(() => !document.getElementById('waypoint').classList.contains('hide'))
  .then(() => true, () => false);
await p.evaluate(() => window.__enc.kit.waypoint(null));

/* (v27.0: sanity PINNED here too. The fixture's own ghost drains it on WALL time while she is present, and the checks
   added before this point (HOLD THE ROOM's) moved her timeline: run 5's player fainted between the pin to 60 above and
   the amulet below, so the splash was refused and every check after it read a run already lost. The clock below
   measures its own cost from wherever sanity stands, and the amulet's ward checks set their own) */
await p.evaluate(() => { window.__enc.stats.sanity = 60; });
// the decision clock: armed, it drains under the panel and costs sanity when it runs out
await p.evaluate(() => {
  const c = window.__enc.chapter;
  window.__enc.yaw.position.set(c.shrine.x + 1.2, 1.62, c.shrine.z + 2.6);
  window.__enc.yaw.rotation.y = Math.PI;
  window.__enc.kit.decisionClock(0.2);
});
await settle();
K.clockRuns = await p.evaluate(() => { const e = window.__enc; window.__s0 = e.stats.sanity; e.interactPile(); return e.getState() === 'decide' && !document.getElementById('dclock').classList.contains('hide'); })
  && await p.waitForFunction(() => { const d = window.__enc.kitDebug(); return !!d.clock && d.clock.fired; }, null, { timeout: 60000 }).then(() => true).catch(() => false);
K.clockCosts = await p.evaluate(() => Math.abs(window.__enc.stats.sanity - (window.__s0 - 8)) < 0.01);
await p.evaluate(() => window.__enc.dismissDecision());
await settle();
K.clockGone = await p.evaluate(() => window.__enc.getState() === 'play' && window.__enc.kitDebug().clock === null);
// and the conduct banked at the switch is still there for the card
K.conductWaits = (await dbg()).conduct.a === 3;

/* ---- v14.7: THE AMULET -----------------------------------------------------
   Three engine seams, on a chapter the engine has never seen: a hotspot
   answered by a TAP ON THE THING (`hits`, through hotspotTap), the ITEM
   UNLOCKED splash (kit.unlock) with its guard, and the WARD a worn amulet
   puts in front of sanity. Every check that reads a number does it inside
   ONE evaluate: a frame between two reads could let the fixture's own ghost
   take a bite, and a check that passes by luck is worse than none. */
await p.evaluate(() => { const e = window.__enc; e.yaw.position.set(-6, 1.62, 7.5); e.yaw.rotation.y = 0; e.pitch.rotation.x = -0.5; });
await settle();
const relicAt = await p.evaluate(() => {
  const h = window.__enc.stage.hotspots.find(x => x.id === 'relic');
  for (let y = 0.05; y < 0.97; y += 0.02) for (let x = 0.05; x < 0.97; x += 0.02) {
    const cx = x * innerWidth, cy = y * innerHeight;
    if (h.hits(cx, cy)) return { cx, cy };
  }
  return null;
});
K.tapMissesElsewhere = await p.evaluate(() => window.__enc.hotspotTap(3, 3) === false && window.__enc.getState() === 'play');
/* the tap and the guard in ONE evaluate: the press that took it must not also
   close it, and on a box that takes seconds over the splash's first frame a
   second round trip could arrive after the guard has run out */
K.tapTakesTheThing = !!relicAt && await p.evaluate(a => {
  const e = window.__enc;
  window.__guarded = false;
  const took = e.hotspotTap(a.cx, a.cy) === true;
  window.__guarded = took && e.unlockClose('key') === false && e.getState() === 'unlock';
  return took;
}, relicAt);
K.unlockGuards = await p.evaluate(() => window.__guarded === true);
K.unlockOpens = await p.evaluate(() => {
  const e = window.__enc;
  return e.getState() === 'unlock' && e.unlockState().id === 'amulet' && e.kit.has('amulet')
    && !document.getElementById('unlock').classList.contains('hide')
    && document.getElementById('unName').textContent.length > 0;
});
if (!K.tapTakesTheThing || !K.unlockOpens) console.log('first splash:', JSON.stringify({ relicAt, took: K.tapTakesTheThing, opens: K.unlockOpens, trace: await p.evaluate(() => window.__sanTrace),
  now: await p.evaluate(() => { const e = window.__enc; return { state: e.getState(), unlock: e.unlockState(), sanity: e.stats.sanity, ev: !!e.kitDebug().event }; }) }));
await p.waitForTimeout(900);
await p.keyboard.press('Enter');
K.unlockClosesOnKey = await until(() => window.__enc.getState() === 'play' && window.__enc.unlockState().id === null)
  .then(() => true, () => false);
K.tapRetires = !!relicAt && await p.evaluate(a => window.__enc.hotspotTap(a.cx, a.cy) === false, relicAt);   // `once`
// a second splash, closed by its own button
/* (v27.0: a refused splash is a false check with the reason printed, never a crash of the whole harness: a click on a
   button that never showed threw, and every check after it went unreported) */
const unlock2 = await p.evaluate(() => window.__enc.kit.unlock('amulet'));
if (!unlock2) console.log('second splash refused:', JSON.stringify(await p.evaluate(() => {
  const e = window.__enc; return { state: e.getState(), unlock: e.unlockState(), sanity: e.stats.sanity, ev: !!e.kitDebug().event };
})));
await p.waitForTimeout(900);
if (unlock2) await p.click('#unClose', { force: true }).catch(err => console.log('unClose click failed:', err.message.split('\n')[0]));
K.unlockClosesOnButton = !!unlock2 && await until(() => window.__enc.getState() === 'play' && window.__enc.unlockState().id === null)
  .then(() => true, () => false);
// carried is not worn: no protection, no yellow
K.wardNotWhileCarried = await p.evaluate(() => {
  const e = window.__enc;
  return e.ward().worn === null && e.ward().left === 0 && e.kit.wardLeft() === 0
    && !document.getElementById('bArm').classList.contains('on') && !document.getElementById('vSan').dataset.arm;
});
/* worn: fifteen, drawn over the red's right end with `+15`; an award is taken
   by the amulet whole; off again the effect goes and the charge STAYS (a
   carried amulet protects nothing and loses nothing); back on it is where it
   was, never refilled; a sighting spills what the amulet cannot hold into
   sanity; spent, everything reaches sanity */
K.wardTakesFirst = await p.evaluate(() => {
  const e = window.__enc, bar = document.getElementById('bArm'), num = document.getElementById('vSan');
  e.kit.equip('amulet');
  const drawn = e.ward().left === 15 && bar.classList.contains('on') && num.dataset.arm === '+15';
  const s0 = e.stats.sanity, fx0 = e.ward();
  e.kitAward('sanity', -6);
  const soaked = e.stats.sanity === s0 && e.ward().left === 9 && num.dataset.arm === '+9';
  // v14.11: that hit CRACKED it (once) and did not break it
  const cracked = e.ward().cracks === fx0.cracks + 1 && e.ward().breaks === fx0.breaks && !e.ward().banner;
  e.kit.take('amulet'); e.kit.give('amulet');                  // off, into the bag
  e.kitAward('sanity', -2);
  const offKeeps = e.ward().left === 0 && e.ward().charge === 9 && Math.abs(e.stats.sanity - (s0 - 2)) < 1e-6
    && !bar.classList.contains('on');
  e.kit.equip('amulet');
  const backOn = e.ward().left === 9;
  const fx1 = e.ward();
  e.applyChunk('close');                                       // 10: nine to the amulet, one to sanity
  const spills = e.ward().left === 0 && Math.abs(e.stats.sanity - (s0 - 3)) < 1e-6 && !num.dataset.arm;
  // v14.11: the emptying hit BREAKS it — once, with the banner up — and does not crack it too
  const broke = e.ward().breaks === fx1.breaks + 1 && e.ward().cracks === fx1.cracks && e.ward().banner;
  e.kitAward('sanity', -2);
  const spent = Math.abs(e.stats.sanity - (s0 - 5)) < 1e-6;
  // and a spent amulet neither cracks nor breaks again
  const quiet = e.ward().breaks === fx1.breaks + 1 && e.ward().cracks === fx1.cracks;
  window.__wardFx = { drawn, soaked, cracked, offKeeps, backOn, spills, broke, spent, quiet };
  return drawn && soaked && cracked && offKeeps && backOn && spills && broke && spent && quiet;
});
/* the bleed (kit.hurt) is per frame: sampled every 30 ms, sanity may not
   move while the amulet still holds anything. The sampler STOPS the bleed
   itself, in the page, the moment the amulet is empty and sanity has moved:
   stopped from here, a loaded box let several half-second frames of bleed
   through before the stop arrived and fainted the run (decisionOpens then
   failed, far from any decision code). */
await p.evaluate(() => {
  const e = window.__enc, st = e.worldState();
  st.ward = { charge: 15, ep: st.ward.ep, enter: 15 };         // full again, as a save would bring it
  st.stats.sanity = Math.max(st.stats.sanity, 60);             // and far from a faint, whatever came before
  e.applyState(st);
  window.__s0 = e.stats.sanity; window.__bleed = []; window.__bleedDone = false; window.__fxB = e.ward();
  window.__bleedT = setInterval(() => {
    const c = e.ward().charge, s = e.stats.sanity;
    window.__bleed.push([c, s]);
    if (c === 0 && s < window.__s0 - 0.5) { e.kit.hurt(null); clearInterval(window.__bleedT); window.__bleedDone = true; }
  }, 30);
  e.kit.hurt({ perSec: 10 });
});
await until(() => window.__bleedDone === true, 90000).catch(() => {});
K.wardBleedsFirst = await p.evaluate(() => {
  const e = window.__enc; e.kit.hurt(null); clearInterval(window.__bleedT);
  const b = window.__bleed;
  return window.__bleedDone === true && b.length > 0 && b.every(([c, s]) => s >= window.__s0 - 1e-6 || c === 0)
    && e.ward().charge === 0 && e.stats.sanity < window.__s0 && e.getState() === 'play'
    // v14.11: a bleed cracks it on its batched ticks, and breaks it exactly once
    && e.ward().cracks > window.__fxB.cracks && e.ward().breaks === window.__fxB.breaks + 1;
});
/* v29.0 (R105): a bleed asked with `frame: false` takes sanity as any bleed does and lays no red frame of its own (the
   panic frame never 'hurt'); asked without it, the frame as always; and cleared, nothing left */
K.hurtNoFrame = await p.evaluate(async () => {
  const e = window.__enc, frames = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  const st = e.worldState(); st.stats.sanity = Math.max(st.stats.sanity, 80); st.ward = { charge: 0, ep: st.ward.ep, enter: 0 }; e.applyState(st);
  const el = document.getElementById('panic');
  e.kit.hurt({ perSec: 4, frame: false });
  const s0 = e.stats.sanity, t0 = performance.now(); let seenHurt = false;
  while (performance.now() - t0 < 1500) { await frames(1); if (el.classList.contains('hurt')) seenHurt = true; }
  const bled = e.stats.sanity < s0 - 0.5, noFrame = !seenHurt && e.kitDebug().hurt.frame === false;
  e.kit.hurt({ perSec: 0 }); await frames(3);
  const framed = el.classList.contains('hurt') && e.kitDebug().hurt.frame === true;
  e.kit.hurt(null); await frames(2);
  const gone = !el.classList.contains('hurt') && e.kitDebug().hurt === null;
  if (!(bled && noFrame && framed && gone)) console.log('hurtNoFrame', JSON.stringify({ bled, noFrame, framed, gone, s0, s1: e.stats.sanity }));
  return bled && noFrame && framed && gone;
});
await mark('bed.guard');
/* v14.13 · THE MINIGAME GUARD. Chad, of the LP Tim Khun Paen: "Reduce all
   kinds of damage from minigame events by 50% ... across all minigames
   globally, once equipped ... whether it is sanity, awareness, or wisdom."
   Proven on AWARENESS, which nothing drains, so every number is exact: a
   chapter's own minigame price, a wrong drop, a run of flat-priced misses,
   graded early presses with the ladder's end-netting, a losing payout, and
   a chapter's banked price — each half with the amulet worn and whole
   without it. Gains, and anything that is not a minigame, are untouched. */
const guardAw = v => p.evaluate(x => { window.__enc.stats.awareness = x; }, v);
const aw = () => p.evaluate(() => window.__enc.stats.awareness);
K.guardOffIsWhole = await p.evaluate(() => {
  const e = window.__enc; e.stats.awareness = 50;
  e.kitAward('awareness', -4, { minigame: true });
  return e.evGuard().guard === 0 && e.stats.awareness === 46;
});
K.guardWorn = await p.evaluate(() => {
  const e = window.__enc; e.kit.give('timkp'); e.kit.equip('timkp');
  return e.kit.equipped('timkp') && e.evGuard().guard === 0.5;
});
K.guardHalvesOnlyMinigame = await p.evaluate(() => {
  const e = window.__enc; e.stats.awareness = 50;
  e.kitAward('awareness', -4, { minigame: true }); const half = e.stats.awareness === 48;
  e.kitAward('awareness', -4); const whole = e.stats.awareness === 44;          // not a minigame
  e.kitAward('awareness', 4, { minigame: true }); const gain = e.stats.awareness === 48;   // a gain
  e.stats.wisdom = 50; e.kitAward('wisdom', -6, { minigame: true });
  return half && whole && gain && e.stats.wisdom === 47;
});
await guardAw(50);
r = await runEvent({ kind: 'match', pairs: [{ id: 'a', label: 'a' }, { id: 'b', label: 'b' }],
                     secs: 30, fast: 0, slow: 0.05, wrongCost: 4,
                     penalty: { stat: 'awareness' }, award: { stat: 'awareness', lo: -6, hi: 9 } }, async () => {
  await p.evaluate(() => window.__enc.evDrop('a', 'b'));
  K.guardMatchWrongHalf = (await aw()) === 48;
  /* (24 Dec 2026: the payout goes by the event's own clock, and the whole of it is a tenth of a second long here: on a machine whose calls are quicker than its frames the pairs were down before that had passed, and it paid something between) */
  await p.waitForFunction(() => { const e = window.__enc.kitDebug().event; return !e || e.t > 0.15; }, null, { timeout: 60000, polling: 20 });
  await p.evaluate(() => { window.__enc.evDrop('a', 'a'); window.__enc.evDrop('b', 'b'); });
});
K.guardPayoutHalf = r.full === -6 && r.delta === -3 && (await aw()) === 45;
await guardAw(50);
r = await runEvent({ kind: 'heartbeat', n: 2, bpm: 120, win: 0.2, zone: 1, lead: 0.4,
                     missCost: 4, penalty: { stat: 'awareness' },
                     award: { stat: 'awareness', per: 1, lo: 0, hi: 8 } }, null);
K.guardMissCostHalf = r.band.length === 2 && r.delta === 0 && (await aw()) === 46;
await guardAw(50);
r = await runEvent({ kind: 'sequence', items: [{ label: 'a' }, { label: 'b' }], each: 2, lead: 0.8, zone: 1,
                     penalty: { stat: 'awareness', per: 1 }, award: { stat: 'awareness', per: 1 } },
                   async () => { await tapOnce(); await untilIdx(1); await tapOnce(); });
/* two BROKEN presses, -4 each on the ladder: -2 each paid on the spot, and
   the end nets the FULL ladder against the FULL price, so owes nothing more */
K.guardGradedHalf = r.sum === -8 && r.delta === 0 && (await aw()) === 46;
K.guardConductHalf = await p.evaluate(() => {
  const e = window.__enc, a0 = e.kit.getConduct().a;
  e.kit.conduct({ a: -4, minigame: true }); const half = e.kit.getConduct().a === a0 - 2;
  e.kit.conduct({ a: 2 });                                     // put the card back as it was
  return half && e.kit.getConduct().a === a0;
});
K.guardOffAgain = await p.evaluate(() => {
  const e = window.__enc; e.kit.take('timkp'); e.stats.awareness = 50;
  e.kitAward('awareness', -4, { minigame: true });
  return e.evGuard().guard === 0 && e.stats.awareness === 46 && !e.kit.has('timkp');
});
await mark('bed.choose');
/* v17.6: CHOOSE ONE (kit.choose) and the three Sak Yant. The window opens
   in its own state with one card per item and Confirm asleep; Confirm is
   refused with nothing picked and inside the 0.6 s guard; a pick and a
   confirm answer the Promise with that id and hand back play. Then the
   items themselves: a yant worn cannot be moved out of its box, and each
   guard cuts only its own kind of harm (sanity measured with the amulet
   off, so its ward is not in the sum). */
K.chooseOpens = await p.evaluate(() => {
  const e = window.__enc;
  window.__chose = undefined;
  e.kit.choose(['yanthahtaew', 'yantgaoyord']).then(id => { window.__chose = id; });
  const st = e.chooseState();
  const ok = document.getElementById('choOk');
  const refusedEmpty = e.chooseClose('key') === false;
  e.chooseSel(1);
  const refusedGuard = e.chooseClose('key') === false;
  return e.getState() === 'choose' && st.ids.length === 2
    && document.querySelectorAll('#choList .choCard').length === 2
    && !document.getElementById('choose').classList.contains('hide')
    && refusedEmpty && refusedGuard && !ok.disabled
    && document.querySelector('#choList .choCard.on')?.dataset.i === '1';
});
await p.waitForTimeout(800);
/* v17.6b: Confirm SEALS first — the window stays, in its own state, while
   the effect plays, and only then answers and hands back play */
K.chooseSeals = await p.evaluate(() => {
  const e = window.__enc;
  const ok = e.chooseClose('key') === true;
  const st = e.chooseState();
  return ok && st.sealing === true && e.getState() === 'choose' && window.__chose === undefined
    && document.getElementById('choose').classList.contains('sealing');
});
K.chooseAnswers = await until(() => window.__chose === 'yantgaoyord' && window.__enc.getState() === 'play'
                                    && window.__enc.chooseState().ids === null, 60000).then(() => true, () => false);
K.yantGuards = await p.evaluate(() => {
  const e = window.__enc, k = e.kit;
  const hadAm = k.has('amulet'), wornAm = k.equipped('amulet');
  if (hadAm) k.take('amulet');
  const res = {};
  // Gao Yord (v17.6b): a sudden hit, not a minigame's, is cut by 40 %; a minigame's is not
  k.give('yantgaoyord'); k.equip('yantgaoyord');
  e.stats.sanity = 80; e.kitAward('sanity', -10); res.shock = Math.abs(e.stats.sanity - 74) < 1e-9;
  e.stats.sanity = 80; e.kitAward('sanity', -10, { minigame: true }); res.shockNotMini = e.stats.sanity === 70;
  // fixed: a worn yant does not leave its box
  e.invMove('gear', 'body'); res.fixed = k.equipped('yantgaoyord');
  // Hah Taew Chat Petch: the drain guard reads 0.35, the shock guard is gone with Gao Yord
  k.equip('yanthahtaew'); res.drain = e.guards().drain === 0.35 && e.guards().shock === 0;
  e.stats.sanity = 80; e.kitAward('sanity', -10); res.hahNotShock = e.stats.sanity === 70;
  // Sroi Sangwan: the minigame guard at 0.3
  k.equip('yantsroi'); e.stats.awareness = 50;
  e.kitAward('awareness', -10, { minigame: true }); res.ev = e.guards().ev === 0.3 && Math.abs(e.stats.awareness - 43) < 1e-9;
  for (const y of ['yanthahtaew', 'yantsroi', 'yantgaoyord']) k.take(y);
  if (hadAm) { k.give('amulet'); if (wornAm) k.equip('amulet'); k.urge(null); }
  res.clean = !k.has('yanthahtaew') && !k.has('yantsroi') && !k.has('yantgaoyord') && e.guards().drain === 0;
  e.stats.sanity = 100; e.stats.awareness = 50;
  window.__yg = res;
  return Object.values(res).every(Boolean);
});
if (!K.yantGuards) console.log('yant guards', JSON.stringify(await p.evaluate(() => window.__yg)));
/* v24.0 · S47: PICK — a few plain options in the choose window, compact and swatched; refused with nothing picked and
   inside the guard; a pick and a confirm answer at once (no seal) and hand back play */
K.pickOpens = await p.evaluate(() => {
  const e = window.__enc;
  window.__picked = undefined;
  e.kit.pick([{ id: 'sun', label: 'Sunday', color: '#d9342b' }, { id: 'mon', label: 'Monday', color: '#f2c94c', sub: 'yellow' }],
             { title: 'What day were you born?' }).then(id => { window.__picked = id; });
  const st = e.chooseState(), el = document.getElementById('choose');
  const refusedEmpty = e.chooseClose('key') === false;
  e.chooseSel(1);
  const refusedGuard = e.chooseClose('key') === false;
  return e.getState() === 'choose' && st.ids.length === 2 && el.classList.contains('pick')
    && document.querySelectorAll('#choList .pickSw').length === 2 && refusedEmpty && refusedGuard;
});
await p.waitForTimeout(800);
K.pickAnswers = await p.evaluate(() => {
  const e = window.__enc;
  const ok = e.chooseClose('key') === true;
  return ok && e.chooseState().sealing === false;
}) && await until(() => window.__picked === 'mon' && window.__enc.getState() === 'play'
                       && !document.getElementById('choose').classList.contains('pick'), 30000).then(() => true, () => false);

await mark('bed.ledger');
/* v24.0 · S43: THE LEDGER — a write opens the book in its own state with two lines on the page; a REAL click on the
   FACT line inks it and answers 'fact', hands back play and keeps the entry; the same id again answers at once; the
   entry rides worldState and comes back through applyState */
K.ledgerOpens = await p.evaluate(() => {
  const e = window.__enc;
  window.__led = undefined;
  e.kit.ledger.write('fx1', { page: 'test', title: 'WHAT I SAW', prompt: 'the table',
                              fact: 'The cup was moved along the table.', meaning: 'Someone moved the cup to warn me.',
                              brief: 'Write down what you saw.' }).then(k => { window.__led = k; });
  const st = e.ledgerState();
  return e.getState() === 'ledger' && st.open === true && st.mode === 'write' && st.rects === 2
    && !document.getElementById('ledHint').classList.contains('hide');
});
await until(() => window.__enc.ledgerState().k >= 0.99, 30000).catch(() => {});
await p.waitForTimeout(700);
const ledFact = await p.evaluate(() => { const e = window.__enc, st = e.ledgerState(); const i = st.order.indexOf('fact'); return e.ledgerRectScreen(i); });
K.ledgerRectOnScreen = !!ledFact && ledFact.which === 'fact' && ledFact.x > 0 && ledFact.y > 0;
if (ledFact) await p.mouse.click(ledFact.x, ledFact.y);
K.ledgerWrites = await until(() => window.__led === 'fact' && window.__enc.getState() === 'play', 60000).then(() => true, () => false)
  && await p.evaluate(() => { const en = window.__enc.ledgerState().entries; return en.length === 1 && en[0].kind === 'fact' && en[0].id === 'fx1'; });
K.ledgerOnce = await p.evaluate(async () => {
  const e = window.__enc;
  const k = await e.kit.ledger.write('fx1', { page: 'test', fact: 'a', meaning: 'b' });
  return k === 'fact' && e.getState() === 'play' && e.ledgerState().open === false;
});
K.ledgerSaved = await p.evaluate(() => {
  const e = window.__enc, st = e.worldState();
  const inSave = st.ledger && st.ledger.entries.length === 1 && st.ledger.entries[0].kind === 'fact';
  e.kit.ledger.clear();
  const cleared = e.ledgerState().entries.length === 0;
  e.applyState(st);
  const back = e.ledgerState().entries;
  return inSave && cleared && back.length === 1 && back[0].id === 'fx1';
});
K.ledgerBookDown = await until(() => window.__enc.ledgerState().drawn === false, 30000).then(() => true, () => false);

await mark('bed.rain');
/* v24.0 · S45: RAIN mounts and goes; LIGHTNING lifts the lights it already has and gives them back exactly */
/* (the rain is drawn by the frame: two frames, then look) */
K.rainMounts = await p.evaluate(async () => { const e = window.__enc; e.kit.rain(1); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); const w = e.wxState(); return w.visible && w.k === 1; });
K.lightningLifts = await p.evaluate(() => new Promise(res => {
  const e = window.__enc, h0 = e.wxState().hemi;
  e.kit.lightning({ power: 1, near: 1 });
  let seen = false, lvl = 0, n = 0;
  const f = () => { const w = e.wxState(); if (w.flash && w.hemi > h0 * 1.2) seen = true;
    lvl = Math.max(lvl, e.kit.flashNow());       // (and a chapter can read how bright it is, to light what it painted)
    if (++n > 400) return res(false);
    if (seen && !w.flash) return res(Math.abs(w.hemi - h0) < 1e-6 && lvl > 0.2 && e.kit.flashNow() === 0);
    requestAnimationFrame(f); };
  requestAnimationFrame(f);
}));
K.rainStops = await p.evaluate(async () => { const e = window.__enc; e.kit.rain(0); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); const w = e.wxState(); return !w.visible && w.k === 0; });

await mark('bed.changed');
/* v24.0 · S44: WHAT CHANGED? — a baseline with no tap, a round where one thing changed (a right tap pays awareness, a
   wrong tap costs sanity, each on the spot), a round where nothing changed and nothing is tapped; apply() runs in the
   dark, onPhase reports each phase */
K.changeRounds = await p.evaluate(() => new Promise(res => {
  const e = window.__enc, cam = e.camera;
  cam.updateMatrixWorld(); const m = cam.matrixWorld.elements;
  const P = { x: m[12], y: m[13], z: m[14] }, fl = Math.hypot(m[8], m[10]) || 1, F = { x: -m[8] / fl, z: -m[10] / fl };
  const at = (dx, dy) => ({ x: P.x + F.x * 3 - F.z * dx, y: P.y + dy, z: P.z + F.z * 3 + F.x * dx });   // 3 m ahead, dx to the right
  const A = at(-0.6, 0), Bp = at(0.6, -0.2);
  e.stats.sanity = 90; e.stats.awareness = 50;
  const log = [], applied = [], paid = {};
  let tapped = false;
  /* each tap is paid ON THE SPOT, so each is measured across its own press (the fixture's world may drain sanity over
     the seconds the event runs; a worn amulet takes a hit before sanity does) */
  const charge = () => (e.ward ? (e.ward().charge || 0) : 0);
  e.kit.event({ kind: 'change', lead: 0.2, dark: 0.35, lit: 1.4, hit: 3, falseCost: 3, miss: 1,
    spots: [{ id: 'a', pos: A }, { id: 'b', pos: Bp }], rounds: [[], ['a'], []],
    apply: r => applied.push(r), onPhase: (r, ph) => log.push(r + ph) }).then(r => {
      res(r.right === 1 && r.wrong === 1 && r.missed === 0 && applied.join() === '1,2'
          && log.includes('1lit') && log.includes('2lit') && log[log.length - 1] === '3end'
          && paid.right === 3 && Math.abs(paid.wrong - 3) < 1e-9);
    });
  const tick = () => {
    const c = e.changeState(); if (!c) return;
    if (c.round === 1 && c.phase === 'lit' && !tapped) {   // (both taps in the one frame that sees it lit: a slow box may show it once)
      tapped = true;
      const a0 = e.stats.awareness, s = e.changeSpotScreen(A); e.evPress(s.x, s.y); e.evRelease(); paid.right = e.stats.awareness - a0;
      const s0 = e.stats.sanity, w0 = charge(); e.evPress(8, 8); e.evRelease(); paid.wrong = (s0 - e.stats.sanity) + (w0 - charge());
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}));
await p.evaluate(() => { const e = window.__enc; e.stats.sanity = 100; e.stats.awareness = 50; });
/* v24.0 · S48: A PHONE IN A FILM — its chat shows while the film runs (a message from them, then his own sent) and is
   gone when the film ends */
K.phoneInFilm = await p.evaluate(() => { const e = window.__enc; window.__phDone = null; window.__phSeen = 0;
  const ok = e.kit.film('phone', { onDone: () => { window.__phDone = true; } });
  const f = () => { const ph = e.filmPhoneState(); if (ph && ph.shown) window.__phSeen = Math.max(window.__phSeen, ph.msgs); if (!window.__phDone) requestAnimationFrame(f); };
  requestAnimationFrame(f);
  return ok; })
  && await until(() => window.__phDone === true && window.__enc.getState() === 'play', 60000).then(() => true, () => false)
  && await p.evaluate(() => window.__phSeen >= 1 && window.__enc.filmPhoneState().shown === false);
/* v33.0 · THE HUNDRED-AND-FIRST AND HUNDRED-AND-SECOND SEAMS — a film's TITLES (api.title) and CREDITS (api.roll). Before
   the fixture's `titles` film both layers are hidden (absent: nothing drawn, as before); in it the title's words are its
   own, made as text, shown and faded in (at full strength at least once), then gone at their end; the roll's rows are
   its own and RISE (the inner block's place moves up as the film's clock runs); after the film both are hidden again */
K.titlesAbsent = await p.evaluate(() => { const T = document.getElementById('cineTitle'), R = document.getElementById('credRoll');
  return !!T && !!R && T.classList.contains('hide') && R.classList.contains('hide'); });
K.titlesInFilm = await p.evaluate(() => { const e = window.__enc, T = document.getElementById('cineTitle'), R = document.getElementById('credRoll');
  window.__tiDone = null; window.__ti = { tShown: 0, tFull: 0, tWords: '', tMarkup: 0, tGoneAtEnd: 0, rShown: 0, rWords: '', rYs: [], rBefore: 0 };
  const ok = e.kit.film('titles', { onDone: () => { window.__tiDone = true; } });
  const f = () => { const t = e.cine.active() ? e.cine.t() : -1, F = window.__ti;
    if (t >= 0) {
      if (!T.classList.contains('hide')) { F.tShown++; F.tWords = [...T.children].map(d => d.className + ':' + d.textContent).join('|');
        if (T.querySelector('b, i, script, span')) F.tMarkup++;
        if ([...T.children].some(d => +d.style.opacity > 0.97)) F.tFull++; }
      if (t > 1.85 && t < 1.95 && !T.classList.contains('hide')) F.tGoneAtEnd = -99;
      if (!R.classList.contains('hide')) { F.rShown++; const inn = R.firstElementChild; F.rWords = inn ? [...inn.children].map(d => d.className + ':' + d.textContent).join('|') : '';
        const m = inn && /translateY\(([-0-9.]+)px\)/.exec(inn.style.transform || ''); if (m) F.rYs.push([t, +m[1]]); }
      if (t < 1.85 && !R.classList.contains('hide')) F.rBefore++; }
    if (!window.__tiDone) requestAnimationFrame(f); };
  requestAnimationFrame(f);
  return ok; })
  && await until(() => window.__tiDone === true && window.__enc.getState() === 'play', 60000).then(() => true, () => false)
  && await p.evaluate(() => { const F = window.__ti, T = document.getElementById('cineTitle'), R = document.getElementById('credRoll');
    const ys = F.rYs, rises = ys.length >= 2 && ys.every((y, i) => i === 0 || y[1] <= ys[i - 1][1] + 0.01) && ys[ys.length - 1][1] < ys[0][1] - 20;
    console.log('titles', JSON.stringify({ tShown: F.tShown, tFull: F.tFull, tWords: F.tWords, tGoneAtEnd: F.tGoneAtEnd, rShown: F.rShown, rWords: F.rWords, n: ys.length, y0: ys[0], y1: ys[ys.length - 1], rBefore: F.rBefore }));
    return F.tShown >= 2 && F.tFull >= 1 && F.tMarkup === 0 && F.tWords === 'ctMain:The fixture|ctSub:A film with titles'
      && F.tGoneAtEnd >= 0 && F.rShown >= 2 && F.rBefore === 0 && rises
      && F.rWords === 'crTitle:The fixture|crGap:|crHead:The people|crText:Nobody at all'
      && T.classList.contains('hide') && R.classList.contains('hide'); });
/* v25.5: THE FORTY-THIRD SEAM — a film's fade in a colour. The fixture's `flash` film lays a white over the screen, takes
   it off, then fades to half black: the fade's element is white while the white stands (at full strength at least
   once), and the black's own colour whenever a plain fade stands and after the film; and a film with no coloured fade
   (the phone's, just above) never moved the colour at all */
K.fadeColour = await p.evaluate(() => { const e = window.__enc, el = document.getElementById('cineFade'); window.__fcDone = null;
  window.__fc = { white: 0, whiteWrong: 0, black: 0, blackWrong: 0, inline0: el.style.background };
  const ok = e.kit.film('flash', { onDone: () => { window.__fcDone = true; } });
  const f = () => { const cs = getComputedStyle(el), op = +cs.opacity, bg = cs.backgroundColor, t = e.cine.active() ? e.cine.t() : -1, F = window.__fc;
    if (t > 0.75 && t < 1.45) { if (bg === 'rgb(255, 255, 255)' && op > 0.95) F.white++; else F.whiteWrong++; }
    if (t > 2.6 && t < 3.3 && op > 0.02) { if (bg === 'rgb(0, 0, 0)') F.black++; else F.blackWrong++; }
    if (!window.__fcDone) requestAnimationFrame(f); };
  requestAnimationFrame(f);
  return ok; })
  && await until(() => window.__fcDone === true && window.__enc.getState() === 'play', 60000).then(() => true, () => false)
  && await p.evaluate(() => { const F = window.__fc, el = document.getElementById('cineFade');
    return F.inline0 === '' && F.white >= 1 && F.whiteWrong === 0 && F.black >= 1 && F.blackWrong === 0
      && el.style.background === '' && getComputedStyle(el).backgroundColor === 'rgb(0, 0, 0)'; });
/* v31.0 · THE FIFTY-SIXTH SEAM's `cine` (R24, episode 5 chapter 3's push): a glow at the edges held WITHOUT it is never shown
   in a film, as it never was (the check that the flag discriminates); held WITH it, it is shown through the film; the
   reset takes the flag off (stakesClearedByReset) */
for (const [name, cineOn] of [['edgeCineOff', false], ['edgeCineOn', true]]) {
  K[name] = await p.evaluate((cineOn) => { const e = window.__enc, el = document.getElementById('edgeGlow'); window.__ecDone = null; window.__ec = { cine: 0, shown: 0 };
    e.kit.edge({ color: [160, 10, 6], k: 0.9, secs: 0.01, cine: cineOn });
    const ok = e.kit.film('lay', { onDone: () => { window.__ecDone = true; e.kit.fade(0, 0.3); } });
    const f = () => { if (e.getState() === 'cine') { window.__ec.cine++; if (!el.classList.contains('hide')) window.__ec.shown++; } if (!window.__ecDone) requestAnimationFrame(f); };
    requestAnimationFrame(f); return ok; }, cineOn)
    && await until(() => window.__ecDone === true && window.__enc.getState() === 'play', 60000).then(() => true, () => false)
    && await p.evaluate((cineOn) => { const C = window.__ec, e = window.__enc; e.kit.edge(null); console.log('edgeCine', JSON.stringify({ cineOn, C, cineFlag: e.stakes().edge.cine }));
      return C.cine >= 3 && (cineOn ? C.shown >= C.cine - 2 : C.shown === 0); }, cineOn);
  await until(() => document.getElementById('edgeGlow').classList.contains('hide') && window.__enc.stakes().edge.k === 0, 20000).catch(() => {});
}
/* v33.0 · THE HUNDRED-AND-SIXTH SEAM · the after-image in a film (Chad's R105 of the finale: "Why not have some motion blur when she falls"): asked for WITHOUT `cine`
   it is never drawn in a film, as it never was; WITH it (and a trail) it is drawn on the film's frames; let go, nothing of it is left. And THE HUNDRED-AND-FIFTH: a thrown word in a film,
   refused without `cine`, thrown with it, in its red */
for (const [name, cineOn] of [['smearCineOff', false], ['smearCineOn', true]]) {
  K[name] = await p.evaluate((cineOn) => { const e = window.__enc; window.__smDone = null; window.__sm = { cine: 0, d0: e.cold().smear.drawn, d1: 0, pop: null, red: 0 };
    e.kit.smear(0.8, cineOn ? { secs: 0, cine: true, trail: 0.3 } : { secs: 0 });
    const ok = e.kit.film('lay', { onDone: () => { window.__sm.d1 = e.cold().smear.drawn; window.__smDone = true; e.kit.smear(0, { secs: 0 }); e.kit.fade(0, 0.3); } });
    window.__sm.d0 = e.cold().smear.drawn;
    const f = () => { if (e.getState() === 'cine') { window.__sm.cine++; if (window.__sm.cine === 1) window.__sm.pop = e.kit.pop('test', { screen: { sx: 0.5, sy: 0.4 }, secs: 2, tone: 'red', cine: cineOn });
        if (document.querySelector('#popLayer .popW.red')) window.__sm.red++; } if (!window.__smDone) requestAnimationFrame(f); };
    requestAnimationFrame(f); return ok; }, cineOn)
    && await until(() => window.__smDone === true && window.__enc.getState() === 'play', 60000).then(() => true, () => false)
    && await p.evaluate((cineOn) => { const C = window.__sm; console.log('smearCine', JSON.stringify({ cineOn, C }));
      /* (22 Dec 2026: a word that is taken answers with its NUMBER, as kit.pop always has, never `true`: this asked for `true` and was false from the day it was written,
         build 153, while the word stood in its red on every frame; tools/probes/fxsmear.mjs prints the counts) */
      return C.cine >= 3 && (cineOn ? C.d1 - C.d0 >= 2 && typeof C.pop === 'number' && C.pop > 0 && C.red >= 1 : C.d1 === C.d0 && C.pop === false && C.red === 0); }, cineOn);
  await until(() => !window.__enc.cold().smear.tex, 20000).catch(() => {});
}
/* v35.0 · THE HUNDRED-AND-TWENTY-FIFTH SEAM · MOTION BLUR ON WHOEVER IS THROWN (Chad's R299: "For the scenes where zavier is thrown back or anyone is thrown back, you should apply motion blur for cinematic effect"). A film that says nothing of it, and one that says other things but not that: nothing is drawn, read or
   made. With a row (`blur`): while its seconds run the lens's own way is drawn out, and somebody (the drum) apart from the place; outside them nothing; when it is over nothing of it is left. And in play, kit.streak: for as long as it was asked, and no longer. No fault of the graphics chip either way */
for (const [name, how] of [['streakAbsent', null], ['streakUnsaid', {}], ['streakOn', { blur: [[2.0, 3.2, { k: 2, who: 'drum' }]] }]]) {
  K[name] = await p.evaluate(async (how) => { const e = window.__enc, C = e.chapter, had = C.filmLife, S = e.streak.S, gap = S.gap, frame = () => new Promise(r => requestAnimationFrame(r)); S.gap = 9;
    if (how) C.filmLife = { life: how.blur ? { blur: how.blur.map(([a, b, o]) => [a, b, Object.assign({}, o, { who: [s => s.drum] })]) } : { hand: 0.4 } }; else delete C.filmLife;
    try { const d0 = S.drawn, m0 = S.moved, on = [], ok = e.kit.film('life'); if (!ok) return false; let n = 0; for (const T = performance.now(); performance.now() - T < 60000;) { await frame(); if (e.getState() === 'play' && n) break; if (e.getState() !== 'cine') continue; n++; on.push([e.cine.active() ? e.cine.t() : -1, S.on, S.drawn - d0]); }
      for (let i = 0; i < 4; i++) await frame(); const early = on.filter(q => q[0] >= 0 && q[0] < 1.7), late = on.filter(q => q[0] > 3.5), r = { n, drawn: S.drawn - d0, moved: S.moved - m0, early: early.some(q => q[1]), late: late.some(q => q[1]), after: S.on, ok: S.ok, err: S.err }; console.log('streak', JSON.stringify({ how: !!(how && how.blur), r }));
      return n > 6 && S.ok && !S.err && !S.on && (how && how.blur ? r.drawn >= 2 && r.moved >= 2 && !r.early && !r.late : r.drawn === 0 && r.moved === 0 && !on.some(q => q[1])); }
    finally { S.gap = gap; if (had === undefined) delete C.filmLife; else C.filmLife = had; } }, how);
}
K.streakPlay = await p.evaluate(async () => { const e = window.__enc, S = e.streak.S, gap = S.gap, frame = () => new Promise(r => requestAnimationFrame(r)), d = e.stage.drum, x = d.position.x; S.gap = 9;
  try { const d0 = S.drawn, m0 = S.moved; e.kit.streak({ on: d, k: 1, secs: 1.5 }); for (const T = performance.now(); performance.now() - T < 1300;) { d.position.x += 0.05; await frame(); } const r = { drawn: S.drawn - d0, moved: S.moved - m0, on: S.on }; for (const T = performance.now(); performance.now() - T < 1500 || S.on;) { await frame(); if (performance.now() - T > 20000) break; }
    const d1 = S.drawn; await frame(); await frame(); r.after = S.on; r.still = S.drawn - d1; console.log('streakPlay', JSON.stringify(r)); return r.drawn >= 1 && r.moved >= 1 && !r.after && r.still === 0 && S.ok; } finally { S.gap = gap; d.position.x = x; e.kit.streak(null); } });
/* v35.0 · THE HUNDRED-AND-TWENTY-SIXTH SEAM · WHAT A SECOND CORE IS STILL AT IS AWAITED AS A FILE IS (ctx.loadBeside). Unasked, nothing of it was ever counted; asked, one more is in flight until the promise is settled, whichever way it is, and none after; the promise is handed back, and a curtain that is up waits for it past the
   six quiet seconds after which it takes nothing for an answer */
K.besideAbsent = await p.evaluate(() => !window.__enc.loads().log.some(l => l.kind === 'beside'));
K.besideOn = await p.evaluate(async () => { const e = window.__enc, S = e.stage, of = () => e.loads().log.filter(l => l.kind === 'beside'), n0 = e.loads().pending, turn = () => new Promise(r => setTimeout(r, 20)); let go, no; const A = new Promise(r => { go = r; }), B = new Promise((_, r) => { no = r; });
  const back = S.loadBeside('a sheet', A) === A && S.loadBeside('a face', B) === B, two = e.loads().pending - n0, open = of().filter(l => !l.t1).length; go(7); await turn(); const one = e.loads().pending - n0; no(new Error('lost')); await turn(); const none = e.loads().pending - n0; console.log('beside', JSON.stringify({ back, two, open, one, none, log: of() }));
  return back && two === 2 && open === 2 && one === 1 && none === 0 && of().length === 2 && of().every(l => l.t1 > 0 && !l.err); });
/* v28.0 · THE SEVENTY-THIRD SEAM — a film laid at its first instant (`layFirst`). Asked for with it, the fixture's `lay`
   film's first track (the drum turned to 0.9) stands the moment kit.film returns; asked for without it, the drum stands
   as play left it until the film's first frame is drawn (absent = unchanged: the check that it discriminates); each
   film gives the drum back at its end */
K.layFirstOff = await p.evaluate(() => { const e = window.__enc, d = e.stage.drum; d.rotation.y = 0; window.__lfDone = null;
  const ok = e.kit.film('lay', { onDone: () => { window.__lfDone = true; e.kit.fade(0, 0.3); } });
  return ok && d.rotation.y === 0; })
  && await until(() => window.__lfDone === true && window.__enc.getState() === 'play', 60000).then(() => true, () => false)
  && await p.evaluate(() => window.__enc.stage.drum.rotation.y === 0);
K.layFirstOn = await p.evaluate(() => { const e = window.__enc, d = e.stage.drum; d.rotation.y = 0; window.__lfDone = null;
  const ok = e.kit.film('lay', { layFirst: true, onDone: () => { window.__lfDone = true; e.kit.fade(0, 0.3); } });
  return ok && Math.abs(d.rotation.y - 0.9) < 1e-6; })
  && await until(() => window.__lfDone === true && window.__enc.getState() === 'play', 60000).then(() => true, () => false)
  && await p.evaluate(() => window.__enc.stage.drum.rotation.y === 0);
/* v24.0 · S46: A CHAPTER'S OWN KIT — the fixture plants a stand of two kinds of its own (a cone, a post) through the
   engine's plantTrees; it lands with one instanced mesh a kind, every spot planted (one marked `always`) */
K.kitStand = await until(() => { const k = window.__enc.stage.kitStandInfo && window.__enc.stage.kitStandInfo(); return !!k && k.parts === 2; }, 60000).then(() => true, () => false)
  && await p.evaluate(() => { const k = window.__enc.stage.kitStandInfo(); return k.planted === 3 && k.inst === 3 && k.kinds === 'cone,post'; });
await mark('bed.gallery');
/* v21.10: THE TWENTY-NINTH SEAM — kit.gallery. It opens in a state of its own on
   the first page not yet read, refuses a turn inside its guard, counts a page
   READ only after it has stood on screen (wall time), turns by a real click on
   the arrow and by real keys, says NEXT until every page is read and then
   CONTINUE, answers the Promise with seenAll true and hands back play; opened
   again with two pages read it starts on the third, and (v21.30) Esc closes
   nothing early — the window stays and says why, and there is no X; a probe's
   close answers seenAll false and the reading so far; opened with every page
   read it is already done, and at its very end Esc is Close gallery. A picture is drawn from its own bytes (an episode-3
   portrait, on the hosted build the suite drives). */
const GAL_PAGES = [
  { id: 'ga', name: 'First master', aka: 'Aka one', plaque: 'Plaque one', lived: '1900 – 1980', era: 'Era one', temple: 'Temple one',
    known: ['Known a', 'Known b', 'Known c'], story: ['Story one, first paragraph.', 'Story one, second.'],
    images: [{ key: 'mstr_lptimpray', mime: 'image/jpeg' }, { key: 'mstr_lptimbench', mime: 'image/jpeg' }] },
  { id: 'gb', name: 'Second master', lived: '1800 – 1880', known: ['Known d'], story: 'Story two.',
    images: [{ key: 'mstr_lpthuad', mime: 'image/png', own: true }] },
  { id: 'gc', name: 'Third master', story: 'Story three, with no picture at all.' },
];
/* (v21.26: the same pages under their own ids, the third with a story too long to stand on the screen — it cannot count
   until it is scrolled, so "Esc closes it early" no longer races the page counting on a loaded box) */
const GAL_LONG = Array.from({ length: 14 }, (_, k) => `Paragraph ${k + 1} of a story long enough to scroll: the words run on past the foot of the column, line after line, so the end of it is somewhere below.`);
const ESC_PAGES = GAL_PAGES.map(q => ({ ...q, id: 'e' + q.id, ...(q.id === 'gc' ? { story: GAL_LONG } : {}) }));
K.galleryOpens = await p.evaluate((pages) => {
  const e = window.__enc;
  window.__gal = undefined;
  /* (v21.26: when page 1 counts is stamped in the page, so a loaded box cannot make it look early — v21.27: from BEFORE
     the window opens: the 1.2 s runs from inside kit.gallery, and stamped after it the work of opening came off the
     measure, leaving 50 ms of margin on a loaded box) */
  window.__galRead0 = null;
  const tOpen = performance.now();
  e.kit.gallery({ pages, label: 'Probe gallery' }).then(r => { window.__gal = r; });
  const iv = setInterval(() => {
    const s0 = e.galleryState();
    if (s0.seen.includes(0)) { window.__galRead0 = performance.now() - tOpen; clearInterval(iv); }
    else if (!s0.open) clearInterval(iv);
  }, 20);
  const st = e.galleryState();
  e.galleryGo(1);                                              // inside the guard: refused
  const held = e.galleryState().i === 0;
  return e.getState() === 'gallery' && st.open && st.n === 3 && st.i === 0 && !st.done && held
    && e.kit.galleryOpen() === true
    && !document.getElementById('gallery').classList.contains('hide')
    && document.querySelectorAll('#galThumbs .galThumb').length === 3
    && document.getElementById('galName').textContent === 'First master'
    && document.querySelectorAll('#galPips button').length === 2
    && document.getElementById('galGo').textContent === 'Next';
}, GAL_PAGES);
/* a page is not read at once, and is read after it has stood (v21.26: measured in the page — it counts no sooner than
   GAL_DWELL after the window opened; a separate round trip read it as "already read" on a loaded box) */
/* (v21.27: and until the page's own watcher has written WHEN — polling `seen` alone could see the page count before
   the 20 ms watcher did, and read the stamp as null: a pass reported as a fail, the stamp 2568 ms a moment later) */
K.galleryReadsOne = await until(() => window.__enc.galleryState().seen.includes(0) && window.__galRead0 != null, 30000).then(() => true, () => false);
K.galleryNotAtOnce = await p.evaluate(() => window.__galRead0 != null && window.__galRead0 >= 750);   // (v21.30: GAL_DWELL 800, was 1200)
if (!K.galleryNotAtOnce) console.log('gallery not at once', await p.evaluate(() => window.__galRead0));
K.galleryPicture = await until(() => {
  const cv = document.getElementById('galImg'); if (!cv || !cv.width) return false;
  const g = cv.getContext('2d'), d = g.getImageData(cv.width >> 1, cv.height >> 1, 1, 1).data;
  return cv.width > 60 && d[3] === 255;                        // the photograph is drawn, opaque
}, 30000).then(() => true, () => false);
await p.waitForTimeout(500);                                   // past the guard, certainly
await p.click('#galNext');                                     // a real click on the arrow
K.galleryClickTurns = await until(() => window.__enc.galleryState().i === 1, 15000).then(() => true, () => false);
K.galleryReadsTwo = await until(() => window.__enc.galleryState().seen.includes(1), 30000).then(() => true, () => false);
await p.keyboard.press('End');                                 // a real key: the last page
K.galleryKeyTurns = await until(() => window.__enc.galleryState().i === 2, 15000).then(() => true, () => false);
K.galleryDone = await until(() => {
  const st = window.__enc.galleryState();
  return st.done && st.seen.length === 3 && document.getElementById('galBox').classList.contains('done')
    && document.getElementById('galGo').textContent === 'Close gallery' && document.getElementById('galGo').classList.contains('fin');
}, 30000).then(() => true, () => false);
await p.waitForTimeout(900);                                   // (v21.23: the close is not taken in the 0.8 s after the last page counts)
await p.keyboard.press('Enter');                               // Close gallery (v21.25: it was CONTINUE)
K.galleryAnswers = await until(() => window.__gal && window.__enc.getState() === 'play' && !window.__enc.galleryState().open, 30000)
  .then(() => p.evaluate(() => window.__gal.seenAll === true && window.__gal.seen.join() === 'ga,gb,gc'), () => false);
await p.waitForTimeout(800);                                   // (v21.23: the window does not reopen within 0.6 s of a close)
K.galleryResumes = await p.evaluate((pages) => {
  const e = window.__enc;
  window.__gal = undefined;
  e.kit.gallery({ pages, seen: ['ega', 'egb'] }).then(r => { window.__gal = r; });
  const st = e.galleryState();
  return st.open && st.i === 2 && st.seen.length === 2 && !st.done;
}, ESC_PAGES);
await p.waitForTimeout(600);
/* v21.30 · Esc CLOSES NOTHING EARLY (Chad: "do not allow the player to close the window, remove the X button ... they
   must finish the entire experience and read everything, before they can close at the very end"): pressed with a page
   still unread the window stays and its hint says why — and the X is not there at all. (The probe's own close then
   answers the reading so far, as a chapter torn down in the middle of the gallery would be answered) */
await p.keyboard.press('Escape');
await p.waitForTimeout(1200);
K.galleryEscStays = await p.evaluate(() => window.__gal === undefined && window.__enc.getState() === 'gallery' && window.__enc.kit.galleryOpen()
  && /closes at the end/.test(document.getElementById('galHint').textContent));
K.galleryNoX = await p.evaluate(() => !document.getElementById('galX') && !document.querySelector('#gallery .galX'));
if (!K.galleryEscStays) console.log('gallery esc', JSON.stringify(await p.evaluate(() => ({ gal: window.__gal, st: window.__enc.getState(), hint: document.getElementById('galHint').textContent }))));
await p.evaluate(() => window.__enc.galleryClose('x'));
K.galleryProbeCloseAnswers = await until(() => window.__gal && window.__enc.getState() === 'play', 30000)
  .then(() => p.evaluate(() => window.__gal.seenAll === false && window.__gal.seen.join() === 'ega,egb'), () => false);
await p.waitForTimeout(800);
/* v21.25: every page read, it opens DONE on the first page — and NEXT is still NEXT there (not the close), the
   next page by name; two presses inside one turn turn once; the close is only on the last page */
K.galleryAllReadOpensDone = await p.evaluate((pages) => {
  const e = window.__enc;
  window.__gal = undefined;
  e.kit.gallery({ pages, seen: ['ga', 'gb', 'gc'] }).then(r => { window.__gal = r; });
  const st = e.galleryState();
  return st.open && st.done && st.i === 0 && document.getElementById('galGo').textContent === 'Next'
    && document.getElementById('galEndN').textContent === 'Second master' && !st.next.close && !st.next.locked;
}, GAL_PAGES);
await p.waitForTimeout(600);
/* two presses inside one turn, both in ONE task: on a box drawing a frame a second, two real clicks 120 ms apart land
   a second or more apart (each waits for the button to hold still over two frames), past GAL_TURN, and the second
   rightly turns again — so the gap itself is pressed here, and a real click turns the next page */
await p.evaluate(() => { const g = document.getElementById('galGo'); g.click(); g.click(); });
await p.waitForTimeout(250);
K.galleryOneTurnAtATime = await p.evaluate(() => window.__enc.galleryState().i === 1 && window.__enc.galleryState().open);
await p.waitForTimeout(600);
await p.click('#galGo');
K.galleryCloseOnlyOnLast = await until(() => {
  const st = window.__enc.galleryState(), go = document.getElementById('galGo');
  return st.open && st.i === 2 && go.textContent === 'Close gallery' && go.classList.contains('fin') && st.next.close;
}, 15000).then(() => true, () => false);
if (!K.galleryOneTurnAtATime || !K.galleryCloseOnlyOnLast) console.log('gallery turns', JSON.stringify(await p.evaluate(() => window.__enc.galleryState())));
await p.waitForTimeout(600);
/* v21.30: at the very end — the last page, every story read — Esc is Close gallery, as Enter is (the X that closed it
   here until v21.30 is gone). (A window a failed check above already closed is not pressed: the check fails, the run
   goes on) */
const endOpen = await p.evaluate(() => window.__enc.kit.galleryOpen());
if (endOpen) await p.keyboard.press('Escape');
K.galleryEscAtEndCloses = endOpen && await until(() => window.__gal && window.__enc.getState() === 'play', 30000)
  .then(() => p.evaluate(() => window.__gal.seenAll === true && !window.__enc.kit.galleryOpen()), () => false);
if (!K.galleryEscAtEndCloses) await p.evaluate(() => window.__enc.galleryClose('x')).catch(() => {});
/* v21.25 · NEXT IS ALWAYS THE NEXT PAGE (Chad: "if i accidentally moved to the next monk and moved back to the previous
   one, the next button [went] to the next monk after the next ... if i already finished all monks and went back to an
   earlier one, the button below becomes continue, and ends the whole window"). Page 1 visited and read, back to page 0:
   NEXT opens page 1, never 2. Every page read and back on page 0: NEXT, not the close, and it opens page 1. */
await p.waitForTimeout(800);
await p.evaluate((pages) => { window.__gal = undefined; window.__enc.kit.gallery({ pages, label: 'Order' }).then(r => { window.__gal = r; }); }, GAL_PAGES);
await until(() => window.__enc.galleryState().seen.includes(0), 30000).catch(() => {});
await p.waitForTimeout(550);
await p.click('#galNext');                                     // on to page 1 ...
await until(() => window.__enc.galleryState().seen.includes(1), 30000).catch(() => {});
await p.waitForTimeout(550);
await p.click('#galPrev');                                     // ... and back
await until(() => window.__enc.galleryState().i === 0, 15000).catch(() => {});
const ord0 = await p.evaluate(() => ({ go: document.getElementById('galGo').textContent, end: document.getElementById('galEndN').textContent }));
await p.waitForTimeout(550);
await p.click('#galGo');
K.galleryNextNeverSkips = await until(() => window.__enc.galleryState().i === 1, 15000).then(() => true, () => false)
  && ord0.go === 'Next' && ord0.end === 'Second master';
await p.waitForTimeout(550);
await p.click('#galGo');                                       // page 2, the last
await until(() => window.__enc.galleryState().done, 30000).catch(() => {});
await p.waitForTimeout(950);
await p.click('#galPrev'); await p.waitForTimeout(550); await p.click('#galPrev');
await until(() => window.__enc.galleryState().i === 0, 15000).catch(() => {});
const ord1 = await p.evaluate(() => ({ go: document.getElementById('galGo').textContent, fin: document.getElementById('galGo').classList.contains('fin'),
                                      end: document.getElementById('galEndN').textContent, done: window.__enc.galleryState().done }));
await p.waitForTimeout(550);
await p.click('#galGo');
K.galleryDoneStillNext = await until(() => window.__enc.galleryState().i === 1 && window.__enc.galleryState().open, 15000).then(() => true, () => false)
  && ord1.done && ord1.go === 'Next' && !ord1.fin && ord1.end === 'Second master';
if (!K.galleryNextNeverSkips || !K.galleryDoneStillNext) console.log('gallery order', JSON.stringify({ ord0, ord1, st: await p.evaluate(() => window.__enc.galleryState()) }));
await p.evaluate(() => window.__enc.galleryClose('x'));
await until(() => window.__enc.getState() === 'play' && !window.__enc.kit.galleryOpen(), 30000).catch(() => {});
/* v21.23: THE GALLERY'S WHEEL (Chad: "when i tried on desktop and mouse scroll to the bottom, it immediately jumped to
   the bottom of the next page"). On pages whose stories scroll: a spin from the top stops at the END of the story and
   turns nothing; a fresh pull from the end turns ONCE, to the page NEXT would open, and that page opens at its TOP —
   the rest of the spin never reaches it; a spin over the portrait scrolls the story; one sideways swipe turns one page;
   the end mark names where it leads. Every burst is dispatched in ONE synchronous task, so no stall on a loaded box
   can split a spin into two gestures; the quiet between bursts is a wait, and a stall only lengthens it. Where the
   window lets an event through, the browser's own scroll is applied by hand (an untrusted event does not scroll). */
const LONG = Array.from({ length: 14 }, (_, k) => `Paragraph ${k + 1} of a story long enough to scroll: the words run on past the foot of the column, line after line, so the end of it is somewhere below.`);
const WHEEL_PAGES = [
  { id: 'wa', name: 'Wheel one', story: LONG },
  { id: 'wb', name: 'Wheel two', story: LONG },
  { id: 'wc', name: 'Wheel three', story: LONG },
];
/* v21.25 · A STORY IS READ, NOT SCROLLED PAST (Chad: "i dont want players to just mindlessly and quickly scroll through
   all the stories or to spam next, or spam flip"). A long story spun to its end at once is NOT read: its reading
   cursor climbs at the reading pace and no faster; while it does, every way forward is refused — NEXT, the end mark,
   the → arrow and key, End, a digit, a later thumbnail, the wheel's pull, a sideways swipe on the wheel, a finger's
   swipe — and ← round to the last page too, and each says why; Esc still closes the window. */
await p.waitForTimeout(800);
await p.evaluate((pages) => { window.__gal = undefined; window.__enc.kit.gallery({ pages, label: 'Lock' }).then(r => { window.__gal = r; }); }, WHEEL_PAGES);
await p.waitForTimeout(900);                                    // past the guard
const L = await p.evaluate(async () => {
  const E = window.__enc, sleep = ms => new Promise(r => setTimeout(r, ms)), G = () => E.galleryState();
  const sc = () => { const rt = document.getElementById('galRight'); return getComputedStyle(rt).display === 'contents' ? document.getElementById('galPage') : rt; };
  const story = document.getElementById('galStory');
  const wheel = (el, n, dy, dx = 0) => {
    for (let k = 0; k < n; k++) {
      const r = el.getBoundingClientRect();
      const ev = new WheelEvent('wheel', { deltaY: dy, deltaX: dx, bubbles: true, cancelable: true, clientX: r.left + 5, clientY: r.top + 5 });
      el.dispatchEvent(ev);
      if (!ev.defaultPrevented && dy) { const s = sc(); if (s.contains(el) && !s.classList.contains('hold')) s.scrollTop += dy; }
    }
  };
  const out = {};
  wheel(story, 60, 100);                                       // spun straight to the end
  await sleep(1500);
  const a = G(), c1 = a.cur;
  out.atEnd = sc().scrollTop >= sc().scrollHeight - sc().clientHeight - 2;
  out.notRead = a.i === 0 && a.seen.length === 0 && a.next.locked && !a.next.close;
  out.shown = document.getElementById('galGo').classList.contains('locked') && document.getElementById('galEnd').classList.contains('locked');
  out.cursorPaced = c1 > 0.02 && c1 < 0.9 && a.words > 150;
  const tries = {};
  const stays = async (name, fn) => { await sleep(560); fn(); await sleep(150); tries[name] = G().i === 0; };
  await stays('next', () => document.getElementById('galGo').click());
  out.nopeSays = /fills up as you read/i.test(document.getElementById('galHint').textContent) && !document.getElementById('galHint').classList.contains('gone');
  await stays('endMark', () => document.getElementById('galEndGo').click());
  await stays('arrow', () => document.getElementById('galNext').click());
  const kd = code => document.dispatchEvent(new KeyboardEvent('keydown', { code, bubbles: true, cancelable: true }));
  await stays('keyRight', () => kd('ArrowRight'));
  await stays('keyEnd', () => kd('End'));
  await stays('digit', () => kd('Digit3'));
  await stays('enter', () => kd('Enter'));
  await stays('thumb', () => document.querySelector('#galThumbs .galThumb[data-i="1"]').click());
  out.nopeOnThumb = document.querySelector('#galThumbs .galThumb[data-i="1"]').classList.contains('nope');   // v21.26: the one pressed shakes
  await stays('pull', async () => { wheel(story, 8, 100); });
  await sleep(400);
  await stays('wheelSide', () => wheel(story, 30, 0, 12));
  /* v21.27: a sideways swipe that did not turn leaves the wheel free — the story scrolls back up at once (v21.26 locked
     every wheel event for 0.7 s and more after it, turned or not) */
  out.sideFree = (() => {
    const r = story.getBoundingClientRect();
    const up = new WheelEvent('wheel', { deltaY: -100, bubbles: true, cancelable: true, clientX: r.left + 5, clientY: r.top + 5 });
    story.dispatchEvent(up);
    return !up.defaultPrevented;
  })();
  await sleep(400);
  const body = document.getElementById('galBody');
  const pe = (type, id, x) => body.dispatchEvent(new PointerEvent(type, { pointerId: id, pointerType: 'touch', isPrimary: true,
    clientX: x, clientY: 300, bubbles: true, cancelable: true }));
  await stays('swipe', () => { pe('pointerdown', 9, 600); pe('pointermove', 9, 480); pe('pointermove', 9, 330); pe('pointerup', 9, 330); });
  await stays('backStops', () => document.getElementById('galPrev').click());   // ← on the first page (v21.26: it stops; it went round)
  out.tries = tries;
  out.allRefused = Object.values(tries).every(Boolean);
  out.thumbLocked = document.querySelector('#galThumbs .galThumb[data-i="2"]').classList.contains('locked');
  const c2 = G().cur;
  out.cursorClimbs = c2 > c1;
  out.curEnd = c2;
  return out;
});
Object.assign(INPAGE, L);
K.galleryLongNotReadAtOnce = !!(L.atEnd && L.notRead && L.shown && L.cursorPaced);
K.galleryLockedRefusesAll = !!(L.allRefused && L.cursorClimbs && L.thumbLocked);
K.galleryRefusedSwipeFreesWheel = !!L.sideFree;
K.galleryLockedSaysWhy = !!L.nopeSays;
if (!K.galleryLongNotReadAtOnce || !K.galleryLockedRefusesAll || !K.galleryLockedSaysWhy) console.log('gallery lock', JSON.stringify(L));
await p.keyboard.press('Escape');                               // v21.30: and Esc does not let him out early
await p.waitForTimeout(900);
K.galleryLockedEscStays = await p.evaluate(() => window.__gal === undefined && window.__enc.getState() === 'gallery' && window.__enc.kit.galleryOpen());
await p.evaluate(() => window.__enc.galleryClose('x'));         // (the probe's own close: the reading so far, none)
K.galleryLockedProbeAnswers = await until(() => window.__gal && window.__enc.getState() === 'play', 30000)
  .then(() => p.evaluate(() => window.__gal.seenAll === false && window.__gal.seen.length === 0), () => false);
K.galleryNopeOnPressed = !!L.nopeOnThumb;
/* v21.26: a window closed by accident and opened again finds the page's reading where it was (it went back to 0) */
await p.waitForTimeout(800);
K.galleryReadingKept = await p.evaluate((pages) => {
  window.__enc.kit.gallery({ pages, label: 'Lock again' });
  const st = window.__enc.galleryState();
  return st.open && st.i === 0 && st.cur >= 0.02;
}, WHEEL_PAGES).then(ok => ok && L.curEnd > 0.02);
if (!K.galleryReadingKept) console.log('gallery reading kept', JSON.stringify({ curEnd: L.curEnd, st: await p.evaluate(() => window.__enc.galleryState()) }));
await p.waitForTimeout(600);
await p.evaluate(() => window.__enc.galleryClose('x'));
await until(() => window.__enc.getState() === 'play' && !window.__enc.kit.galleryOpen(), 30000).catch(() => {});
await p.waitForTimeout(800);
/* (the wheel's own mechanics below, on pages already read — the reading is proved above) */
await p.evaluate((pages) => { window.__gal = undefined; window.__enc.kit.gallery({ pages, label: 'Wheel', seen: ['wa', 'wb', 'wc'] }).then(r => { window.__gal = r; }); }, WHEEL_PAGES);
await p.waitForTimeout(900);                                    // past the guard
const W = await p.evaluate(async () => {
  const E = window.__enc, sleep = ms => new Promise(r => setTimeout(r, ms));
  const sc = () => { const pg = document.getElementById('galPage'); return getComputedStyle(pg).overflowY === 'auto' ? pg : document.getElementById('galRight'); };
  const burst = (el, n, dy, dx = 0) => {
    for (let k = 0; k < n; k++) {
      const r = el.getBoundingClientRect();
      const ev = new WheelEvent('wheel', { deltaY: dy, deltaX: dx, bubbles: true, cancelable: true, clientX: r.left + 5, clientY: r.top + 5 });
      el.dispatchEvent(ev);
      /* (the browser's own scroll, as a real one does it: not when cancelled, and never on a held column — v21.23's
         hold makes it unscrollable, which is what stops even an uncancellable event) */
      if (!ev.defaultPrevented && dy) { const s = sc(); if (s.contains(el) && !s.classList.contains('hold')) s.scrollTop += dy; }
    }
  };
  const st = () => ({ i: E.galleryState().i, top: Math.round(sc().scrollTop), max: sc().scrollHeight - sc().clientHeight });
  const out = {};
  out.scrolls = st().max > 300;
  burst(document.getElementById('galStory'), 40, 100);          // a fast spin, on well past the end
  await sleep(500);
  const s1 = st(); out.spinStopsAtEnd = s1.i === 0 && s1.top >= s1.max - 2;
  out.endNames = document.getElementById('galEndN')?.textContent === 'Wheel two';
  burst(document.getElementById('galStory'), 8, 100);           // a fresh pull from the end
  out.holdOnTurn = sc().classList.contains('hold');             // (v21.23: the new page held while the spin goes on)
  await sleep(1100);
  const s2 = st(); out.pullTurnsOnce = s2.i === 1; out.newPageAtTop = s2.top === 0;
  /* (and given back once the wheel is quiet — by the window's own frame, the first drawn after the quiet: polled, since
     on a loaded box a frame can come later than any fixed wait's margin, and a fixed wait is then a coin toss — v8.7) */
  for (const tq = performance.now(); sc().classList.contains('hold') && performance.now() - tq < 8000; ) await sleep(100);
  out.holdReleased = !sc().classList.contains('hold');
  burst(document.getElementById('galImg'), 3, 100);             // a spin over the portrait: the story scrolls
  await sleep(500);
  const s3 = st(); out.portraitScrolls = s3.i === 1 && s3.top === 300;
  await sleep(500);
  burst(document.getElementById('galStory'), 30, 0, 12);        // one sideways swipe
  await sleep(1100);
  out.swipeTurnsOne = st().i === 2;
  /* a held key's repeats turn nothing (held, → ran the pages round at the keyboard's repeat rate); a press does */
  const kd = (code, repeat) => document.dispatchEvent(new KeyboardEvent('keydown', { code, repeat, bubbles: true, cancelable: true }));
  const i0 = st().i;
  kd('ArrowLeft', true); kd('ArrowLeft', true); kd('ArrowLeft', true);
  out.repeatTurnsNothing = st().i === i0;
  kd('ArrowLeft', false);
  out.pressTurns = st().i === (i0 + 2) % 3;
  await sleep(700);                                             // (v21.25: one turn at a time — past GAL_TURN)
  /* touch: a second finger is a pinch, never a swipe; a swipe the system took over (pointercancel) turns nothing; a
     swipe lifted turns one page, and leaves the page unshifted */
  const body = document.getElementById('galBody');
  const pe = (type, id, x) => body.dispatchEvent(new PointerEvent(type, { pointerId: id, pointerType: 'touch', isPrimary: id === 1,
    clientX: x, clientY: 300, bubbles: true, cancelable: true }));
  const i1 = st().i;
  pe('pointerdown', 1, 400); pe('pointerdown', 2, 520); pe('pointermove', 2, 420); pe('pointermove', 2, 260);
  pe('pointerup', 2, 260); pe('pointerup', 1, 400);
  out.pinchTurnsNothing = st().i === i1;
  pe('pointerdown', 3, 600); pe('pointermove', 3, 480); pe('pointermove', 3, 330); pe('pointercancel', 3, 330);
  out.cancelTurnsNothing = st().i === i1;
  pe('pointerdown', 4, 600); pe('pointermove', 4, 480); pe('pointermove', 4, 330); pe('pointerup', 4, 330);
  out.swipeLiftedTurns = st().i === (i1 + 1) % 3;
  const pg = document.getElementById('galPage');
  out.swipeLeavesNoShift = !pg.classList.contains('drag') && !pg.style.transform;
  return out;
});
Object.assign(INPAGE, W);
K.galleryWheelScrolls = W.scrolls;
K.galleryWheelStopsAtEnd = W.spinStopsAtEnd;
K.galleryWheelEndNames = W.endNames;
K.galleryWheelPullOnce = W.pullTurnsOnce;
K.galleryWheelNewPageTop = W.newPageAtTop;
K.galleryWheelHold = !!(W.holdOnTurn && W.holdReleased);
K.galleryWheelPortrait = W.portraitScrolls;
K.galleryWheelSwipeOne = W.swipeTurnsOne;
K.galleryKeyRepeatTurnsNothing = W.repeatTurnsNothing && W.pressTurns;
K.galleryPinchTurnsNothing = W.pinchTurnsNothing;
K.gallerySwipeCancelTurnsNothing = W.cancelTurnsNothing;
K.gallerySwipeTurnsOne = W.swipeLiftedTurns && W.swipeLeavesNoShift;
if (!Object.values(W).every(Boolean)) console.log('gallery wheel', JSON.stringify(W));
await p.evaluate(() => window.__enc.galleryClose('x'));       // (the X's own path: play again, as the film below needs)
await until(() => window.__enc.getState() === 'play' && !window.__enc.kit.galleryOpen(), 30000).catch(() => {});
await p.waitForTimeout(500);
/* v21.26: THE ARROWS STOP AT THE ENDS — every page read, on the last page → stays (the way on is Close gallery; it went
   round to the first master), and on the first page ← stays */
await p.evaluate(() => { if (window.__enc.kit.galleryOpen()) window.__enc.galleryClose('x'); });
await until(() => window.__enc.getState() === 'play' && !window.__enc.kit.galleryOpen(), 30000).catch(() => {});
await p.waitForTimeout(800);
/* (v21.27: in braces — returned, the window's own promise was the evaluate's answer, and it waits for the window to
   CLOSE: the run hung here for good, since only the next step closes it) */
await p.evaluate((pages) => { window.__enc.kit.gallery({ pages, label: 'Ends', seen: pages.map(q => q.id), start: 2 }); }, WHEEL_PAGES);
await p.waitForTimeout(900);
await p.keyboard.press('ArrowRight');
await p.waitForTimeout(700);
const endR = await p.evaluate(() => ({ i: window.__enc.galleryState().i, go: document.getElementById('galGo').textContent, nextLocked: document.getElementById('galNext').classList.contains('locked') }));
await p.keyboard.press('Home');
await until(() => window.__enc.galleryState().i === 0, 15000).catch(() => {});
await p.waitForTimeout(700);
await p.keyboard.press('ArrowLeft');
await p.waitForTimeout(700);
const endL = await p.evaluate(() => ({ i: window.__enc.galleryState().i, prevLocked: document.getElementById('galPrev').classList.contains('locked') }));
K.galleryArrowsStopAtEnds = endR.i === 2 && endR.go === 'Close gallery' && endR.nextLocked && endL.i === 0 && endL.prevLocked;
if (!K.galleryArrowsStopAtEnds) console.log('gallery ends', JSON.stringify({ endR, endL }));
await p.evaluate(() => window.__enc.galleryClose('x'));
await until(() => window.__enc.getState() === 'play' && !window.__enc.kit.galleryOpen(), 30000).catch(() => {});
/* v21.27: ONE NOTCH NEVER TURNS. A page whose last line came on screen since the last frame counts INSIDE the wheel
   event, and is pulled on like any other — two notches, then the rest of the spin held. v21.26 read the lock as of the
   last frame and pressed NEXT to say why, and NEXT, counting the page, turned it on the one notch with nothing to hold
   the spin. Opened and spun in ONE task, with no frame between (a busy wait past the page's 0.8 s — 1.2 until v21.30), so a loaded box
   cannot change what is tested. */
await p.waitForTimeout(800);
const NOTCH_PAGES = [
  { id: 'na', name: 'Notch one', story: 'A short story.' },
  { id: 'nb', name: 'Notch two', story: 'A short story.' },
  { id: 'nc', name: 'Notch three', story: 'A short story.' },
];
const N = await p.evaluate((pages) => {
  const E = window.__enc;
  E.kit.gallery({ pages, label: 'Notch' });
  const story = document.getElementById('galStory');
  const notch = () => {
    const r = story.getBoundingClientRect();
    const ev = new WheelEvent('wheel', { deltaY: 100, bubbles: true, cancelable: true, clientX: r.left + 5, clientY: r.top + 5 });
    story.dispatchEvent(ev); return ev.defaultPrevented;
  };
  const s0 = E.galleryState(), before = { open: s0.open, i: s0.i, seen: s0.seen.length };
  const t0 = performance.now(); while (performance.now() - t0 < 1500) { /* no frame runs */ }
  notch();
  const one = E.galleryState();
  notch();
  const two = E.galleryState();
  const third = notch();
  const held = ['galPage', 'galRight'].some(id => document.getElementById(id).classList.contains('hold'));
  return { before, oneI: one.i, oneSeen: one.seen.includes(0), twoI: two.i, held, third };
}, NOTCH_PAGES);
K.galleryWheelNotchNoTurn = N.before.open && N.before.i === 0 && N.before.seen === 0 && N.oneI === 0 && N.oneSeen
  && N.twoI === 1 && N.held && N.third;
if (!K.galleryWheelNotchNoTurn) console.log('gallery notch', JSON.stringify(N));
await p.waitForTimeout(800);
await p.evaluate(() => window.__enc.galleryClose('x'));
await until(() => window.__enc.getState() === 'play' && !window.__enc.kit.galleryOpen(), 30000).catch(() => {});
await mark('bed.captions');
/* v21.30: THE THIRTIETH SEAM — kit.captions. Two lines, each in its own window of wall time: the first up at once with
   its words and its meaning under them, then the second; null takes it down. (Windows of seconds, not tenths: on a box
   drawing a frame a second a tenth-of-a-second window is never painted at all) */
await p.evaluate(() => window.__enc.kit.captions([{ at: 0, end: 6, text: 'Line one', sub: 'Meaning one' }, { at: 8, end: 16, text: 'Line two', sub: 'Meaning two' }]));
K.captionFirst = await until(() => { const el = document.getElementById('caption');
  return el.classList.contains('on') && el.querySelector('.capMain').textContent === 'Line one' && el.querySelector('.capSub').textContent === 'Meaning one'
    && getComputedStyle(el).display !== 'none'; }, 15000).then(() => true, () => false);
K.captionSecond = await until(() => { const el = document.getElementById('caption');
  return el.classList.contains('on') && el.querySelector('.capMain').textContent === 'Line two' && el.querySelector('.capSub').textContent === 'Meaning two'; }, 30000)
  .then(() => true, () => false);
/* v24.24: a NEW list set while the old list's entry 0 is still up shows ITS words (the painter compared only the index,
   so the old words stayed — episode 4 chapter 1's back-to-back lines). Windows of seconds, for a slow box */
await p.evaluate(() => window.__enc.kit.captions([{ at: 0, end: 20, text: 'List A' }]));
K.captionListA = await until(() => document.getElementById('caption').querySelector('.capMain').textContent === 'List A'
  && document.getElementById('caption').classList.contains('on'), 15000).then(() => true, () => false);
await p.evaluate(() => window.__enc.kit.captions([{ at: 0, end: 20, text: 'List B' }]));
K.captionListReplaced = await until(() => document.getElementById('caption').querySelector('.capMain').textContent === 'List B'
  && document.getElementById('caption').classList.contains('on'), 15000).then(() => true, () => false);
await p.evaluate(() => window.__enc.kit.captions(null));
K.captionCleared = await until(() => !document.getElementById('caption').classList.contains('on') && window.__enc.kit.captionNow() === null, 15000)
  .then(() => true, () => false);
await mark('bed.said');
/* v35.0: THE HUNDRED-AND-TWENTIETH SEAM, `captions` / kit.said (Chad's R258: "does not overwrite or draw on top of some episodes that do already have words on screen"). The fixture declares nothing: with the game muted and words there to be had, a line said shows nothing and nothing is asked. Declared: a line said where nobody hears it
   shows its pieces one after the other, who says it under each, and goes; the chapter's own words take its place whole, are not taken down by it nor it by theirs being taken down, and nothing is written over them, nor for half a second after they are gone; a line that begins as they are cut off, or as their last words are going, comes then; a
   minigame's window takes the words away and lets none come; in a film they stand, clear of the drawn phone, and go with the film. (A line HEARD in play shows nothing: that needs a voice, tools/hud/saidtest.mjs, every line of every chapter) */
const capNow = () => p.evaluate(() => { const el = document.getElementById('caption'); return el.classList.contains('on') ? el.querySelector('.capMain').textContent + (el.querySelector('.capSub').classList.contains('hide') ? '' : ' // ' + el.querySelector('.capSub').textContent) : ''; });
const capIs = (t, ms = 20000) => p.waitForFunction((t) => { const el = document.getElementById('caption'); return t === '' ? !el.classList.contains('on') : el.classList.contains('on') && el.querySelector('.capMain').textContent === t; }, t, { timeout: ms }).then(() => true, () => false);
const SW = { a: ['Somebody', 9, 0, 'The first piece,', 4.5, 'and the second.'], b: ['Somebody else', 90, 0, 'A line that goes on and on, long enough for a phone to show it on two rows of its own.'] };
K.saidAbsent = await p.evaluate(async (SW) => { const E = window.__enc, n = E.said().log.length; window.__saidMuted = document.getElementById('mute').classList.contains('muted'); E.said().words.chtest = SW; E.setMuted(true); E.kit.said('a'); E.kit.said('b'); await window.__clk.frames(3);
  return E.chapter.captions === undefined && !E.said().asked.includes('chtest') && E.said().log.length === n && !document.getElementById('caption').classList.contains('on'); }, SW);
await p.evaluate(() => { const E = window.__enc; E.chapter.captions = 'films'; E.kit.said('a'); });
K.saidPieces = await capIs('The first piece,') && (await capNow()).endsWith(' // Somebody') && await capIs('and the second.') && await capIs('');
await p.evaluate(() => { const E = window.__enc; E.setMuted(false); E.kit.said('b'); });      // (the sound on, and no voice of that name sounding: it never landed)
K.saidNeverLanded = await capIs(SW.b[3]);
K.saidOwnWins = await p.evaluate(() => { window.__enc.kit.captions(null); return window.__enc.said().now === 'b'; }) && await p.evaluate(() => { const E = window.__enc; E.kit.captions([{ at: 0, end: 60, text: 'Its own' }, { at: 61, end: 62, text: 'And more' }]); return E.said().show('b') === false; }) && await capIs('Its own')
  && await p.evaluate(() => { window.__enc.kit.captions(null); return true; }) && await capIs('');
await p.waitForTimeout(700);
K.saidAfterCut = await p.evaluate(() => { window.__enc.kit.captions([{ at: 0, end: 60, text: 'Its own again' }]); return true; }) && await capIs('Its own again') && await p.evaluate(() => { const E = window.__enc, el = document.getElementById('caption'); E.kit.captions(null); return E.said().show('b') === true && E.said().now === '' && el.querySelector('.capMain').textContent !== 'A line that goes on and on, long enough for a phone to show it on two rows of its own.'; }) && await capIs(SW.b[3]);
await p.evaluate(() => { window.__enc.said().clear(); });
K.saidAfterOwn = await p.evaluate(() => { window.__enc.kit.captions([{ at: 0, end: 4, text: 'Its last words' }]); return true; }) && await capIs('Its last words') && await p.evaluate(() => { const E = window.__enc; return E.said().show('b') === false; });      // (asked too soon: they have more than a moment to stand)
await p.waitForTimeout(2700);
K.saidAfterOwn = K.saidAfterOwn && await p.evaluate(() => { const E = window.__enc, el = document.getElementById('caption'); return E.said().show('b') === true && el.querySelector('.capMain').textContent === 'Its last words'; }) && await capIs(SW.b[3]);
K.saidUnderWindow = await p.evaluate(() => { window.__saidEv = window.__enc.kit.event({ kind: 'tap', secs: 60 }); return true; }) && await until(() => window.__enc.kit.eventActive(), 20000).then(() => true, () => false) && await capIs('') && await p.evaluate(() => { const E = window.__enc, r = E.said().show('b'); E.kit.abortEvent(); return r === false; });
await until(() => !window.__enc.kit.eventActive(), 20000).catch(() => {});
K.saidFilm = await p.evaluate(() => window.__enc.kit.film('phone')) && await until(() => window.__enc.cine.active(), 20000).then(() => true, () => false) && await p.evaluate(async () => { const E = window.__enc; E.cine.seek(3.1); await window.__clk.frames(2); return E.said().show('b'); }) && await capIs(SW.b[3])
  && await p.evaluate(async () => { await window.__clk.frames(3); const q = document.getElementById('caption').getBoundingClientRect(), f = document.getElementById('filmPhone').getBoundingClientRect(); window.__saidBoxes = [q, f].map(r => [r.left, r.top, r.right, r.bottom].map(Math.round)); return f.width > 50 && q.width > 50 && q.left >= 0 && (q.right <= f.left || q.left >= f.right || q.top >= f.bottom || q.bottom <= f.top); });
if (!K.saidFilm) console.log('said in a film', JSON.stringify(await p.evaluate(() => [window.__saidBoxes, window.__enc.said().log.slice(-3), window.__enc.getState()])));
await p.evaluate(() => window.__enc.cine.skip());
K.saidGoneWithFilm = await until(() => window.__enc.getState() === 'play', 20000).then(() => true, () => false) && await capIs('');
K.saidGivenBack = await p.evaluate(() => { const E = window.__enc; E.said().clear(); delete E.chapter.captions; delete E.said().words.chtest; E.setMuted(!!window.__saidMuted); return !E.said().now; });
await mark('bed.film');
/* v21.0: THE TWENTY-SIXTH SEAM — kit.film. From play, a declared film runs
   (state cine, the HUD hidden); at its end the state is PLAY again, no card;
   the black it ended on is the kit's, the chapter's onDone ran under it and
   put the player where it said; and a kit.fade lifts it. Then again, SKIPPED
   past the 3.0 s mark: the same hand-back. */
const filmGo = () => p.evaluate(() => {
  const e = window.__enc;
  window.__filmDone = null;
  const at = { x: e.yaw.position.x + 1.5, z: e.yaw.position.z - 1.0 };
  window.__filmAt = at;
  const ok = e.kit.film('probe', { onDone: (r) => {
    e.yaw.position.x = at.x; e.yaw.position.z = at.z;
    window.__filmDone = { st: e.getState(), fade: e.kit.getFade(), skipped: !!r.skipped };
    e.kit.fade(0, 0.3);
  } });
  return ok && e.getState() === 'cine' && document.getElementById('hud').classList.contains('hide')
    && e.kit.filmPlaying() === 'probe';
});
const filmBack = (skipped) => until(() => window.__filmDone && window.__enc.getState() === 'play', 60000).then(() => p.evaluate((sk) => {
  const e = window.__enc, d = window.__filmDone, at = window.__filmAt;
  return d.st === 'play' && d.fade > 0.9 && d.skipped === sk && e.kit.filmPlaying() === null
    && Math.abs(e.yaw.position.x - at.x) < 1e-6 && Math.abs(e.yaw.position.z - at.z) < 1e-6
    && !document.getElementById('hud').classList.contains('hide')
    && e.handsRoot.visible === true;          // v21.1: the film hid them; play always shows them
}, skipped), () => false);
const posFilm0 = await p.evaluate(() => ({ x: window.__enc.yaw.position.x, z: window.__enc.yaw.position.z }));
K.filmFromPlay = await filmGo();
K.filmBackToPlay = await filmBack(false);
K.filmFadeLifts = await until(() => window.__enc.kit.getFade() < 0.02, 30000).then(() => true, () => false);
await p.evaluate(() => window.__enc.kit.vision(true));   // v27.0: Spirit Vision open as the film begins, so its close is seen
K.filmSkip = await filmGo();
K.visionClosedByFilm = await p.evaluate(() => { const v = window.__enc.vision(); return v.decl === true && v.on === false && v.r === 0 && v.dir === 0 && !document.body.classList.contains('visionOn'); });
if (K.filmSkip) {
  /* a DECLARED film is refused while the game is not in play (here: another
     film is running) — the 'nope' check below only proves an undeclared key */
  K.filmRefusedOutOfPlay = await p.evaluate(() => { const e = window.__enc; return e.getState() === 'cine' && e.kit.film('probe') === false; });
  await until(() => window.__enc.cine.t() > 3.05, 60000).catch(() => {});
  await p.evaluate(() => window.__enc.cine.skip());
  K.filmSkip = await filmBack(true);
}
K.filmRefusedUndeclared = await p.evaluate(() => window.__enc.kit.film('nope') === false);
await until(() => window.__enc.kit.getFade() < 0.02, 30000).catch(() => {});
await p.evaluate((q) => { const e = window.__enc; e.yaw.position.x = q.x; e.yaw.position.z = q.z; }, posFilm0);
await mark('bed.focus');
/* v21.0: FOCUS, GRADED (opt-in) — a thing noticed at once is a high band; a
   tap on nothing is BROKEN and costs the penalty stat THERE AND THEN; a
   briefing with no demo of its own shows the kind's picture, 'spot' */
/* the miss is priced in AWARENESS here, which nothing but a minigame guard
   touches (none is worn by now) — sanity would be soaked by the amulet's ward */
const awG = await p.evaluate(() => { window.__enc.stats.awareness = 40; return 40; });
/* (24 Dec 2026: red on the live build three runs of four on a crowded machine, for one reason in two shapes. The tap on nothing was sent before a frame had put the second light in its place, and the event lets such a press go by (it says why, main.js 'focus'): two drawn frames are waited for now. And "at once" was half a second to a
   second and a half of the event's clock, less than four words between this file and a slow page take: it has times of its own here, ten times the game's) */
r = await runEvent({ kind: 'focus', graded: true, targets: [{ sx: 0.5, sy: 0.5, label: 'here' }, { sx: 0.5, sy: 0.5 }], each: 30, react: [5.5, 8.5, 12, 16],
                     missCost: 3, penalty: { stat: 'awareness' }, award: { stat: 'sanity', per: 1, hi: 6 } },
                   async () => {
  await untilDot();
  K.focusLabel = await p.evaluate(() => document.querySelector('#evDot .dlab').textContent === 'here'
    && document.getElementById('evDot').classList.contains('graded'));
  await tapOnce();                                                            // at the centre, at once: a high band
  await untilIdx(1); await untilDot(); await p.evaluate(() => window.__clk.frames(2));
  await p.evaluate(() => { window.__enc.evPress(5, 5); window.__enc.evRelease(); });   // the corner: nothing there
  await untilIdx(1);
  await p.evaluate(() => { window.__enc.evPress(); window.__enc.evRelease(); });
});
K.focusGraded = r.kind === 'focus' && r.band.length >= 2 && r.band[0] >= 1 && r.band.includes(-4);
K.focusMissCosts = await p.evaluate((a0) => Math.abs(window.__enc.stats.awareness - (a0 - 3)) < 1e-9, awG);
if (!K.focusGraded || !K.focusMissCosts) console.log('focus graded parts:', JSON.stringify(r), 'awareness', await p.evaluate(() => window.__enc.stats.awareness), 'from', awG);
/* v21.1: a graded light the player never turns to still expires — out of
   sight for `lost` seconds running it is MISSED, as if its ring had closed
   (the event used to wait for ever). Both lights stand behind the lens */
const behind = await p.evaluate(() => { const e = window.__enc, ry = e.yaw.rotation.y;
  return { x: e.yaw.position.x + Math.sin(ry) * 6, y: 1.2, z: e.yaw.position.z + Math.cos(ry) * 6 }; });
r = await runEvent({ kind: 'focus', graded: true, targets: [behind, behind], each: 3, lost: 1.0,
                     missCost: 0, penalty: { stat: 'awareness' }, award: { stat: 'sanity', per: 1, hi: 6 } });
K.focusUnseenExpires = r.kind === 'focus' && Array.isArray(r.band) && r.band.length === 2 && r.band.every(b => b === -4);
if (!K.focusUnseenExpires) console.log('unseen focus', JSON.stringify(r));
/* (the briefing is put up on the event's FIRST FRAME, not by kit.event, so
   wait for it — and read what is drawn: the class AND its pieces shown) */
await p.evaluate(() => { window.__enc.kit.event({ kind: 'focus', brief: 'probe', targets: [{ sx: 0.5, sy: 0.5 }] }); });
K.focusSpotDemo = await until(() => { const d = window.__enc.kitDebug(); return !!(d.event && d.event.briefing); }, 30000)
  .then(() => p.evaluate(() => {
    const dm = document.getElementById('evDemo');
    return dm.className === 'spot' && getComputedStyle(dm).display !== 'none'
      && getComputedStyle(dm.querySelector('.dspot')).display !== 'none'
      && getComputedStyle(dm.querySelector('.dret')).display === 'none';
  }), () => false);
await p.evaluate(() => window.__enc.kit.abortEvent());
await mark('bed.steady');
/* v21.2: A STEADY LIGHT (opt-in, e3c3's STAY PRESENT). Until its target says
   ready() nothing is shown and nothing runs — no life, no charge, however long
   it waits; once ready it comes on with its flash ('pop'), and a tap scores a
   band; a light never made ready is skipped after `waitMax`, NOT charged */
await p.evaluate(() => { window.__rdy = false; window.__enc.stats.awareness = 40; });
r = await runEvent({ kind: 'focus', graded: true, steady: true, readyTag: '__rdy', targets: [{ sx: 0.5, sy: 0.5, label: 'still' }], each: 2,
                     gap: 0, waitMax: 60, missCost: 3, penalty: { stat: 'awareness' }, award: { stat: 'sanity', per: 1, hi: 6 } },
                   async () => {
  await untilT(2.5);                                                      // past a whole life: had it run, it would be MISSED now
  K.focusSteadyWaits = await p.evaluate(() => { const d = window.__enc.kitDebug().event, s = window.__enc.evState();
    return !!d && document.getElementById('evDot').classList.contains('hide') && s.idx === 0 && s.band.length === 0 && s.placed === false; });
  await p.evaluate(() => { window.__rdy = true; });
  await untilDot();
  K.focusSteadyPops = await p.evaluate(() => { const c = document.getElementById('evDot').classList;
    return c.contains('pop') && c.contains('steady') && c.contains('graded') && document.querySelector('#evDot .dlab').textContent === 'still'; });
  await tapOnce();
});
K.focusSteadyHit = r.kind === 'focus' && r.band.length === 1 && r.band[0] >= 1;
if (!K.focusSteadyHit) console.log('steady focus', JSON.stringify(r));
await p.evaluate(() => { window.__never = false; });
r = await runEvent({ kind: 'focus', graded: true, steady: true, readyTag: '__never', targets: [{ sx: 0.5, sy: 0.5 }], each: 2,
                     waitMax: 1.5, missCost: 3, penalty: { stat: 'awareness' }, award: { stat: 'sanity', per: 1, hi: 6 } });
K.focusSteadyNeverFree = r.kind === 'focus' && r.band.length === 0 && await p.evaluate(() => Math.abs(window.__enc.stats.awareness - 40) < 1e-9);
K.focusSteadyLookGoes = await p.evaluate(() => !document.getElementById('evDot').classList.contains('steady'));
/* ---------------------------------------------------------------- v23.0 · S37–S41
   The hands-on kinds and the poses, for episode 3 chapter 5 — each by REAL pointer events on the overlay (v18.3: a
   minigame probe drives the real input path), and the keys by the real keyboard. */
const ptr = (type, x, y, o = {}) => p.evaluate(([type, x, y, o]) => {
  document.getElementById('event').dispatchEvent(new PointerEvent(type, { pointerType: o.pt || 'touch', pointerId: o.id || 11,
    isPrimary: true, clientX: x, clientY: y, bubbles: true, cancelable: true }));
}, [type, x, y, o]);
const evd = () => p.evaluate(() => window.__enc.kitDebug().event);
const untilEv = (fn, arg, ms = 30000) => p.waitForFunction(fn, arg, { timeout: ms, polling: 50 }).then(() => true, () => false);
const evGone = () => !window.__enc.kitDebug().event;
const siAt = n => { const d = window.__enc.kitDebug().event; return !d || d.si >= n; };
/* a twist: a finger round the point (cx, cy) at radius 120 px, `turns` of a circle in 15° moves, either way; `fast`
   puts every move in one task (no time between them, so the care is spoilt) */
const twist = (cx, cy, turns, dir = 1, fast = false) => p.evaluate(([cx, cy, turns, dir, fast]) => new Promise(done => {
  const host = document.getElementById('event');
  const fire = (type, a) => host.dispatchEvent(new PointerEvent(type, { pointerType: 'touch', pointerId: 11, isPrimary: true,
    clientX: cx + 120 * Math.cos(a), clientY: cy + 120 * Math.sin(a), bubbles: true, cancelable: true }));
  const n = Math.ceil(turns * 24) + 2; let i = 0;
  fire('pointerdown', 0);
  if (fast) { for (i = 1; i <= n; i++) fire('pointermove', dir * i * Math.PI / 12); fire('pointerup', dir * n * Math.PI / 12); return done(); }
  const f = () => { i++; fire('pointermove', dir * i * Math.PI / 12); if (i >= n) { fire('pointerup', dir * i * Math.PI / 12); done(); } else setTimeout(f, 40); };
  setTimeout(f, 40);
}), [cx, cy, turns, dir, fast]);
const C = await p.evaluate(() => ({ x: innerWidth * 0.5, y: innerHeight * 0.5, w: innerWidth, h: innerHeight }));
await p.evaluate(() => { window.__steps = []; window.__foam = 0; });
await mark('bed.craft');
/* S37 · CRAFT: five steps in order — a twist, a slide down, two taps, a hold, a flick — each by a finger */
r = await runEvent({ kind: 'craft', at: { sx: 0.5, sy: 0.5 }, fast: 720, minR: 40,
                     steps: [{ g: 'twist', turns: 1 }, { g: 'slide', dir: 'down', len: 0.2 }, { g: 'tap', n: 2 }, { g: 'hold', secs: 0.4 }, { g: 'swipe', dir: 'side', dist: 0.2 }],
                     stepTag: '__steps' }, async () => {
  /* the hint is drawn AT the prop, with the step's own class */
  K.craftHint = await p.waitForFunction(([cx, cy]) => { const el = document.getElementById('evCraft');
    if (!el || el.classList.contains('hide') || el.className.indexOf('g-twist') < 0) return false;
    const m = /translate\(([-\d.]+)px, ([-\d.]+)px\)/.exec(el.style.transform || ''); return !!m && Math.abs(+m[1] - cx) < 2 && Math.abs(+m[2] - cy) < 2; },
    [C.x, C.y], { timeout: 20000, polling: 100 }).then(() => true, () => false);
  await twist(C.x, C.y, 1.15, 1);
  K.craftTwist = await untilEv(siAt, 1);
  // a slide the WRONG way does nothing
  await ptr('pointerdown', C.x, C.y); await ptr('pointermove', C.x, C.y - 200); await ptr('pointerup', C.x, C.y - 200);
  K.craftSlideWrongWay = (await evd()).si === 1 && (await evd()).sk === 0;
  await ptr('pointerdown', C.x, C.y); for (let k = 1; k <= 5; k++) await ptr('pointermove', C.x, C.y + 45 * k); await ptr('pointerup', C.x, C.y + 225);
  K.craftSlide = await untilEv(siAt, 2);
  await ptr('pointerdown', C.x, C.y); await ptr('pointerup', C.x, C.y);
  K.craftTapOne = (await evd()).si === 2;
  await ptr('pointerdown', C.x, C.y); await ptr('pointerup', C.x, C.y);
  K.craftTap = await untilEv(siAt, 3);
  await ptr('pointerdown', C.x, C.y);
  K.craftHold = await untilEv(siAt, 4);
  await ptr('pointerup', C.x, C.y);
  // a flick needs its SPEED: a slow drag begins again from where it is; a quick one completes it
  K.craftSwipeNeedsSpeed = await p.evaluate(([cx, cy, w]) => new Promise(done => {
    const host = document.getElementById('event');
    const fire = (type, x) => host.dispatchEvent(new PointerEvent(type, { pointerType: 'touch', pointerId: 11, isPrimary: true, clientX: x, clientY: cy, bubbles: true, cancelable: true }));
    fire('pointerdown', cx - 150);
    setTimeout(() => { fire('pointermove', cx - 150 + w * 0.3); const slow = window.__enc.kitDebug().event.si === 4; fire('pointerup', cx - 150 + w * 0.3); done(slow); }, 900);
  }), [C.x, C.y, C.w]);
  await p.evaluate(([cx, cy, w]) => {
    const host = document.getElementById('event');
    const fire = (type, x) => host.dispatchEvent(new PointerEvent(type, { pointerType: 'touch', pointerId: 11, isPrimary: true, clientX: x, clientY: cy, bubbles: true, cancelable: true }));
    fire('pointerdown', cx - 150); fire('pointermove', cx - 150 + w * 0.3); fire('pointerup', cx - 150 + w * 0.3);
  }, [C.x, C.y, C.w]);
});
K.craftDone = r.kind === 'craft' && r.ok === true && r.care === true
  && await p.evaluate(() => JSON.stringify(window.__steps) === '[0,1,2,3,4]');
/* the twist counts EITHER way, and too fast spoils the care (the cap foams over) */
r = await runEvent({ kind: 'craft', at: { sx: 0.5, sy: 0.5 }, steps: [{ g: 'twist', turns: 0.6 }], foamTag: '__foam' }, async () => {
  await twist(C.x, C.y, 0.75, -1, true);
});
K.craftTwistOtherWay = r.ok === true;
K.craftTooFastFoams = r.care === false && await p.evaluate(() => window.__foam >= 1);
/* keys: E held turns a twist; a press taps */
r = await runEvent({ kind: 'craft', at: { sx: 0.5, sy: 0.5 }, keyRate: 720, steps: [{ g: 'twist', turns: 0.5 }, { g: 'tap', n: 1 }] }, async () => {
  await p.keyboard.down('KeyE');
  await untilEv(siAt, 1);
  await p.keyboard.up('KeyE');
  await p.keyboard.press('Space');
});
K.craftKeys = r.ok === true;
await mark('bed.yield');
/* S38 · YIELD: a held finger fills it; let go, it waits; held again, it is full */
r = await runEvent({ kind: 'yield', fill: 1.2, at: { sx: 0.5, sy: 0.5 } }, async () => {
  K.yieldRing = await p.evaluate(() => !document.getElementById('evYield').classList.contains('hide'));
  await ptr('pointerdown', C.x, C.y);
  await untilEv(() => { const d = window.__enc.kitDebug().event; return !d || d.yk >= 0.3; });
  await ptr('pointerup', C.x, C.y);
  const a = (await evd()).yk; await p.waitForTimeout(1500); const d = await evd();
  K.yieldPauses = !!d && Math.abs(d.yk - a) < 1e-6;
  await ptr('pointerdown', C.x, C.y);
  await untilEv(evGone, null, 30000);
  await ptr('pointerup', C.x, C.y);
});
K.yieldFills = r.kind === 'yield' && r.ok === true;
r = await runEvent({ kind: 'yield', fill: 0.4, auto: true, autoAfter: 0.3 }, null);           // nobody touches it: it lets go by itself
K.yieldAuto = r.ok === true;
r = await runEvent({ kind: 'yield', fill: 0.4 }, async () => { await p.keyboard.down('KeyE'); await untilEv(evGone, null, 30000); await p.keyboard.up('KeyE'); });
K.yieldKey = r.ok === true;
r = await runEvent({ kind: 'yield', fill: 0.4 }, async () => { await ptr('pointerdown', C.x, C.y, { pt: 'mouse', id: 1 }); await untilEv(evGone, null, 30000); await ptr('pointerup', C.x, C.y, { pt: 'mouse', id: 1 }); });
K.yieldMouse = r.ok === true;
/* (CP7) a yield that fills by itself once pressed latches a press shorter than a frame: down and up in one task, with no
   frame between them — on a slow phone a quick tap — and it still fills (the latch was read on the frame) */
r = await runEvent({ kind: 'yield', fill: 0.4, auto: true, autoAfter: 9999 }, async () => {
  await p.evaluate(([x, y]) => { const el = document.getElementById('event');
    for (const type of ['pointerdown', 'pointerup']) el.dispatchEvent(new PointerEvent(type, { pointerType: 'touch', pointerId: 13,
      isPrimary: true, clientX: x, clientY: y, bubbles: true, cancelable: true })); }, [C.x, C.y]);
  await untilEv(evGone, null, 30000);
});
K.yieldAutoTapLatched = r.ok === true;
await mark('bed.breath');
/* S46 · BREATH (v26.0), OPEN AND CLOSE: hold to open, let go to close. Every check drives the real press path and waits
   on the event's own state, never a stopwatch (this box draws a frame a second; a held frame credits a second at most,
   so each band here is far wider than that). */
{
  const inBand = () => { const d = window.__enc.kitDebug().event; return !d || ((d.bState === 'open' || d.bState === 'pull') && d.bk >= d.bE); };
  const stateIs = (st) => { const d = window.__enc.kitDebug().event; return !d || d.bState === st; };
  const tag = () => p.evaluate(() => window.__br);
  /* let go inside the band: closed in time; the gain is paid on the spot; the chapter was told the band was reached and
     was handed the level every frame; the ring stood on the screen */
  /* (what a breath paid is read from its own REPORT, at the moment it charged: the fixture's ghost drains sanity the whole
     time and a worn amulet may soak a cost, so the bars themselves are no measure here. Awareness nothing else moves.) */
  const awWas = await p.evaluate(() => { const a = window.__enc.stats.awareness; window.__enc.stats.awareness = 50; return a; });   // (room to gain; put back below)
  let aw0 = 50;
  r = await runEvent({ kind: 'breath', breaths: [{ enough: 0.4, edge: 60, told: true }], lead: 0.1, gain: 2, cost: 2, breathTag: '__br', at: { sx: 0.5, sy: 0.6 } }, async () => {
    await untilEv(stateIs, 'wait');
    K.breathRing = await p.evaluate(() => { const el = document.getElementById('evBreath'); return !!el && !el.classList.contains('hide') && el.classList.contains('live'); });
    await press(); await untilEv(inBand);
    K.breathToldClose = await p.evaluate(() => document.getElementById('evPrompt').textContent === 'CLOSE');
    await release();
  });
  let G = await tag();
  K.breathClosed = r.kind === 'breath' && r.ok === true && r.closed === 1 && r.held === 0 && r.unopened === 0 && r.breaths[0].result === 'closed' && r.score === 1;
  K.breathGainPaid = Math.abs(await p.evaluate(() => window.__enc.stats.awareness) - (aw0 + 2)) < 1e-9 && r.breaths[0].gain === 2 && r.breaths[0].paid === undefined;
  await p.evaluate((a) => { window.__enc.stats.awareness = a; }, awWas);
  K.breathCallbacks = G.reps.length === 1 && G.enough.join() === '0' && G.levels > 0 && G.max > 0 && G.max < 1;
  /* held to the edge: it is closed FOR him (the cost paid on the spot), the level falls though the finger is still down,
     and the next breath does not begin until that finger has lifted; then it is his again */
  r = await runEvent({ kind: 'breath', breaths: [{ enough: 0.2, edge: 1.2 }, { enough: 0.4, edge: 60 }], lead: 0.1, gain: 0, cost: 3, breathTag: '__br' }, async () => {
    await untilEv(stateIs, 'wait'); await press();
    await untilEv(() => { const d = window.__enc.kitDebug().event; return !d || (d.bi === 1 && d.bState === 'lead' && d.bk <= 0); });
    K.breathHeldPaid = await p.evaluate(() => { const q = window.__br.reps; return q.length === 1 && q[0].result === 'held' && q[0].paid === -3; });   // (charged already: his finger is still down)
    await settle(); await settle();
    K.breathWaitsForLift = await p.evaluate(() => { const d = window.__enc.kitDebug().event; return !!d && d.bi === 1 && d.bState === 'lead'; });
    await release(); await untilEv(stateIs, 'wait'); await press(); await untilEv(inBand); await release();
  });
  G = await tag();
  K.breathHeld = r.held === 1 && r.closed === 1 && r.breaths[0].result === 'held' && r.breaths[0].paid === -3 && r.breaths[1].result === 'closed' && r.ok === true && Math.abs(r.score - 0.5) < 1e-9;
  /* let go under the band: not opened; that breath is taken once more (and a tap shorter than a frame is still a try);
     the second time it counts, whatever he did; nothing is paid */
  aw0 = await p.evaluate(() => window.__enc.stats.awareness);
  r = await runEvent({ kind: 'breath', breaths: [{ enough: 40, edge: 60 }], lead: 0.1, breathTag: '__br' }, async () => {
    await untilEv(stateIs, 'wait');
    await p.evaluate(() => { window.__enc.evPress(); window.__enc.evRelease(); });        // down and up in one task: no frame saw it down
    await untilEv(() => window.__br.reps.length >= 1);
    await untilEv(stateIs, 'wait'); await press(); await untilEv(stateIs, 'open'); await release();
  });
  G = await tag();
  K.breathUnopened = r.unopened === 1 && r.closed === 0 && r.breaths.length === 1 && r.ok === false && G.reps.length === 2 && G.reps[0].again === true && G.reps[1].again === false;
  K.breathUnopenedFree = Math.abs(await p.evaluate(() => window.__enc.stats.awareness) - aw0) < 1e-9 && G.reps.every(q => q.gain === undefined && q.paid === undefined);
  /* E holds it as a finger does */
  r = await runEvent({ kind: 'breath', breaths: [{ enough: 0.4, edge: 60 }], lead: 0.1, gain: 0 }, async () => {
    await untilEv(stateIs, 'wait'); await p.keyboard.down('KeyE'); await untilEv(inBand); await p.keyboard.up('KeyE');
  });
  K.breathKey = r.closed === 1;
  /* a breath that pulls goes on opening after he lets go, then is his */
  r = await runEvent({ kind: 'breath', breaths: [{ enough: 0.4, edge: 60, pull: 0.6 }], lead: 0.1, gain: 0, breathTag: '__br' }, async () => {
    await untilEv(stateIs, 'wait'); await press(); await untilEv(inBand); await release();
  });
  G = await tag();
  K.breathPull = r.closed === 1 && G.states.some(q => q[0] === 'pull');
  /* the chapter's answer to a report is how long the next breath waits (the length of what it then says) */
  r = await runEvent({ kind: 'breath', breaths: [{ enough: 0.4, edge: 60 }, { enough: 0.4, edge: 60 }], lead: 0.1, gain: 0, breathTag: '__br', breathLead: 1.4 }, async () => {
    for (let k = 0; k < 2; k++) { await untilEv((i) => { const d = window.__enc.kitDebug().event; return !d || (d.bi === i && d.bState === 'wait'); }, k); await press(); await untilEv(inBand); await release(); }
  });
  G = await tag();
  { const lead1 = G.states.find(q => q[0] === 'lead' && q[1] === 1), wait1 = G.states.find(q => q[0] === 'wait' && q[1] === 1);
    K.breathLeadIsTheChapters = r.closed === 2 && !!lead1 && !!wait1 && wait1[2] - lead1[2] >= 1.4 - 1e-6; }
  /* nobody touches it: the chapter is told once, and as long again later the breath is counted; it never soft-locks */
  r = await runEvent({ kind: 'breath', breaths: [{ enough: 0.4, edge: 60 }], lead: 0.1, idle: 0.5, breathTag: '__br' }, null);
  G = await tag();
  K.breathNeverLocks = r.unopened === 1 && r.ok === false && G.idle.join() === '0' && G.reps.length === 1 && G.reps[0].again === false;
}
await mark('bed.gate');
/* S49 · THE GATE (v26.3), OPEN AND CLOSE BY HAND: a drag up opens it, the lights come in as fast as it stands open, a
   drag down shuts it. The breath's bookkeeping under it (S46), so the same proofs, each by REAL pointer events on the
   overlay (one finger, its own id) and the real keyboard, waiting on the event's own state (gk, bk, bState) */
const gateDrag = async (k, id = 21) => { const L = k * 0.34 * C.h, y0 = C.y + L / 2;     // (k of the gate's span: up opens)
  await ptr('pointerdown', C.x, y0, { id }); for (let i = 1; i <= 8; i++) await ptr('pointermove', C.x, y0 - L * i / 8, { id }); await ptr('pointerup', C.x, y0 - L, { id }); };
{
  const st = (s) => { const d = window.__enc.kitDebug().event; return !d || d.bState === s; };
  const inBandG = () => { const d = window.__enc.kitDebug().event; return !d || (d.bState === 'open' && d.bk >= d.bE); };
  const tag = () => p.evaluate(() => window.__br);
  /* shut with enough come in: closed (the gain paid on the spot); the drag opened it; told, the word is CLOSE and the
     finger shows the way down; the chapter was handed the level and the gate every frame */
  const awWas = await p.evaluate(() => { const a = window.__enc.stats.awareness; window.__enc.stats.awareness = 50; return a; });
  r = await runEvent({ kind: 'gate', breaths: [{ enough: 0.4, edge: 60, told: true }], lead: 0.1, gain: 2, cost: 2, breathTag: '__br', at: { sx: 0.5, sy: 0.6 } }, async () => {
    await untilEv(st, 'wait');
    K.gateShown = await p.evaluate(() => { const el = document.getElementById('evGate'); return !!el && !el.classList.contains('hide') && el.classList.contains('live'); });
    await gateDrag(1); await untilEv(inBandG);
    K.gateOpensByDrag = await p.evaluate(() => window.__enc.kitDebug().event.gk >= 0.9);
    K.gateToldClose = await p.evaluate(() => document.getElementById('evPrompt').textContent === 'CLOSE' && document.getElementById('evGate').classList.contains('told'));
    await gateDrag(-1);
  });
  let G = await tag();
  K.gateClosed = r.kind === 'gate' && r.ok === true && r.closed === 1 && r.held === 0 && r.unopened === 0 && r.breaths[0].result === 'closed' && r.score === 1;
  K.gateGainPaid = Math.abs(await p.evaluate(() => window.__enc.stats.awareness) - 52) < 1e-9 && r.breaths[0].gain === 2 && r.breaths[0].paid === undefined;
  await p.evaluate((a) => { window.__enc.stats.awareness = a; }, awWas);
  K.gateCallbacks = G.reps.length === 1 && G.enough.join() === '0' && G.levels > 0 && G.max > 0 && G.max < 1 && G.gk >= 0.9;
  /* left wide open: they crowd him, it is shut FOR him (the cost on the spot), and the next breath waits for the finger
     still down to lift; then it is his again */
  r = await runEvent({ kind: 'gate', breaths: [{ enough: 0.2, edge: 1.2 }, { enough: 0.4, edge: 60 }], lead: 0.1, gain: 0, cost: 3, breathTag: '__br' }, async () => {
    await untilEv(st, 'wait');
    await ptr('pointerdown', C.x, C.y + 0.2 * C.h, { id: 22 }); for (let i = 1; i <= 8; i++) await ptr('pointermove', C.x, C.y + 0.2 * C.h - 0.4 * C.h * i / 8, { id: 22 });
    await untilEv(() => { const d = window.__enc.kitDebug().event; return !d || (d.bi === 1 && d.bState === 'lead' && d.bk <= 0); });
    K.gateHeldPaid = await p.evaluate(() => { const q = window.__br.reps; return q.length === 1 && q[0].result === 'held' && q[0].paid === -3; });
    await settle(); await settle();
    K.gateWaitsForLift = await p.evaluate(() => { const d = window.__enc.kitDebug().event; return !!d && d.bi === 1 && d.bState === 'lead'; });
    await ptr('pointerup', C.x, C.y - 0.2 * C.h, { id: 22 });
    await untilEv(st, 'wait'); await gateDrag(1); await untilEv(inBandG); await gateDrag(-1);
  });
  K.gateHeld = r.held === 1 && r.closed === 1 && r.breaths[0].result === 'held' && r.breaths[0].paid === -3 && r.breaths[1].result === 'closed' && r.ok === true && Math.abs(r.score - 0.5) < 1e-9;
  /* a tap moves nothing (a drag opens it); shut before enough has come: not opened, that breath taken once more, and the
     second time it counts; nothing is paid */
  const aw0 = await p.evaluate(() => window.__enc.stats.awareness);
  r = await runEvent({ kind: 'gate', breaths: [{ enough: 40, edge: 60 }], lead: 0.1, breathTag: '__br' }, async () => {
    await untilEv(st, 'wait');
    await ptr('pointerdown', C.x, C.y, { id: 23 }); await ptr('pointerup', C.x, C.y, { id: 23 }); await settle();
    K.gateTapMovesNothing = await p.evaluate(() => { const d = window.__enc.kitDebug().event; return !!d && d.bState === 'wait' && d.gk === 0 && window.__br.reps.length === 0; });
    await gateDrag(1); await untilEv(st, 'open'); await gateDrag(-1);
    await untilEv(() => window.__br.reps.length >= 1);
    await untilEv(st, 'wait'); await gateDrag(1); await untilEv(st, 'open'); await gateDrag(-1);
  });
  G = await tag();
  K.gateUnopened = r.unopened === 1 && r.closed === 0 && r.breaths.length === 1 && r.ok === false && G.reps.length === 2 && G.reps[0].again === true && G.reps[1].again === false;
  K.gateUnopenedFree = Math.abs(await p.evaluate(() => window.__enc.stats.awareness) - aw0) < 1e-9 && G.reps.every(q => q.gain === undefined && q.paid === undefined);
  /* W held opens it, S held shuts it */
  r = await runEvent({ kind: 'gate', breaths: [{ enough: 0.4, edge: 60 }], lead: 0.1, gain: 0 }, async () => {
    await untilEv(st, 'wait'); await p.keyboard.down('KeyW'); await untilEv(inBandG); await p.keyboard.up('KeyW');
    await p.keyboard.down('KeyS'); await untilEv(() => { const d = window.__enc.kitDebug().event; return !d || d.bState !== 'open'; }); await p.keyboard.up('KeyS');
  });
  K.gateKeys = r.closed === 1;
  /* a gate that pulls: once it is enough it creeps open while he lets go, and a drag down shuts it only part as far */
  r = await runEvent({ kind: 'gate', breaths: [{ enough: 0.4, edge: 60, pull: 1 }], lead: 0.1, gain: 0, breathTag: '__br' }, async () => {
    await untilEv(st, 'wait'); await gateDrag(0.5); await untilEv(inBandG);
    const g0 = (await evd()).gk; await settle(); await settle(); const g1 = (await evd()).gk;
    K.gatePullCreeps = g1 > g0 + 0.01 && await p.evaluate(() => document.getElementById('evGate').classList.contains('pull'));
    await gateDrag(-1); const d1 = await evd(); K.gatePullHeavy = !!d1 && d1.bState === 'open' && d1.gk > 0.2;
    for (let k = 0; k < 4; k++) { const d = await evd(); if (!d || d.bState !== 'open') break; await gateDrag(-1); }
  });
  K.gatePull = r.closed === 1;
  /* the chapter's answer to a report is how long the next breath waits */
  r = await runEvent({ kind: 'gate', breaths: [{ enough: 0.4, edge: 60 }, { enough: 0.4, edge: 60 }], lead: 0.1, gain: 0, breathTag: '__br', breathLead: 1.4 }, async () => {
    for (let k = 0; k < 2; k++) { await untilEv((i) => { const d = window.__enc.kitDebug().event; return !d || (d.bi === i && d.bState === 'wait'); }, k); await gateDrag(1); await untilEv(inBandG); await gateDrag(-1); }
  });
  G = await tag();
  { const lead1 = G.states.find(q => q[0] === 'lead' && q[1] === 1), wait1 = G.states.find(q => q[0] === 'wait' && q[1] === 1);
    K.gateLeadIsTheChapters = r.closed === 2 && !!lead1 && !!wait1 && wait1[2] - lead1[2] >= 1.4 - 1e-6; }
  /* nobody touches it: the chapter is told once, and as long again later the breath is counted; it never soft-locks */
  r = await runEvent({ kind: 'gate', breaths: [{ enough: 0.4, edge: 60 }], lead: 0.1, idle: 0.5, breathTag: '__br' }, null);
  G = await tag();
  K.gateNeverLocks = r.unopened === 1 && r.ok === false && G.idle.join() === '0' && G.reps.length === 1 && G.reps[0].again === false;
}
await lbl('tug');
/* S83 · THE TUG OF WAR (v30.0), PULL IT OUT: hold to draw the knot out along a line from his grip to the point the chapter
   gives; every pull-back warned (the line dark and trembling) before it yanks; held through, it costs (through evCut); let go
   in time, it is answered; strength drains while held and its end always comes; the knot never passes the cap. Each by REAL
   pointer events on the overlay (one finger, its own id) and the real keyboard, waiting on the event's own state. Absent
   (every kind above has run, and the briefing picture opened): its layer untouched, as it shipped */
/* (sanity HELD through the tug of war's and the rhythm game's checks, as the tag mode's block holds it: the fixture's ghost
   drains it all the while, and at build 9, the run longer by the rhythm game's proofs, it fainted inside tugSpent (an abort at
   half a second) and again before the tag block, whose button was then never shown. Nothing in these two blocks reads
   sanity: their prices are paid on awareness) */
await p.evaluate(() => { const E = window.__enc; E.stats.sanity = 100; window.__evPin = setInterval(() => { if (!window.__lostAt && E.getState() === 'lost') window.__lostAt = (window.__lbl || '') + ' at ' + Math.round(performance.now() / 1000) + ' s';
  if (!window.__noPin && E.stats.sanity < 50) E.stats.sanity = 100; }, 1000); });
K.tugAbsent = await p.evaluate(() => { const el = document.getElementById('evTug'); return !!el && el.className === 'hide' && el.getAttribute('style') === null; });
{
  const tag = () => p.evaluate(() => window.__tg);
  let G;
  const down = (id = 31) => ptr('pointerdown', C.x, C.y + 80, { id }), up = (id = 31) => ptr('pointerup', C.x, C.y + 80, { id });
  const st = (s) => { const d = window.__enc.kitDebug().event; return !d || d.tState === s; };
  /* ON: a press inside the guard is no press until lifted; then held, the knot comes out to the cap and never past it, the
     strength drains, the line runs from the grip at the foot to the point, the knot drawn where the mark says; where the hold
     goes is said until the first pull; aborted, its layer goes */
  r = await runEvent({ kind: 'tug', at: { sx: 0.5, sy: 0.3 }, lead: 0.2, guard: 3, pull: 3, cap: 0.5, drain: 0.02, gap0: 999, gap1: 999, secs: 600, tugTag: '__tg' }, async () => {
    const where0 = await p.evaluate(() => document.querySelector('#evTug .twhere').textContent);
    await down();
    await untilEv(() => { const d = window.__enc.kitDebug().event; return !d || d.tNeedUp === true; });
    await untilT(3.3);
    { const d = await evd(); K.tugGuard = !!d && d.tm === 0 && d.tPulls === 0 && d.tNeedUp === true && d.ts === 1; if (!K.tugGuard) console.log('tug guard', JSON.stringify(d)); }
    await up(); await untilEv(() => { const d = window.__enc.kitDebug().event; return !d || d.tNeedUp === false; });
    await down();
    await untilEv(() => { const d = window.__enc.kitDebug().event; return !d || d.tm >= 0.5 - 1e-6; });
    const t0 = (await evd()).t; await untilT(t0 + 1.5);
    const d = await evd();
    K.tugCap = !!d && d.tMax <= 0.5 + 1e-9 && d.tm >= 0.5 - 1e-6 && (await tag()).max <= 0.5 + 1e-9;
    K.tugDrains = !!d && d.ts < 1 && d.tPulls === 1;
    K.tugWhere = /pull/i.test(where0) && await p.evaluate(() => document.querySelector('#evTug .twhere').textContent === '');
    K.tugLine = await p.evaluate(() => {
      const el = document.getElementById('evTug'), d = window.__enc.kitDebug().event, W = innerWidth, H = innerHeight;
      const k = document.querySelector('#evTug .tknot').getBoundingClientRect(), kx = k.left + k.width / 2, ky = k.top + k.height / 2;
      const wantX = d.tF.x + d.tm * (d.tG.x - d.tF.x), wantY = d.tF.y + d.tm * (d.tG.y - d.tF.y);
      const foot = document.querySelector('#evTug .tfoot').getBoundingClientRect();
      return !el.classList.contains('hide') && el.classList.contains('held') && Math.abs(d.tF.x - W * 0.5) < 1 && Math.abs(d.tF.y - H * 0.3) < 1
        && d.tG.x === W / 2 && d.tG.y > H * 0.5 && d.tG.y < foot.top && Math.hypot(kx - wantX, ky - wantY) < 3;
    });
    if (!K.tugLine) console.log('tug line', JSON.stringify(await evd()));
    await p.evaluate(() => window.__enc.kit.abortEvent());
    await up();
  });
  K.tugAborted = r.kind === 'tug' && r.aborted === true && r.ended === 'aborted' && r.pulls === 1 && r.heldThrough === 0 && r.furthest <= 0.5 + 1e-9;
  K.tugGoneAfter = await p.evaluate(() => document.getElementById('evTug').classList.contains('hide') && !document.getElementById('event').classList.contains('tug'));
  /* HELD THROUGH A PULL-BACK: warned first, then the knot taken back, his strength torn and the price paid through evCut (proven
     on awareness, which nothing drains, with the LP Tim worn: half) */
  await p.evaluate(() => { const e = window.__enc; e.kit.give('timkp'); e.kit.equip('timkp'); e.stats.awareness = 50; });
  r = await runEvent({ kind: 'tug', lead: 0.2, guard: 0, pull: 0.3, cap: 0.6, drain: 0.001, gap0: 0.8, gap1: 0.8, warn: 0.5, yankBack: 0.3, yankCost: 0.2,
                       cost: 4, costStat: 'awareness', secs: 600, tugTag: '__tg' }, async () => {
    await down();
    await untilEv(() => { const d = window.__enc.kitDebug().event; return !d || d.tState === 'warn'; });
    K.tugWarnDrawn = await p.evaluate(() => { const el = document.getElementById('evTug'); return el.classList.contains('warn') && getComputedStyle(el.querySelector('.tin')).animationName !== 'none'
      && document.querySelector('#evTug .tword').textContent === 'LET GO!'; });
    await untilEv(() => { const d = window.__enc.kitDebug().event; return !d || d.tYanks >= 1; });
    await untilEv(() => { const d = window.__enc.kitDebug().event; return !d || d.tState === 'calm'; });
    await p.evaluate(() => window.__enc.kit.abortEvent());
    await up();
  });
  G = await tag();
  { const y = G.yanks[0] || {};
    /* (9 Dec 2026, build 44: the knot taken back by yankBack from where it truly stood, G.max, the furthest the level reached
       before the pull; the log's `mark` is rounded to three places, and against it the check failed by the rounding alone
       (0.30245 logged 0.302) whenever the knot stood past a half-thousandth) */
    K.tugHeldThrough = y.result === 'held' && y.torn === 0.2 && G.warns.length >= 1 && G.states.join().includes('warn,yank') && r.heldThrough === 1 && Math.abs(r.kept - 0.8) < 1e-6
      && Math.abs(G.max - y.mark) < 6e-4 && G.yankMin <= Math.max(0, G.max - 0.3) + 1e-6;
    K.tugPaidThroughEvCut = y.paid === -2 && r.paid === -2 && Math.abs(await p.evaluate(() => window.__enc.stats.awareness) - 48) < 1e-9;
    if (!K.tugHeldThrough || !K.tugPaidThroughEvCut) console.log('tug held', JSON.stringify({ r, G })); }
  await p.evaluate(() => { const e = window.__enc; e.kit.take('timkp'); e.stats.awareness = 50; });
  /* LET GO IN TIME: held into the warning and lifted: answered at once (the gold burst at the grip, onGood), and when it yanks
     nothing is paid and nothing torn */
  r = await runEvent({ kind: 'tug', lead: 0.2, guard: 0, pull: 0.3, cap: 0.6, drain: 0.001, gap0: 0.8, gap1: 0.8, warn: 2.0, yankCost: 0.2,
                       cost: 4, costStat: 'awareness', secs: 600, tugTag: '__tg' }, async () => {
    await down();
    await untilEv(() => { const d = window.__enc.kitDebug().event; return !d || d.tState === 'warn'; });
    await up();
    K.tugGoodGlow = await p.waitForFunction(() => { const el = document.getElementById('evTug'); return el.classList.contains('good') && (el.classList.contains('gp0') || el.classList.contains('gp1')); },
      null, { timeout: 15000, polling: 'raf' }).then(() => true, () => false);
    await untilEv(() => { const d = window.__enc.kitDebug().event; return !d || d.tYanks >= 1; });
    await p.evaluate(() => window.__enc.kit.abortEvent());
  });
  G = await tag();
  K.tugGood = G.goods.length === 1 && (G.yanks[0] || {}).result === 'good' && G.yanks[0].paid === undefined && G.yanks[0].torn === undefined
    && r.letGo === 1 && r.heldThrough === 0 && r.kept === 1 && Math.abs(await p.evaluate(() => window.__enc.stats.awareness) - 50) < 1e-9;
  if (!K.tugGood) console.log('tug good', JSON.stringify({ r, G }));
  /* SPENT: held on, his strength runs out and it ENDS on that frame (a failure state that always comes) */
  r = await runEvent({ kind: 'tug', lead: 0.1, guard: 0, pull: 0.1, drain: 0.8, gap0: 999, gap1: 999, secs: 600 }, async () => { await down(); });
  await up();
  K.tugSpent = r.kind === 'tug' && r.ended === 'spent' && r.strength === 0 && r.spent >= 0.999 && r.kept === 1 && r.ok === true && !r.aborted;
  if (!K.tugSpent) console.log('tug spent', JSON.stringify(r));
  /* NEVER TOUCHED: the chapter told once (onIdle), every pull-back a rest (nothing paid), and the clock ends it: no soft-lock */
  r = await runEvent({ kind: 'tug', lead: 0.1, secs: 2, idle: 0.5, gap0: 0.4, gap1: 0.4, warn: 0.3, cost: 4, costStat: 'awareness', tugTag: '__tg' }, null);
  G = await tag();
  K.tugNeverLocks = r.ended === 'time' && r.ok === false && r.pulls === 0 && G.idle === 1 && r.paid === 0 && r.heldThrough === 0 && G.yanks.every(q => q.result === 'rest');
  if (!K.tugNeverLocks) console.log('tug idle', JSON.stringify({ r, G }));
  /* THE KEYS: E held pulls; and a WORLD point is projected every frame, so the line follows the lens */
  r = await runEvent({ kind: 'tug', at: { x: 0, y: 1.5, z: 5 }, lead: 0.1, guard: 0, pull: 0.3, cap: 0.6, drain: 0.001, gap0: 999, gap1: 999, secs: 600 }, async () => {
    await untilT(0.2);
    await p.keyboard.down('KeyE');
    await untilEv(() => { const d = window.__enc.kitDebug().event; return !d || d.tm > 0.05; });
    await p.keyboard.up('KeyE');
    K.tugKey = (await evd()).tm > 0.05;
    const f0 = (await evd()).tF;
    await p.evaluate(() => { window.__enc.yaw.rotation.y += 0.15; });
    await untilEv((x) => { const d = window.__enc.kitDebug().event; return !d || (d.tF && Math.abs(d.tF.x - x) > 5); }, f0.x, 20000);
    const f1 = (await evd()).tF;
    await p.evaluate(() => { window.__enc.yaw.rotation.y -= 0.15; });
    K.tugFollows = !!f0 && !!f1 && Number.isFinite(f0.x) && Math.abs(f1.x - f0.x) > 5;
    if (!K.tugFollows) console.log('tug follows', JSON.stringify({ f0, f1 }));
    await p.evaluate(() => window.__enc.kit.abortEvent());
  });
}
console.log('tug:', JSON.stringify(Object.fromEntries(Object.entries(K).filter(([k]) => /^tug/.test(k)))));   // (said here too, so a later section's failure cannot hide them)

await lbl('rhythm');
/* S84 · THE RHYTHM GAME (v30.0, R23 and R24): three lanes, bars held from head to tail, graded at both ends; a bar let pass
   is missed, one held past its end is held through (each pulls the knot back, tears his strength and is paid through evCut),
   one let go too soon is dropped (nothing paid); a key per lane on a desktop (J K L), a finger per lane on a phone (the
   screen's thirds, two at once for two bars); a press inside the guard is none; the knot never passes the cap; its end always
   comes (spent, the chart done, or the clock); the chart it makes gets harder to its end. By the REAL keyboard and real
   pointer events on the overlay (each finger its own id), waiting on the event's own clock. Absent: its layer untouched */
K.rhythmAbsent = await p.evaluate(() => { const el = document.getElementById('evRhythm'); return !!el && el.className === 'hide' && el.getAttribute('style') === null; });
{
  const tag = () => p.evaluate(() => window.__rg);
  const VW = await p.evaluate(() => innerWidth);
  const fx = (lane) => Math.round(VW * (lane + 0.5) / 3), fy = C.y + 80;
  const untilRc = (x, ms = 60000) => untilEv((x) => { const d = window.__enc.kitDebug().event; return !d || (d.rc != null && d.rc >= x); }, x, ms);
  let G;
  /* ONE RUN, FIVE BARS AND A CHORD: J catches the first and lets go on time (clean); the second is let pass (missed: the
     price, half of it with the LP Tim worn, on awareness, which nothing drains); a finger on the right third catches the
     third and holds it past its end (held through: paid again); a finger on the left third catches the fourth and lifts long
     before its end (dropped: nothing paid); two fingers catch the chord together and let go on time; the chart done, it ends */
  await p.evaluate(() => { const e = window.__enc; e.kit.give('timkp'); e.kit.equip('timkp'); e.stats.awareness = 50; });
  /* (each bar 4 s long and 7 s from the next, its window 1.5 s either side: this machine draws about a frame a second and a
     probe acts between frames, so a press lands up to a second and more after the clock it waited for) */
  const chart = [{ lane: 0, t0: 5, t1: 9 }, { lane: 1, t0: 12, t1: 12.5 }, { lane: 2, t0: 19, t1: 23 }, { lane: 0, t0: 26, t1: 30 },
                 { lane: 0, t0: 33, t1: 37 }, { lane: 2, t0: 33, t1: 37 }];
  let mid = null;
  r = await runEvent({ kind: 'rhythm', chart, at: { sx: 0.5, sy: 0.3 }, guard: 0, catchWin: 1.5, fall0: 3, fall1: 3, pull: 0.3, pullHold: 0.05, cap: 0.5,
                       yankBack: 0.3, missCost: 0.2, cost: 4, costStat: 'awareness', drain: 0.001, secs: 600, rhythmTag: '__rg' }, async () => {
    await untilRc(4.7); await p.keyboard.down('KeyJ');
    await untilRc(8.7); await p.keyboard.up('KeyJ');
    mid = await p.evaluate(() => {
      const el = document.getElementById('evRhythm'), d = window.__enc.kitDebug().event, ft = el.querySelector('.rfoot').getBoundingClientRect();
      const cv = el.querySelector('canvas');
      return { shown: !el.classList.contains('hide'), canvas: !!cv && cv.width > 0 && cv.height > 0, word: el.querySelector('.rword').textContent,
               lineAboveFoot: d.rLy > innerHeight * 0.5 && d.rLy < ft.top, far: d.rF, panelGone: getComputedStyle(document.querySelector('#event .evpanel')).display === 'none' };
    });
    await untilRc(18.7); await ptr('pointerdown', fx(2), fy, { id: 41 });
    await untilRc(24.7); await ptr('pointerup', fx(2), fy, { id: 41 });
    await untilRc(25.7); await ptr('pointerdown', fx(0), fy, { id: 42 });
    await untilRc(26.6); await ptr('pointerup', fx(0), fy, { id: 42 });
    await untilRc(32.7); await ptr('pointerdown', fx(0), fy, { id: 51 }); await ptr('pointerdown', fx(2), fy, { id: 52 });
    await untilRc(36.7); await ptr('pointerup', fx(0), fy, { id: 51 }); await ptr('pointerup', fx(2), fy, { id: 52 });
  });
  G = await tag();
  const aw = await p.evaluate(() => window.__enc.stats.awareness);
  K.rhythmKey = (G.hits[0] || {}).lane === 0 && (G.rels[0] || {}).lane === 0 && (G.rels[0] || {}).result === 'clean';
  K.rhythmMiss = G.misses.some(m => m.lane === 1 && m.result === 'missed' && m.torn === 0.2 && m.paid === -2);
  K.rhythmFingerLane = (G.hits[1] || {}).lane === 2 && (G.hits[2] || {}).lane === 0;
  K.rhythmHeldThrough = G.misses.some(m => m.lane === 2 && m.result === 'through' && m.paid === -2);
  K.rhythmDropped = G.misses.some(m => m.lane === 0 && m.result === 'dropped' && m.paid === undefined) && r.dropped === 1;
  K.rhythmChord = G.hits.filter(h => h.t >= 31).map(h => h.lane).sort().join() === '0,2' && G.rels.filter(q => q.t >= 35).length === 2;
  K.rhythmCap = r.furthest <= 0.5 + 1e-9 && G.max <= 0.5 + 1e-9;
  K.rhythmDone = r.kind === 'rhythm' && r.ended === 'done' && r.notes === 6 && r.hits === 5 && r.misses === 1 && r.heldThrough === 1 && r.clean === 3
    && Math.abs(r.kept - 0.6) < 1e-6 && Math.abs(aw - 46) < 1e-9 && r.paid === -4 && !r.aborted;
  K.rhythmDrawn = !!mid && mid.shown && mid.canvas && mid.lineAboveFoot && mid.panelGone && !!mid.far && Math.abs(mid.far.y - C.y * 0.6) < C.y && mid.word.length > 0;
  if (!(K.rhythmKey && K.rhythmMiss && K.rhythmFingerLane && K.rhythmHeldThrough && K.rhythmDropped && K.rhythmChord && K.rhythmCap && K.rhythmDone && K.rhythmDrawn))
    console.log('rhythm run', JSON.stringify({ r, G, aw, mid }));
  K.rhythmGoneAfter = await p.evaluate(() => document.getElementById('evRhythm').classList.contains('hide') && !document.getElementById('event').classList.contains('rhythm'));
  await p.evaluate(() => { const e = window.__enc; e.kit.take('timkp'); e.stats.awareness = 50; });
  /* THE GUARD: a key held from inside the guard of START is no press until it lifts; aborted, its layer goes */
  r = await runEvent({ kind: 'rhythm', chart: [{ lane: 1, t0: 30, t1: 31 }], guard: 3, catchWin: 0.3, secs: 600 }, async () => {
    await untilRc(0.2); await p.keyboard.down('KeyK');
    await untilEv(() => { const d = window.__enc.kitDebug().event; return !d || (d.rLanes && d.rLanes[1].needUp); });
    const d = await evd(); K.rhythmGuard = !!d && d.rPresses === 0 && d.rLanes[1].needUp === true && d.rLanes[1].down === true;
    await p.keyboard.up('KeyK');
    await p.evaluate(() => window.__enc.kit.abortEvent());
  });
  K.rhythmAborted = r.kind === 'rhythm' && r.aborted === true && r.ended === 'aborted' && r.presses === 0;
  /* SPENT: two bars let pass, each tearing half his strength: it ends on that frame */
  r = await runEvent({ kind: 'rhythm', chart: [{ lane: 0, t0: 1, t1: 1.5 }, { lane: 1, t0: 2, t1: 2.5 }], guard: 0, catchWin: 0.3, missCost: 0.5, cost: 0, secs: 600 }, null);
  K.rhythmSpent = r.ended === 'spent' && r.strength === 0 && r.misses === 2 && r.ok === false && !r.aborted;
  /* NEVER TOUCHED: told once (onIdle) and the clock ends it: no soft-lock */
  r = await runEvent({ kind: 'rhythm', chart: [{ lane: 0, t0: 1.0, t1: 1.5 }, { lane: 2, t0: 40, t1: 41 }], guard: 0, catchWin: 0.3, idle: 0.4, cost: 0, secs: 3, rhythmTag: '__rg' }, null);
  G = await tag();
  K.rhythmNeverLocks = r.ended === 'time' && r.presses === 0 && G.idle === 1 && r.ok === false;
  /* v33.0 · THE CHOICE (the ninety-first seam, the `pick` kind; episode 5 chapter 5's night): absent, nothing of it drawn;
     a press on an answer takes it, a key takes it (Space, E and Enter take nothing: the two answers are never a single
     key's), time takes the quiet one; each answered as { pick, timed } once the chosen card has been held; in a film too */
  K.pickAbsent = await p.evaluate(() => { const el = document.getElementById('evPick'); return !!el && el.className === 'hide' && el.getAttribute('style') === null; });
  let pk = null;
  r = await runEvent({ kind: 'pick', options: ['Left', 'Right'], secs: 30, quiet: 1 }, async () => {
    await untilEv(() => !document.getElementById('evPick').classList.contains('hide'));
    pk = await p.evaluate(() => { const el = document.getElementById('evPick'), b = el.querySelector('.popt.pl').getBoundingClientRect();
      return { x: b.left + b.width / 2, y: b.top + b.height / 2, words: [...el.querySelectorAll('.pw')].map(w => w.textContent),
               quiet: el.querySelector('.popt.pr').classList.contains('quiet'), host: document.getElementById('event').classList.contains('pick') }; });
    await ptr('pointerdown', pk.x, pk.y, { pt: 'mouse', id: 61 }); await ptr('pointerup', pk.x, pk.y, { pt: 'mouse', id: 61 });
  });
  K.pickTap = r.kind === 'pick' && r.ok === true && r.pick === 0 && r.timed === false && !!pk && pk.words.join('|') === 'Left|Right' && pk.quiet === true && pk.host === true;
  let pkSpace = null;
  r = await runEvent({ kind: 'pick', options: ['Left', 'Right'], secs: 30, quiet: 0 }, async () => {
    await untilEv(() => !document.getElementById('evPick').classList.contains('hide'));
    await p.keyboard.press('Space'); await p.keyboard.press('KeyE'); await p.keyboard.press('Enter'); await settle();
    pkSpace = (await evd() || {}).pk;
    await p.keyboard.press('KeyD');
  });
  K.pickKey = r.kind === 'pick' && r.ok === true && r.pick === 1 && r.timed === false && pkSpace === -1;
  r = await runEvent({ kind: 'pick', options: ['Left', 'Right'], secs: 0.8, quiet: 0, hold: 0.2 }, null);
  K.pickTimesOut = r.kind === 'pick' && r.pick === 0 && r.timed === true;
  K.pickGoneAfter = await p.evaluate(() => document.getElementById('evPick').classList.contains('hide') && !document.getElementById('event').classList.contains('pick'));
  K.pickInFilm = await p.evaluate(() => { window.__chooseR = null; const e = window.__enc; return e.kit.film('choose', { onDone: () => e.kit.fade(0, 0.3) }); });
  if (K.pickInFilm) {
    K.pickInFilm = await until(() => window.__chooseR !== null && window.__enc.getState() === 'play', 90000).then(() => true, () => false)
      && await p.evaluate(() => window.__chooseR.kind === 'pick' && window.__chooseR.pick === 1 && window.__chooseR.timed === true);
    await until(() => window.__enc.kit.getFade() < 0.02, 30000).catch(() => {});
  }
  /* (R125's debug: `guard`, opt-in: a press in its first moment answers nothing, the same press after it does; absent, pickTap and pickKey above answer at once, as they always did) */
  let g0 = null;
  r = await runEvent({ kind: 'pick', options: ['Left', 'Right'], quiet: 1, secs: 8, guard: 0.6 }, async () => {
    await untilT(0.05); await p.keyboard.press('a'); g0 = await p.evaluate(() => { const d = window.__enc.kitDebug().event; return d ? { t: d.t, pk: d.pk } : null; });
    await untilT(0.8); await p.keyboard.press('a'); await untilEv(evGone, null, 20000); });
  K.pickGuard = !!g0 && (g0.t >= 0.6 || g0.pk === -1) && r.kind === 'pick' && r.pick === 0 && r.timed === false;
  if (!K.pickGuard) console.log('pick, its guard', JSON.stringify({ g0, r }));
  if (!(K.pickAbsent && K.pickTap && K.pickKey && K.pickTimesOut && K.pickGoneAfter && K.pickInFilm)) console.log('pick runs', JSON.stringify({ pk, pkSpace, r }));
  /* v33.0 (the ninety-sixth seam; R33 of episode 5 chapter 5, the AAA pass's C4: "a quick moment slows the world"): a moment in a
     film that asks `slow: { k, w }` lets the film run on at k of the wall's pace while it is open, to w past the moment and no
     further; one that asks nothing stands the film still (measured here: its clock held at the moment) */
  K.slowInFilm = await (async () => {
    const R = {};
    for (const sl of [null, { k: 0.25, w: 0.2 }]) {
      await p.evaluate((sl) => { window.__chooseR = null; window.__chooseSlow = sl; const e = window.__enc; e.kit.film('choose', { onDone: () => e.kit.fade(0, 0.3) }); }, sl);
      const ts = await p.evaluate(() => new Promise(res => { const seen = [], t0 = performance.now(); const f = () => { const E = window.__enc;
        if (E.kitDebug().event && E.getState() === 'cine') seen.push(E.cine.t());
        if (window.__chooseR !== null || performance.now() - t0 > 60000) { res(seen); return; } requestAnimationFrame(f); }; requestAnimationFrame(f); }));
      await until(() => window.__enc.getState() === 'play', 90000).catch(() => {});
      R[sl ? 'slow' : 'still'] = ts.length ? [Math.min(...ts), Math.max(...ts)] : null;
    }
    await p.evaluate(() => { window.__chooseSlow = null; });
    const st = R.still, sw = R.slow, ok = !!st && !!sw && st[1] - st[0] < 0.005 && sw[1] - sw[0] > 0.05 && sw[1] <= sw[0] + 0.2 + 0.02;
    if (!ok) console.log('slow in film', JSON.stringify(R));
    return ok;
  })();
  /* (v33.0, R52 and R57 of episode 5 chapter 5) a slowed moment taught first, with instructions and START, stands the film
     STILL while they are read (its clock held at the moment) and slows it only from START, to w past where START found it */
  K.slowBrief = await (async () => {
    await p.evaluate(() => { window.__chooseR = null; window.__chooseSlow = { k: 0.25, w: 0.2 }; window.__chooseBrief = true; const e = window.__enc; e.kit.film('choose', { onDone: () => e.kit.fade(0, 0.3) }); });
    const up = await until(() => { const d = window.__enc.kitDebug().event; return !!d && d.briefing; }, 60000).then(() => true, () => false);
    const a = await p.evaluate(() => window.__enc.cine.t());
    await new Promise(r => setTimeout(r, 1500));
    const b = await p.evaluate(() => window.__enc.cine.t());
    /* (START by a REAL press on the button, as a player presses it: the engine takes START on pointerdown, and a synthetic
       click() dispatches none, so this check's first cut never pressed it at all and read the film held under the briefing
       for a minute as a fault: build 145's run, 21 Dec 2026; a real mouse click and a real touch both resume it, dbgslow) */
    const sb = await p.evaluate(() => { const B = document.getElementById('evBtn'), r = B && B.getBoundingClientRect(); return r ? [r.x + r.width / 2, r.y + r.height / 2] : null; });
    if (sb) await p.mouse.click(sb[0], sb[1]);
    const ts = await p.evaluate(() => new Promise(res => { const seen = [], t0 = performance.now(); const f = () => { const E = window.__enc;
      if (E.kitDebug().event && E.getState() === 'cine') seen.push(E.cine.t());
      if (window.__chooseR !== null || performance.now() - t0 > 60000) { res(seen); return; } requestAnimationFrame(f); }; requestAnimationFrame(f); }));
    await until(() => window.__enc.getState() === 'play', 90000).catch(() => {});
    await p.evaluate(() => { window.__chooseSlow = null; window.__chooseBrief = null; });
    const hi = ts.length ? Math.max(...ts) : b, ok = up && Math.abs(b - a) < 0.005 && hi - b > 0.05 && hi <= b + 0.2 + 0.02;
    if (!ok) console.log('slow under instructions', JSON.stringify({ up, a, b, hi, n: ts.length }));
    return ok;
  })();
  /* v33.0 · ANSWER IT (the ninety-third seam, the `echo` kind; episode 5 chapter 5's exchange, R28 and R29): absent, nothing of it
     drawn; the call knocks every dot in order and the answer is asked for once; every dot tapped at its own moment is PERFECT,
     and each grade of the ladder is given by how far a tap lands from its dot; a dot let pass is told and costs the round;
     stray taps cost it too; taps before the answer's light sets off are never counted; a real finger's press and a key's are
     taps; nothing of it is left when it is over */
  K.echoAbsent = await p.evaluate(() => { const el = document.getElementById('evEcho'); return !!el && el.className === 'hide' && el.getAttribute('style') === null; });
  r = await runEvent({ kind: 'echo', beats: [0, 0.5, 1.0], lead: 0.2, hold: 0.2, echoTag: '__ec', echoExact: true }, null);
  let EC = await p.evaluate(() => window.__ec);
  K.echoExact = r.kind === 'echo' && r.ok === true && r.score === 1 && r.perfect === 3 && r.misses === 0 && r.extra === 0
    && JSON.stringify(EC.calls) === '[[0,3],[1,3],[2,3]]' && EC.cues === 1 && JSON.stringify(EC.taps) === '[[0,"perfect"],[1,"perfect"],[2,"perfect"]]' && EC.misses.length === 0;
  r = await runEvent({ kind: 'echo', beats: [0, 0.5, 1.0, 1.5], lead: 0.2, hold: 0.2, echoExact: true, echoOff: [0.03, -0.09, 0.15, 0.25] }, null);
  K.echoGrades = r.ok === true && JSON.stringify(r.grades) === '["perfect","great","good","slight"]' && Math.abs(r.score - 0.713) < 0.002;
  r = await runEvent({ kind: 'echo', beats: [0, 0.5, 1.0], lead: 0.2, hold: 0.2, echoTag: '__ec' }, null);
  EC = await p.evaluate(() => window.__ec);
  K.echoMissed = r.ok === false && r.misses === 3 && r.score === 0 && JSON.stringify(EC.misses) === '[0,1,2]' && EC.calls.length === 3;
  r = await runEvent({ kind: 'echo', beats: [0, 0.5, 1.0], lead: 0.2, hold: 0.2, echoExact: true, echoStrays: 3 }, null);
  K.echoStrays = r.ok === false && r.perfect === 3 && r.extra === 3 && Math.abs(r.score - 0.55) < 0.002;
  /* v33.0 · THE HUNDRED-AND-FOURTH SEAM (R90 of episode 5 chapter 5: "Also the rhythm minigame lets a player to spam taps to clear it"): `strict`, a tap off the
     beat is a miss. Every dot tapped at its own moment still passes whole; tapping all the way through, a tap every 0.11 s, never does, at any phase, and spoils the
     dots it comes before; without it the same tapping passes as it always did (the control) */
  { const spam = async (strict, ph) => { let got = null; r = await runEvent({ kind: 'echo', beats: [0, 0.5, 0.9, 1.4], lead: 0.2, hold: 0.2, strict, tol: [0.055, 0.105, 0.17], credit: [1, 0.85, 0.65, 0.35] }, async () => {
      got = await p.evaluate(async ({ ph }) => { const E = window.__enc; for (;;) { const d = E.kitDebug().event; if (!d) return 'gone'; if (d.started && d.t >= d.ecAns0 - 0.02) break; await new Promise(q => requestAnimationFrame(q)); }
        const d = E.kitDebug().event, a = d.ecAns0 + ph; let n = 0; for (let i = 0; i < 30; i++) { const e = E.kitDebug().event; if (!e || e.ecEnd >= 0) break; E.echoTapAt(a + i * 0.11); n++; } return n; }, { ph }); }, null); return { ok: r.ok, extra: r.extra, misses: r.misses, score: r.score, n: got }; };
    const S0 = [await spam(true, 0.0), await spam(true, 0.04), await spam(true, 0.08)], S1 = await spam(false, 0.03);
    r = await runEvent({ kind: 'echo', beats: [0, 0.5, 0.9, 1.4], lead: 0.2, hold: 0.2, strict: true, tol: [0.055, 0.105, 0.17], echoExact: true }, null);
    K.echoStrictExact = r.ok === true && r.score === 1 && r.perfect === 4 && r.extra === 0 && r.best === 4;
    K.echoStrictSpam = S0.every(q => q.ok === false && q.score < 0.4);
    if (!K.echoStrictExact || !K.echoStrictSpam) console.log('strict', JSON.stringify({ S0, S1, exact: r })); }
  /* (a real finger: a press on the overlay while the call is knocked is early, never a stray; one in the answer is a tap) */
  let ecD = null;
  r = await runEvent({ kind: 'echo', beats: [0, 2.0], lead: 0.2, pre: 0.8, hold: 0.2 }, async () => {
    await untilEv(() => { const d = window.__enc.kitDebug().event; return !d || (d.started && d.t >= d.ecCall0 + 0.1); });
    await ptr('pointerdown', 200, 300, { id: 71 }); await ptr('pointerup', 200, 300, { id: 71 });
    await untilEv(() => { const d = window.__enc.kitDebug().event; return !d || (d.started && d.t >= d.ecAns0 + 0.2); });
    await ptr('pointerdown', 220, 320, { id: 72 }); await ptr('pointerup', 220, 320, { id: 72 });
    ecD = await evd();
  });
  K.echoRealTap = r.kind === 'echo' && r.early === 1 && r.taps === 2 && (r.extra + r.perfect + r.great + r.good + r.slight) === 1;
  r = await runEvent({ kind: 'echo', beats: [0, 2.0], lead: 0.2, pre: 0.8, hold: 0.2 }, async () => {
    await untilEv(() => { const d = window.__enc.kitDebug().event; return !d || (d.started && d.t >= d.ecAns0 + 0.2); });
    await p.keyboard.down('Space'); await p.keyboard.down('Space'); await p.keyboard.up('Space');
  });
  K.echoKey = r.kind === 'echo' && r.taps === 1;
  K.echoGoneAfter = await p.evaluate(() => document.getElementById('evEcho').classList.contains('hide') && !document.getElementById('event').classList.contains('echo'));
  /* v33.0 (R33 of episode 5 chapter 5, the AAA pass's C1: "ANSWER IT on the mirror itself"): BARE, the line, its dots and its
     light off the screen and the word on it, the round graded exactly as before (every dot tapped at its moment: all
     perfect), the chapter told every frame the phase in order, the light's place never going back in the answer, and each
     dot's place on the line; ABSENT (every run above), the class never set */
  r = await runEvent({ kind: 'echo', beats: [0, 0.5, 1.0], lead: 0.2, hold: 0.2, bare: true, echoExact: true, echoBareTag: '__ecb' }, null);
  const EB = await p.evaluate(() => window.__ecb || null);
  const ORD = ['ready', 'call', 'cue', 'answer', 'done'], inOrder = !!EB && EB.phases.every((ph, i) => i === 0 || ORD.indexOf(ph) > ORD.indexOf(EB.phases[i - 1]));
  K.echoBare = r.kind === 'echo' && r.ok === true && r.perfect === 3 && !!EB && EB.barOff === true && EB.wordOn === true && inOrder
    && EB.phases.includes('call') && EB.phases.includes('answer') && EB.hDown === false && Array.isArray(EB.shares) && EB.shares.length === 3
    && EB.shares[0] > 0 && EB.shares[0] < EB.shares[1] && EB.shares[1] < EB.shares[2] && EB.shares[2] < 1;
  K.echoBareAbsent = await p.evaluate(() => window.__ecPlainBare !== true);
  if (!(K.echoBare && K.echoBareAbsent)) console.log('echo bare', JSON.stringify({ r, EB }));
  if (!(K.echoAbsent && K.echoExact && K.echoGrades && K.echoMissed && K.echoStrays && K.echoRealTap && K.echoKey && K.echoGoneAfter)) console.log('echo runs', JSON.stringify({ r, EC, ecD }));
  /* v33.0 · THE CATCH (the timed kind's opt-in `ring`): absent, the timed kind is drawn as it always was (its button, its
     panel, no ring); asked for, its mark stands at the place (a share of the screen here), its ring closes on it with the
     chapter's word under it, the panel and the button gone, and the timed kind's own rules decide it */
  /* (23 Dec 2026, R125's debug: THE ANSWER IS SEEN (R99). From build 152 to 169 the answer's layer stood inside #event, which is
     hidden as the moment ends, before the answer is laid: its class was right, its word was right, and nothing was ever drawn.
     So it is read as DRAWN, in the very task it is laid (an observer of its class): its word has a place on the page. In time,
     too soon and too late, each its own; an ordinary timed moment lays none; gone by itself) */
  await p.evaluate(() => { window.__qfx = []; const fx = document.getElementById('evQuickFx');
    window.__qfxO = new MutationObserver(() => { if (!/^(hit|miss)$/.test(fx.className)) return; const w = fx.querySelector('.qword'), q = w.getBoundingClientRect();
      window.__qfx.push({ cls: fx.className, word: w.textContent, drawn: w.getClientRects().length > 0 && q.width > 4 && q.height > 4 }); });
    window.__qfxO.observe(fx, { attributes: true, attributeFilter: ['class'] }); });
  let rq0 = null;
  r = await runEvent({ kind: 'timed', open: 0.2, close: 6 }, async () => {
    await untilT(0.3);
    rq0 = await p.evaluate(() => ({ quickHidden: document.getElementById('evQuick').className === 'hide' && document.getElementById('evQuick').getAttribute('style') === null,
                                    noRing: !document.getElementById('event').classList.contains('ring'),
                                    btn: getComputedStyle(document.getElementById('evBtn')).display !== 'none' && !document.getElementById('evBtn').classList.contains('hide') }));
    await tapOnce();
  });
  K.ringAbsent = !!rq0 && rq0.quickHidden && rq0.noRing && rq0.btn && r.ok === true;
  const qf0 = await p.evaluate(() => window.__qfx.length);
  let rq = null;
  r = await runEvent({ kind: 'timed', ring: true, at: { sx: 0.3, sy: 0.4 }, word: 'Catch her', open: 0.3, close: 6 }, async () => {
    await untilT(0.5);
    rq = await p.evaluate(() => { const el = document.getElementById('evQuick'), q = el.querySelector('.qdot').getBoundingClientRect(), h = document.getElementById('event');
      return { shown: !el.classList.contains('hide'), x: (q.left + q.right) / 2 / innerWidth, y: (q.top + q.bottom) / 2 / innerHeight, word: el.querySelector('.qword').textContent,
               panelGone: getComputedStyle(h.querySelector('.evpanel')).display === 'none', ring: h.classList.contains('ring'),
               btnGone: document.getElementById('evBtn').classList.contains('hide'), k: +getComputedStyle(el).getPropertyValue('--qk') }; });
    await ptr('pointerdown', 630, 420, { id: 62 }); await ptr('pointerup', 630, 420, { id: 62 });   // (a touch away from the mark, on the 900 x 600 page: the mark says where she is, never where to tap)
  });
  K.ringShown = !!rq && rq.shown && Math.abs(rq.x - 0.3) < 0.02 && Math.abs(rq.y - 0.4) < 0.02 && rq.word === 'Catch her' && rq.panelGone && rq.ring && rq.btnGone && rq.k > 0 && rq.k < 0.5;
  K.ringInTime = r.ok === true && r.early !== true;
  r = await runEvent({ kind: 'timed', ring: true, at: { sx: 0.5, sy: 0.5 }, open: 0.1, close: 0.6 }, null);
  K.ringMissed = r.ok === false && r.early !== true;
  K.ringGoneAfter = await p.evaluate(() => document.getElementById('evQuick').classList.contains('hide') && !document.getElementById('event').classList.contains('ring'));
  if (!(K.ringAbsent && K.ringShown && K.ringInTime && K.ringMissed && K.ringGoneAfter)) console.log('ring runs', JSON.stringify({ rq0, rq, r }));
  r = await runEvent({ kind: 'timed', ring: true, at: { sx: 0.5, sy: 0.5 }, open: 6, close: 8 }, tapOnce);
  K.ringTooSoon = r.ok === false && r.early === true;
  const qf = await p.evaluate(() => { window.__qfxO.disconnect(); return { list: window.__qfx, inside: !!document.getElementById('evQuickFx').closest('#event') }; });
  K.quickAnswerAbsent = qf0 === 0;
  K.quickAnswerSeen = !qf.inside && qf.list.length === 3 && qf.list.every(x => x.drawn === true) && qf.list.map(x => x.cls).join() === 'hit,miss,miss'
    && new Set(qf.list.map(x => x.word)).size === 3 && qf.list.every(x => x.word.length > 2);
  K.quickAnswerGone = await until(() => getComputedStyle(document.getElementById('evQuickFx')).display === 'none', 20000).then(() => true, () => false);
  if (!(K.ringTooSoon && K.quickAnswerAbsent && K.quickAnswerSeen && K.quickAnswerGone)) console.log('quick answer', JSON.stringify({ qf0, qf, r }));
  /* (24 Dec 2026, the finale's fall played on a phone: its mark stood half off the page, its words cut) THE MARK, ITS WORDS AND ITS ANSWER'S WORD ARE WHOLE ON THE PAGE for a thing past the
     screen's edge: the place handed in stands far to the left of the picture, the words long */
  let rw = null;
  const farLeft = await p.evaluate(() => { const c = window.__enc.camera; c.updateMatrixWorld(true); const m = c.matrixWorld.elements; return { x: m[12] - m[8] * 3 - m[0] * 12, y: m[13] - m[9] * 3 - m[1] * 12, z: m[14] - m[10] * 3 - m[2] * 12 }; });
  await p.evaluate(() => { window.__qfw = null; const fx = document.getElementById('evQuickFx'); window.__qfwO = new MutationObserver(() => { if (!/^(hit|miss)$/.test(fx.className)) return;
    Promise.resolve().then(() => { const q = fx.querySelector('.qword').getBoundingClientRect(); window.__qfw = [Math.round(q.left), Math.round(q.right)]; }); }); window.__qfwO.observe(fx, { attributes: true, attributeFilter: ['class'] }); });
  r = await runEvent({ kind: 'timed', ring: true, at: farLeft, word: 'Tap to hold on to her arm', open: 0.2, close: 6 }, async () => {
    await untilT(0.4);
    rw = await p.evaluate(() => { const b = (s) => { const q = document.querySelector(s).getBoundingClientRect(); return [Math.round(q.left), Math.round(q.right)]; }; return { dot: b('#evQuick .qdot'), word: b('#evQuick .qword'), W: innerWidth }; });
    await ptr('pointerdown', 630, 420, { id: 63 }); await ptr('pointerup', 630, 420, { id: 63 });
  });
  const rwA = await p.evaluate(() => { window.__qfwO.disconnect(); return window.__qfw; });
  K.ringWhole = r.ok === true && !!rw && (rw.dot[0] + rw.dot[1]) / 2 >= 37 && rw.word[0] >= 0 && rw.word[1] <= rw.W && rw.word[1] - rw.word[0] > 60 && !!rwA && rwA[0] >= 0 && rwA[1] <= rw.W;
  if (!K.ringWhole) console.log('ring whole', JSON.stringify({ rw, rwA, farLeft, r }));
  /* v33.0 · DON'T MOVE (the hold kind's opt-in `ring`): absent, nothing of it; asked for, a ring where the finger came down,
     warming as it drifts; held still for its time it holds; drifted past the limit it is a flinch */
  /* STILL-PROOF */
  let st0 = null;
  r = await runEvent({ kind: 'hold', secs: 1.0, grace: 5, drift: 8 }, async () => {
    st0 = await p.evaluate(() => ({ hidden: document.getElementById('evStill').classList.contains('hide'), noClass: !document.getElementById('event').classList.contains('still') }));
    await ptr('pointerdown', 300, 300, { id: 71 }); await untilEv(evGone, null, 30000); await ptr('pointerup', 300, 300, { id: 71 });
  });
  K.stillAbsent = !!st0 && st0.hidden && st0.noClass && r.ok === true;
  let st1 = null;
  r = await runEvent({ kind: 'hold', ring: true, secs: 1.2, grace: 5, drift: 8 }, async () => {
    await ptr('pointerdown', 300, 300, { id: 72 });
    await untilT(0.2);
    /* (22 Dec 2026: on a box drawing a frame in half a second the event's clock was past 0.2 s before the press was sent, so the ring was read before the frame that draws it at
       the finger: still in the screen's middle, still `up`. Observed, never sampled: wait for the frame that takes `up` off, five seconds at most; a ring that never follows the
       finger is still a failure) */
    await untilEv(() => !document.getElementById('evStill').classList.contains('up'), null, 5000);
    st1 = await p.evaluate(() => { const el = document.getElementById('evStill'), q = el.querySelector('.stRing').getBoundingClientRect();
      return { shown: !el.classList.contains('hide'), cx: (q.left + q.right) / 2, cy: (q.top + q.bottom) / 2, w: q.width,
               cls: document.getElementById('event').classList.contains('still'), up: el.classList.contains('up') }; });
    await untilEv(evGone, null, 30000); await ptr('pointerup', 300, 300, { id: 72 });
  });
  K.stillShown = !!st1 && st1.shown && st1.cls && !st1.up && Math.abs(st1.cx - 300) < 2 && Math.abs(st1.cy - 300) < 2 && st1.w > 80;
  K.stillHeld = r.ok === true;
  let st2 = null;
  r = await runEvent({ kind: 'hold', ring: true, secs: 6, grace: 5, drift: 8 }, async () => {
    await ptr('pointerdown', 300, 300, { id: 73 });
    await untilT(0.2);
    await ptr('pointermove', 305, 300, { id: 73 });   // (5 px: inside the limit, the ring warmer)
    await settle();
    st2 = await p.evaluate(() => { const el = document.getElementById('evStill'); return { k: +getComputedStyle(el).getPropertyValue('--sk'), near: el.classList.contains('near') }; });
    await ptr('pointermove', 312, 300, { id: 73 });   // (12 px: past it, a flinch)
    await untilEv(evGone, null, 30000); await ptr('pointerup', 312, 300, { id: 73 });
  });
  K.stillFlinch = r.ok === false && !!st2 && st2.k > 0.5 && st2.k < 0.8 && st2.near;
  /* (23 Dec 2026, R125's debug: ONE FINGER'S. With one finger kept still, a second that lands elsewhere, moves and lifts (the other
     thumb of the hands that hold the phone) is nothing to it: until build 169 its lift was a flinch) */
  r = await runEvent({ kind: 'hold', ring: true, secs: 1.6, grace: 5, drift: 8 }, async () => {
    await ptr('pointerdown', 300, 300, { id: 74 }); await untilT(0.2);
    await ptr('pointerdown', 520, 420, { id: 75 }); await ptr('pointermove', 560, 470, { id: 75 }); await settle(); await ptr('pointerup', 560, 470, { id: 75 });
    await untilEv(evGone, null, 30000); await ptr('pointerup', 300, 300, { id: 74 });
  });
  K.stillOneFinger = r.kind === 'hold' && r.ok === true;
  if (!K.stillOneFinger) console.log('still, a second finger', JSON.stringify(r));
  /* (R125's debug, 23 Dec 2026: FOUR MORE WAYS A PLAYER WHO DID AS HE WAS TOLD WAS CHARGED WITH A FLINCH. The finger that pressed START, kept down as its words say, is the hold; Space held with a hand resting
     on the mouse is still from where the mouse's first move finds it, and lost only to a real push; a finger the system takes, a call or another app, is asked for again. And a tap on START, lifted, is no hold) */
  await ptr('pointerdown', 300, 300, { id: 76 });
  r = await runEvent({ kind: 'hold', ring: true, secs: 1.2, grace: 2.5, drift: 8 }, async () => { await untilEv(evGone, null, 30000); });
  await ptr('pointerup', 300, 300, { id: 76 });
  K.stillKeptDown = r.kind === 'hold' && r.ok === true;
  const r76 = r;
  r = await runEvent({ kind: 'hold', ring: true, secs: 1.6, grace: 5, drift: 8 }, async () => {
    await untilT(0.1); await p.keyboard.down('Space'); await untilT(0.4); await ptr('pointermove', 700, 200, { id: 1, pt: 'mouse' }); await settle(); await ptr('pointermove', 702, 201, { id: 1, pt: 'mouse' });
    await untilEv(evGone, null, 30000); await p.keyboard.up('Space'); });
  K.stillKeyMouse = r.kind === 'hold' && r.ok === true;
  const r77 = r;
  r = await runEvent({ kind: 'hold', ring: true, secs: 6, grace: 5, drift: 8 }, async () => {
    await untilT(0.1); await p.keyboard.down('Space'); await untilT(0.4); await ptr('pointermove', 700, 200, { id: 1, pt: 'mouse' }); await settle(); await ptr('pointermove', 740, 230, { id: 1, pt: 'mouse' });
    await untilEv(evGone, null, 30000); await p.keyboard.up('Space'); });
  K.stillKeyPushed = r.ok === false;
  let live = null;
  r = await runEvent({ kind: 'hold', ring: true, secs: 1.4, grace: 5, drift: 8 }, async () => {
    await untilT(0.1); await ptr('pointerdown', 300, 300, { id: 78 }); await untilT(0.5); await ptr('pointercancel', 300, 300, { id: 78 }); await untilT(0.8);
    live = await p.evaluate(() => { const d = window.__enc.kitDebug().event; return !!d && d.kind === 'hold' && !d.down; });
    await ptr('pointerdown', 340, 320, { id: 79 }); await untilEv(evGone, null, 30000); await ptr('pointerup', 340, 320, { id: 79 }); });
  K.stillTakenAway = live === true && r.kind === 'hold' && r.ok === true;
  /* (v35.0, 25 Dec 2026: and a KEY the window let go as he left it, Space held and another window brought up: asked for again) */
  let liveKey = null; const r79 = await runEvent({ kind: 'hold', ring: true, secs: 1.4, grace: 5, drift: 8 }, async () => {
    await untilT(0.1); await p.keyboard.down('Space'); await untilT(0.5); await p.evaluate(() => { dispatchEvent(new Event('blur')); }); await untilT(0.8);
    liveKey = await p.evaluate(() => { const d = window.__enc.kitDebug().event; return !!d && d.kind === 'hold' && !d.down; });
    await p.keyboard.up('Space'); await p.keyboard.down('Space'); await untilEv(evGone, null, 30000); await p.keyboard.up('Space'); });
  K.stillKeyTaken = liveKey === true && r79.kind === 'hold' && r79.ok === true;
  if (!K.stillKeyTaken) console.log('stillKeyTaken parts:', JSON.stringify({ liveKey, r79 }));
  if (!(K.stillKeptDown && K.stillKeyMouse && K.stillKeyPushed && K.stillTakenAway)) console.log('still, as he was told', JSON.stringify({ r76, r77, live, r }));
  K.stillGoneAfter = await p.evaluate(() => document.getElementById('evStill').classList.contains('hide') && !document.getElementById('event').classList.contains('still'));
  if (!(K.stillAbsent && K.stillShown && K.stillHeld && K.stillFlinch && K.stillGoneAfter)) console.log('still runs', JSON.stringify({ st0, st1, st2, r }));
  /* STILL-PROOF-END */
  /* v33.0 · THE MOTH (the ninety-second seam): absent, nothing drawn; called, its lamp up, the sheet's words beside it and
     the moth on its way; gone again on its own; a chapter's own words. (kitReset taking it away is checked further down,
     beside the other resets in play, mothClearedByReset: a kitReset here cleared the conduct the card's check reads,
     conductOnCard, the first run of this block, 17 Dec 2026, as the shove's did before it) */
  K.mothAbsent = await p.evaluate(() => { const m = document.getElementById('moth'); return !!m && !m.classList.contains('on') && getComputedStyle(m).display === 'none'; });
  const mo = await p.evaluate(() => { const E = window.__enc, ok = E.kit.moth({ say: true, secs: 2 }), m = document.getElementById('moth');
    return { ok, on: m.classList.contains('on'), said: m.classList.contains('said'), words: m.querySelector('.msay').textContent,
             shown: getComputedStyle(m).display !== 'none', anim: getComputedStyle(m.querySelector('.mbug')).animationName }; });
  K.mothShown = mo.ok === true && mo.on && mo.said && mo.shown && mo.words === 'This will change what happens.' && mo.anim === 'mFly';
  K.mothGone = await until(() => !document.getElementById('moth').classList.contains('on'), 20000).then(() => true, () => false);
  const mo2 = await p.evaluate(() => { window.__enc.kit.moth({ say: 'Own words', secs: 1.6 }); const m = document.getElementById('moth');
    return { w: m.querySelector('.msay').textContent, on: m.classList.contains('on') }; });
  K.mothOwnWords = mo2.w === 'Own words' && mo2.on === true;
  await until(() => !document.getElementById('moth').classList.contains('on'), 20000).catch(() => {});
  if (!(K.mothAbsent && K.mothShown && K.mothGone && K.mothOwnWords)) console.log('moth', JSON.stringify({ mo, mo2 }));
  /* v33.0 · THE CARD OVER THE PICTURE (the hundred-and-third seam, a chapter's `cardOver`): asked as every chapter asks it,
     the card is black and covers the world once it is in, exactly as before; asked over the picture, it carries `over`,
     the world is drawn on under it and the HUD is kept back; both go, and hand on, as the card always did */
  {
    const card = (over) => p.evaluate((over) => new Promise(res => { const E = window.__enc, el = document.getElementById('chapter'); let done = false, seen = null;
      E.chapterCard(() => { done = true; }, true, over);
      const look = () => { if (el.style.opacity === '1' && !seen) seen = { over: el.classList.contains('over'), covered: E.worldCovered(), bg: getComputedStyle(el).backgroundImage,
          hud: document.getElementById('hud').classList.contains('hide') }; if (done) res({ seen, after: { hidden: el.classList.contains('hide'), over: el.classList.contains('over') } }); else setTimeout(look, 50); };
      look(); }), over);
    const c0 = await card(false), c1 = await card(true);
    K.cardOverAbsent = !!c0.seen && c0.seen.over === false && c0.seen.covered === true && c0.seen.bg === 'none' && c0.after.hidden === true;
    K.cardOverOn = !!c1.seen && c1.seen.over === true && c1.seen.covered === false && /gradient/.test(c1.seen.bg) && c1.seen.hud === true && c1.after.hidden === true && c1.after.over === false;
    if (!(K.cardOverAbsent && K.cardOverOn)) console.log('cardOver', JSON.stringify({ c0, c1 }));
    await p.evaluate(() => { document.getElementById('hud').classList.remove('hide'); });
  }
  /* v33.0 · THE NIGHT'S MAP (the ninety-ninth seam, R33 of episode 5 chapter 5, the AAA pass's D4): a briefing that names
     no `map` draws none; one that names three rows draws them as a road (a gold node where good, a dim red ring where not,
     bone where neither; the road not taken under its row behind a lock, a list as several; the note), every word as given,
     the briefing's own words after it; START takes it away with the briefing */
  {
    const look = () => p.evaluate(() => { const m = document.getElementById('evMap');
      return { shown: !!m && !m.classList.contains('hide') && getComputedStyle(m).display !== 'none', rows: m ? [...m.querySelectorAll('.mrow')].map(r => ({
        cls: r.className, what: (r.querySelector('.mwhat') || {}).textContent || '', took: (r.querySelector('.mtook') || {}).textContent || '',
        not: [...r.querySelectorAll('.mnot')].map(x => x.textContent), note: (r.querySelector('.mnote') || {}).textContent || '' })) : [],
        prompt: document.getElementById('evPrompt').textContent }; });
    await p.evaluate(() => { window.__mapR = undefined; const pr = window.__enc.kit.event({ kind: 'guard', label: 'PLAIN', brief: 'A plain briefing with no map at all.' });
      if (pr && pr.then) pr.then(r => { window.__mapR = r; }); });
    await p.waitForFunction(() => document.body.classList.contains('evbrief'), null, { timeout: 30000, polling: 50 }).catch(() => {});
    const m0 = await look();
    K.mapAbsent = m0.shown === false && m0.rows.length === 0;
    await p.evaluate(() => window.__enc.evPress()); await p.waitForFunction(() => window.__mapR !== undefined, null, { timeout: 30000, polling: 50 }).catch(() => {});
    await p.evaluate(() => { window.__mapR = undefined; const pr = window.__enc.kit.event({ kind: 'guard', label: 'THE NIGHT', brief: 'Your night: S',
        map: [{ what: 'In your room', took: 'Stay quiet.', not: 'Say: Hello?', note: 'It never heard you.', good: true },
              { what: 'When she fell', took: 'She fell and hurt her wrist.', good: false },
              { what: 'Your answer', took: 'Wait outside.', not: ['Leave now.', 'Talk to it.'] }] });
      if (pr && pr.then) pr.then(r => { window.__mapR = r; }); });
    await p.waitForFunction(() => document.body.classList.contains('evbrief'), null, { timeout: 30000, polling: 50 }).catch(() => {});
    const m1 = await look(), R = m1.rows;
    K.mapShown = m1.shown && R.length === 3 && /good/.test(R[0].cls) && /bad/.test(R[1].cls) && !/good|bad/.test(R[2].cls)
      && R[0].what === 'In your room' && R[0].took === 'Stay quiet.' && R[0].not.length === 1 && R[0].not[0] === 'Say: Hello?' && R[0].note === 'It never heard you.'
      && R[1].not.length === 0 && R[1].note === '' && R[2].not.join('|') === 'Leave now.|Talk to it.' && m1.prompt === 'Your night: S';
    await p.evaluate(() => window.__enc.evPress()); await p.waitForFunction(() => window.__mapR !== undefined, null, { timeout: 30000, polling: 50 }).catch(() => {});
    const m2 = await look();
    K.mapGoneAfter = m2.shown === false && m2.rows.length === 0;
    if (!(K.mapAbsent && K.mapShown && K.mapGoneAfter)) console.log('map', JSON.stringify({ m0, m1, m2 }));
  }
  /* v30.0 (R33, opt-in): EACH BAR TOLD ONCE, IN ORDER, AS ITS HEAD COMES INTO VIEW: never before a whole crossing (1.5 s here)
     ahead of its head, and before its head reaches its circle; a chord's two told in lane order; no run above ever asked for it
     (each of their checks unchanged) */
  r = await runEvent({ kind: 'rhythm', chart: [{ lane: 2, t0: 2.0, t1: 2.5 }, { lane: 0, t0: 3.0, t1: 3.5 }, { lane: 1, t0: 3.0, t1: 3.4 }], guard: 0, catchWin: 0.3,
                       fall0: 1.5, fall1: 1.5, cost: 0, missCost: 0, secs: 600, spawnTag: '__rs' }, null);
  { const SP = await p.evaluate(() => window.__rs || []);
    K.rhythmSpawn = r.kind === 'rhythm' && SP.length === 3 && SP.map(q => q.i).join() === '0,1,2' && SP.map(q => q.lane).join() === '2,0,1'
      && SP.every(q => q.t >= q.t0 - 1.5 - 1e-3 && q.t <= q.t0);
    if (!K.rhythmSpawn) console.log('rhythm spawn', JSON.stringify({ r, SP })); }
  /* THE CHART IT MAKES (episode 5 chapter 2's numbers): every head on the half-beat grid; no lane's bars overlapping; closer
     together and shorter at the end than at the start; two lanes at once only past `chordFrom`, and some there; the highway
     faster at the end */
  await p.evaluate(() => { window.__enc.kit.event({ kind: 'rhythm', bpm: 120.02, beat0: 0.4791, first: 3.48, len: 92, seed: 52, fall0: 2, fall1: 0.95 }); });
  await untilEv(() => { const d = window.__enc.kitDebug().event; return !!d && d.started && d.rNotes > 0; });
  const CH = await p.evaluate(() => window.__enc.kitDebug().event.rChart);
  await p.evaluate(() => window.__enc.kit.abortEvent()); await settle();
  { const B = 60 / 120.02, b0 = 0.4791, heads = [...new Set(CH.map(n => n[1]))].sort((a, b) => a - b);
    const onGrid = CH.every(n => Math.abs(((n[1] - b0) / B) * 2 - Math.round(((n[1] - b0) / B) * 2)) < 1e-3);
    const byLane = [0, 1, 2].map(l => CH.filter(n => n[0] === l).sort((a, b) => a[1] - b[1]));
    const noOverlap = byLane.every(L => L.every((n, i) => i === 0 || n[1] >= L[i - 1][2] + 0.5 * B - 1e-3));
    const q = (lo, hi) => { const h = heads.filter(t => t >= lo && t < hi); const g = h.slice(1).map((t, i) => t - h[i]); return g.reduce((a, b) => a + b, 0) / Math.max(1, g.length); };
    const holdOf = (lo, hi) => { const n = CH.filter(x => x[1] >= lo && x[1] < hi); return n.reduce((a, x) => a + x[2] - x[1], 0) / Math.max(1, n.length); };
    const t0 = 3.48, L = 92 - t0, early = [t0, t0 + L / 4], late = [92 - L / 4, 92.01];
    const chordsAt = heads.filter(t => CH.filter(n => n[1] === t).length > 1);
    const firstChord = chordsAt.length ? chordsAt[0] : 999;
    K.rhythmChartGrid = CH.length > 60 && onGrid && noOverlap;
    K.rhythmChartHarder = q(...early) > 2 * q(...late) && holdOf(...early) > 1.5 * holdOf(...late) && firstChord >= t0 + 0.3 * L - 1e-6 && chordsAt.filter(t => t >= late[0]).length >= 3;
    if (!K.rhythmChartGrid || !K.rhythmChartHarder) console.log('rhythm chart', JSON.stringify({ n: CH.length, onGrid, noOverlap, gapEarly: q(...early), gapLate: q(...late), holdEarly: holdOf(...early), holdLate: holdOf(...late), firstChord, chordsLate: chordsAt.filter(t => t >= late[0]).length })); }
}
console.log('rhythm:', JSON.stringify(Object.fromEntries(Object.entries(K).filter(([k]) => /^rhythm/.test(k)))));
/* (the pin held on through the surface's checks and the films after it, to the tag block's own: their minutes on this box
   drained her sanity to a faint, and the tag block's first check found its button under the loss card: build 10's run read
   state 'lost', body.cardup. Held off, __noPin, only while the slip's floor is read) */
await p.evaluate(() => { window.__enc.stats.sanity = 100; });
await lbl('surface');
/* S39 · SURFACE: a finger dragging up climbs back; left alone it slips — sanity paid, never under the floor — and
   after `secs` it gives up for him (never a soft-lock) */
r = await runEvent({ kind: 'surface', secs: 40, start: 0.3, sink: 0.04, pull: 0.04, goal: 0.8, hold: 0.2, lead: 0.2 }, async () => {
  K.surfaceGauge = await p.evaluate(() => !document.getElementById('evSurface').classList.contains('hide'));
  for (let i = 0; i < 12; i++) {
    await ptr('pointerdown', C.x, C.y + 150); for (let k = 1; k <= 4; k++) await ptr('pointermove', C.x, C.y + 150 - 75 * k); await ptr('pointerup', C.x, C.y - 150);
    if (await p.evaluate(() => window.__evR !== null)) break;
  }
});
K.surfaceDragWins = r.kind === 'surface' && r.ok === true && !r.gaveUp && r.score > 0;
/* (the fixture's own ghost drains sanity the whole time, so the slip is read from what IT charged, and the floor at
   the moment it charged) */
/* (held off the full pin while the floor is read, but never left to faint: the ghost's drain took a sanity the slips had
   brought to their floor of 10 on to nothing, and the tag block's check found its button under the loss card: build 10's
   fifth run. A pin at 10.5, four times a second, keeps him standing and can never hide a slip charged under the floor,
   which the slip's own callback reads the moment it is charged) */
await p.evaluate(() => { const E = window.__enc; window.__noPin = true; window.__lowPin = setInterval(() => { if (E.stats.sanity < 10.5) E.stats.sanity = 10.5; }, 250);
  E.stats.sanity = 30; window.__sanAtSlip = null; });
r = await runEvent({ kind: 'surface', secs: 2.4, start: 0.3, sink: 0.6, pull: 0.2, pullGap0: 0.5, pullGap1: 0.6, floorK: 0.2, slip: 25, minSanity: 10, lead: 0.1,
                     slipTag: '__surfSlip' }, null);
const sanFloor = await p.evaluate(() => window.__sanAtSlip);
K.surfaceGivesUp = r.ok === true && r.gaveUp === true && r.score === 0;
K.surfaceSlipCosts = r.slips >= 1 && r.slipPaid > 0;
K.surfaceFloorHolds = sanFloor !== null && sanFloor >= 10 - 1e-9;
await p.evaluate(() => { clearInterval(window.__lowPin); window.__noPin = false; window.__enc.stats.sanity = 100; });
r = await runEvent({ kind: 'surface', secs: 40, start: 0.5, sink: 0.02, pull: 0.02, goal: 0.8, hold: 0.2, keyRise: 0.08, lead: 0.2 }, async () => {
  for (let i = 0; i < 40; i++) { await p.keyboard.press('KeyW'); if (await p.evaluate(() => window.__evR !== null)) break; }
});
K.surfaceKeys = r.ok === true && !r.gaveUp;
/* and INSIDE A FILM: the climb film pauses on it (api.eventWait), then goes on and hands back to play */
K.surfaceInFilm = await p.evaluate(() => { window.__climbR = null; const e = window.__enc;
  return e.kit.film('climb', { onDone: () => e.kit.fade(0, 0.3) }); });
if (K.surfaceInFilm) {
  K.surfaceInFilm = await until(() => window.__climbR !== null && window.__enc.getState() === 'play', 90000).then(() => true, () => false)
    && await p.evaluate(() => window.__climbR.kind === 'surface' && window.__climbR.ok === true);
  await until(() => window.__enc.kit.getFade() < 0.02, 30000).catch(() => {});
}
/* and each briefing SHOWS its game (Chad's v18.2 rule): the kind's own picture — a fingertip circling a cap, a ring
   filling under a pressing finger, a mark climbing its gauge */
for (const [kind, pic, extra] of [['craft', 'twist', { steps: [{ g: 'tap' }] }], ['yield', 'press', { fill: 0.2 }], ['surface', 'surface', { secs: 0.6 }],
                                  ['breath', 'breath', { breaths: [{ enough: 0.3, edge: 60 }], lead: 0.1 }],     // (v26.0: and a ring opening under a held finger)
                                  ['gate', 'gate', { breaths: [{ enough: 0.3, edge: 60 }], lead: 0.1 }]]) {      // (v26.3: and a gate dragged open and shut)
  let shown = false;
  r = await runEvent(Object.assign({ kind, brief: 'How it is played.' }, extra), async () => {
    shown = await p.evaluate(pic => { const dm = document.getElementById('evDemo');
      return dm.className === pic && getComputedStyle(dm).display !== 'none'; }, pic);
    await tapOnce();                      // START
    if (kind === 'craft') { await p.waitForTimeout(300); await tapOnce(); }
    if (kind === 'yield') { await press(); await untilEv(evGone, null, 30000); await release(); }
    if (kind === 'breath') { await untilEv(() => { const d = window.__enc.kitDebug().event; return !d || d.bState === 'wait'; }); await press();
      await untilEv(() => { const d = window.__enc.kitDebug().event; return !d || (d.bState === 'open' && d.bk >= d.bE); }); await release(); }
    if (kind === 'gate') { await untilEv(() => { const d = window.__enc.kitDebug().event; return !d || d.bState === 'wait'; }); await gateDrag(1);
      await untilEv(() => { const d = window.__enc.kitDebug().event; return !d || (d.bState === 'open' && d.bk >= d.bE); }); await gateDrag(-1); }
  });
  K['brief_' + kind] = shown && r.ok === true;
}
await lbl('noskip');
/* S41 · a film with noSkip: past the 3.0 s mark there is no Skip button, and the keys and the skip do nothing; it
   ends by itself and hands back. The same film without it shows its Skip (unchanged). */
K.noSkipFilm = await p.evaluate(() => { const e = window.__enc; window.__filmDone = null;
  return e.kit.film('probe', { noSkip: true, onDone: (r) => { window.__filmDone = { skipped: !!r.skipped }; e.kit.fade(0, 0.3); } }); });
if (K.noSkipFilm) {
  await until(() => window.__enc.cine.t() > 3.1, 60000).catch(() => {});
  K.noSkipNoButton = await p.evaluate(() => window.__enc.cine.noSkip() === true && window.__enc.cine.skipShown() === false);
  await p.keyboard.press('Escape'); await p.keyboard.press('Space');
  await p.evaluate(() => document.getElementById('cineSkip').click());     // even a click on the (hidden) button
  /* (what it proves read exactly: still playing, or ended by itself, never skipped: the film is 3.6 s long and on this box,
     a frame a second, it could end of itself between the keys and the read; build 10's sixth run read 'play' there) */
  K.noSkipIgnoresKeys = await p.evaluate(() => window.__enc.getState() === 'cine' || (!!window.__filmDone && window.__filmDone.skipped === false));
  K.noSkipEndsItself = await until(() => window.__filmDone && window.__enc.getState() === 'play', 60000).then(() => true, () => false)
    && await p.evaluate(() => window.__filmDone.skipped === false);
  await until(() => window.__enc.kit.getFade() < 0.02, 30000).catch(() => {});
}
K.skipStillShows = await p.evaluate(() => { const e = window.__enc; window.__filmDone = null;
  return e.kit.film('probe', { onDone: () => { window.__filmDone = true; e.kit.fade(0, 0.3); } }); });
if (K.skipStillShows) {
  await until(() => window.__enc.cine.t() > 3.1, 60000).catch(() => {});
  K.skipStillShows = await p.evaluate(() => window.__enc.cine.noSkip() === false && window.__enc.cine.skipShown() === true);
  await p.evaluate(() => document.getElementById('cineSkip').click());
  await until(() => window.__filmDone && window.__enc.getState() === 'play', 60000).catch(() => {});
  await until(() => window.__enc.kit.getFade() < 0.02, 30000).catch(() => {});
}
/* S41 · sealedBefore: a chapter's read-only question to the progress store */
K.sealedBefore = await p.evaluate(() => {
  const KEY = 'mz.encounters.progress', was = localStorage.getItem(KEY), st = window.__enc.stage;
  try {
    localStorage.setItem(KEY, JSON.stringify({ reached: 'ch2', sealed: { ch1: { score: 70, rank: 'B' } }, t: Date.now() }));
    return st.sealedBefore('ch1') === true && st.sealedBefore('ch2') === false;
  } finally { if (was === null) localStorage.removeItem(KEY); else localStorage.setItem(KEY, was); }
});
await lbl('poses');
/* S40 · THE POSES. From idle, asking for k 0 writes nothing at all (bit for bit); every pose draws (the arm moves, a
   two-handed pose shows the left hand, a one-handed one does not); eased in and back out, the arm ends EXACTLY where
   it began; kit.pray on over a pose eases to the clasp and hands it to kit.pray; the child's clasp is lower; the
   left hand holds a thing and lets it go; kitReset clears a pose. */
await until(() => window.__enc.getState() === 'play', 30000).catch(() => {});
const arm0 = await p.evaluate(() => window.__enc.armNow());
await p.evaluate(() => window.__enc.kit.handPose('reach', 0));
await p.waitForTimeout(700);
K.hposeZeroWritesNothing = JSON.stringify(await p.evaluate(() => window.__enc.armNow())) === JSON.stringify(arm0)
  && await p.evaluate(() => window.__enc.hpose().on === false);
const POSES = { reach: false, place: false, bottle: true, straw: true, lighter: true, hips: true, cross: true, peek: true, mouth: true, pray: true, small: true };
let drew = true;
await p.evaluate(a0 => { window.__a0 = a0; }, arm0);
for (const [name, two] of Object.entries(POSES)) {
  await p.evaluate(n => window.__enc.kit.handPose(n, 1, { secs: 0 }), name);
  const ok = await p.waitForFunction(([n, two]) => { const e = window.__enc, a = e.armNow(), h = e.hpose();
    return h.on && h.name === n && a.lv === two && Math.hypot(a.rp[0] - window.__a0.rp[0], a.rp[1] - window.__a0.rp[1], a.rp[2] - window.__a0.rp[2]) > 0.005; },
    [name, two], { timeout: 20000, polling: 100 }).then(() => true, () => false);
  if (!ok) { drew = false; console.log('pose did not draw', name, JSON.stringify(await p.evaluate(() => ({ h: window.__enc.hpose(), a: window.__enc.armNow() })))); }
}
K.hposeEachDraws = drew;
await p.evaluate(() => window.__enc.kit.handPose(null, 0, { secs: 0.3 }));
await until(() => window.__enc.hpose().on === false, 20000).catch(() => {});
await p.waitForTimeout(400);
K.hposeBackExactly = await p.evaluate(a0 => {
  // the same turn: the same four numbers, or all four negated (a slerp may land on either)
  const a = window.__enc.armNow(), same = (q, r) => q.every((v, i) => v === r[i]) || q.every((v, i) => v === -r[i]);
  return a.rp.every((v, i) => v === a0.rp[i]) && same(a.rq, a0.rq) && a.rf.every((q, i) => same(q, a0.rf[i])) && a.lv === false;
}, arm0);
await p.evaluate(() => window.__enc.kit.handPose('lighter', 1, { secs: 0.2 }));
await until(() => window.__enc.hpose().u >= 1, 20000).catch(() => {});
await p.evaluate(() => window.__enc.kit.pray(true, { secs: 0.3 }));
K.hposeToPray = await until(() => { const e = window.__enc; return e.hpose().on === false && e.prayDebug().k === 1 && e.kit.praying(); }, 20000).then(() => true, () => false);
await p.evaluate(() => window.__enc.kit.pray(false, { secs: 0 }));
await p.waitForTimeout(400);
await p.evaluate(() => window.__enc.kit.pray(true, { secs: 0, small: true }));
K.praySmall = await until(() => Math.abs(window.__enc.prayDebug().ay - (-0.33)) < 1e-3, 20000).then(() => true, () => false);
await p.evaluate(() => window.__enc.kit.pray(false, { secs: 0 }));
K.holdLeft = await p.evaluate(() => { const e = window.__enc, o = new (e.handsRoot.constructor)();
  e.kit.hold(o, { hand: 'left' }); const a = e.armNow(), held = a.heldL && e.kit.holding('left') === o && !e.kit.holding();
  e.kit.hold(null); const b = e.armNow(); return held && !b.heldL && !b.held; });
/* (CP6) where a palm is — kit.handPalm, by the very rule a pose's `rel` is measured with: at the bottle pose the right
   palm stands `rel` from the left (a palm read off the arm's own frame was 10 cm out) — and `sx`, both hands moved
   across so the named palm stands at that share of the half-width at its depth, on any screen */
await p.evaluate(() => window.__enc.kit.handPose('bottle', 1, { secs: 0, p: 0 }));
await until(() => { const h = window.__enc.hpose(); return h.on && h.name === 'bottle' && h.u >= 1; }, 20000).catch(() => {});
/* (CP7: both POLL — read after a fixed wait they failed under a loaded box, where 0.3 s can hold no drawn frame and the
   0.6 s ease to `sx` is two thirds done after 0.4: the v8.7 law, written into CP6's own checks) */
K.handPalmRel = await until(() => { const e = window.__enc, L = e.kit.handPalm('left'), R = e.kit.handPalm('right');
  if (!L || !R) return false;
  const rel = e.hposeTable.bottle.r.rel;
  return Math.hypot(R.x - L.x - rel[0], R.y - L.y - rel[1], R.z - L.z - rel[2]) < 0.01; }, 20000).then(() => true, () => false);
await p.evaluate(() => window.__enc.kit.handPose('bottle', 1, { p: 0, sx: 0.3 }));
K.handPoseSx = await until(() => { const R = window.__enc.kit.handPalm('right'); if (!R) return false;
  const share = R.x / (Math.tan(26 * Math.PI / 180) * Math.abs(R.z) * (innerWidth / innerHeight));
  return Math.abs(share - 0.3) < 0.05; }, 20000).then(() => true, () => false);
await p.evaluate(() => window.__enc.kit.handPose(null, 0, { secs: 0 }));
await until(() => window.__enc.hpose().on === false, 20000).catch(() => {});
/* a film takes a pose back on its first frame (it draws its own with api.handPose) */
await p.evaluate(() => window.__enc.kit.handPose('cross', 1, { secs: 0 }));
await until(() => window.__enc.hpose().on && window.__enc.armNow().lv, 20000).catch(() => {});
K.hposeTakenByFilm = await p.evaluate(() => { const e = window.__enc; window.__filmDone = null;
  const ok = e.kit.film('probe', { onDone: () => { window.__filmDone = true; e.kit.fade(0, 0.3); } });
  return ok && e.hpose().on === false; });
await until(() => window.__filmDone && window.__enc.getState() === 'play', 60000).catch(() => {});
await until(() => window.__enc.kit.getFade() < 0.02, 30000).catch(() => {});
K.hposeFilmHandsBack = await p.evaluate(a0 => { const a = window.__enc.armNow(); return a.lv === false && a.rp.every((v, i) => v === a0.rp[i]); }, arm0);

/* ---- v28.0: THE TAG MODE AND ITS SEAMS (60 to 65), on the fixture's plain-shapes fight --------------------------------
   docs/V28.0-SEAMS.md is the reference; docs/V28.0-E4C5-PLAN.md §12 the proofs asked of each seam. The parts of every check
   are kept in window.__tag (and printed when one fails). Real input wherever a player's input is the thing proved: the keys
   and the mouse through the browser (CDP), the touches on the phone page below; the fixture's own verbs where the chapter is
   the one that acts. Sanity is never compared live (the fixture's ghost drains it on wall time): what the mode HOLDS is
   compared with what a save would write, and what a retry gives back is read the moment the card hands back */
await lbl('tag');
/* (sanity PINNED for the whole block, as every block before it is: her drain runs on wall time, about 0.8 a second, and
   these checks wait for what they prove, minutes in all. Nothing here tests sanity but the red edge, which sets its own
   and puts it back, with the pin held off while it looks) */
await p.evaluate(() => { const E = window.__enc; clearInterval(window.__evPin); E.stats.sanity = 100;
  window.__tagPin = setInterval(() => { if (!window.__noPin && E.stats.sanity < 50) E.stats.sanity = 100; }, 1000); });
/* (the mouse free, as a player who presses Esc has it: under the walk's pointer lock every click is the lens's, and a
   button of the chapter's own is pressed by its key there; the block's clicks are a free mouse's) */
await p.evaluate(() => document.exitPointerLock?.());
await p.waitForFunction(() => !document.pointerLockElement, null, { timeout: 20000 }).catch(() => {});
/* (a trace of the mode's state while the block runs, printed when a check of it fails: [seconds, state, on, live, played,
   a minigame open, the check last begun]) */
await p.evaluate(() => { const E = window.__enc; window.__tagTrace = []; let last = '';
  window.__tagTraceT = setInterval(() => { const T = E.tag(), s = [E.getState(), T.on, T.live, T.played, !!E.kitDebug().event].join(' ');
    if (s !== last) { window.__tagTrace.push([Math.round(performance.now() / 100) / 10, s, window.__lbl || '']); last = s; if (window.__tagTrace.length > 400) window.__tagTrace.shift(); } }, 150); });
const tagParts = {};
const TAG_HELP = `
  const E = window.__enc, kit = E.kit, st = E.stage, F = st.fight;
  const frames = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  const poll = async (fn, ms) => { const t0 = performance.now(); while (!fn()) { if (performance.now() - t0 > ms) return false; await frames(1); } return true; };
  const near = (a, b, e = 1e-6) => Math.abs(a - b) < e;
  const logSince = (n) => E.tag().log.slice(n);
`;
const tagEval = (body, arg) => p.evaluate(new Function('arg', 'return (async () => {' + TAG_HELP + body + '})();'), arg);
const tagCheckSrc = async (name, body, arg) => {
  await p.evaluate(n => { window.__lbl = 'tag.' + n; }, name);
  const r = await tagEval(body, arg).catch(e => ({ threw: String(e && e.message || e) }));
  tagParts[name] = r;
  /* (a part named with a leading _ is a reading kept for the log, never part of the verdict) */
  const ok = !!r && typeof r === 'object' && !r.threw && Object.entries(r).every(([k, v]) => k[0] === '_' || v === true);
  if (!ok) console.log('tag ' + name + ' parts:', JSON.stringify(r));
  return ok;
};
const tagUntil = (body, ms = 30000) => p.waitForFunction(new Function('return (() => {' + TAG_HELP + body + '})();'), null, { timeout: ms, polling: 100 }).then(() => true, () => false);

/* 61 · A BUTTON OF THE CHAPTER'S OWN: shown in the column above the eye (21 Nov: the eye a row lower), pressed by a click and by its key, its wait refusing
   a press, its lock said and never pressed, hidden under the menu; (in the mode, hidden: below; kitReset: at the end) */
await tagEval(`window.__nose = []; kit.button('nose', { label: 'SNIFF', key: 'KeyN', onPress: r => window.__nose.push(r) }); await frames(3); return true;`);
K.buttonShown = await tagCheckSrc('button', `
  const R = {}, b = document.querySelector('.cBtn'), eye = document.getElementById('visionBtn');
  R.made = !!b && E.buttons().length === 1 && E.buttons()[0].shown;
  const rb = b.getBoundingClientRect(), re = eye.getBoundingClientRect();
  /* (21 Nov) the chapter's button stands ABOVE the eye, the eye a row lower, so the eye's ask hangs below it in free space */
  R.aboveTheEye = Math.abs(rb.left - re.left) < 1 && rb.bottom + 4 <= re.top && rb.width === re.width;
  R.label = b.querySelector('.invLabel span').textContent === 'SNIFF' && b.getAttribute('aria-label') === 'SNIFF';
  /* (read for the log only, a leading _: what hides a button when it is hidden, the screen's state and the page's marks) */
  R._state = E.getState(); R._lostAt = window.__lostAt || null; R._body = document.body.className; R._buttons = E.buttons(); R._event = E.kitDebug().event ? E.kitDebug().event.kind : null;
  return R;`);
await p.click('.cBtn');
await p.keyboard.press('KeyN');
K.buttonPressed = await tagUntil(`return window.__nose.length >= 2;`, 20000)
  && await tagCheckSrc('buttonPressed', `
  const R = {}; R.byTap = window.__nose[0].by === 'tap' && window.__nose[0].id === 'nose'; R.byKey = window.__nose[1].by === 'key';
  kit.button('nose', { wait: 0.5 }); await frames(2);
  R.ringDrawn = document.querySelector('.cBtn').classList.contains('waiting');
  return R;`);
await p.click('.cBtn');
await p.waitForTimeout(950);                 // (past the refusal's own pause of 0.9 s, so the lock's words are not held back)
K.buttonWaitRefuses = await tagCheckSrc('buttonWait', `
  const R = {}; await frames(2);
  R.notTold = window.__nose.length === 2 && E.buttons()[0].presses === 2;
  kit.button('nose', { wait: 0, locked: 'Your nose is full.' }); await frames(2);
  return R;`);
await p.click('.cBtn');
K.buttonLockSays = await tagCheckSrc('buttonLock', `
  const R = {}; await frames(2);
  R.notTold = window.__nose.length === 2;
  R.said = document.getElementById('nofire').textContent === 'Your nose is full.';
  kit.button('nose', { locked: null });
  return R;`);
/* (v31.0) `down: true`: pressed as the pointer comes down, and the click after it is that same press, never a second */
await p.waitForTimeout(1000);
await tagEval(`kit.button('nose', { down: true }); await frames(2); return true;`);
await p.click('.cBtn');
K.buttonDownOnce = await tagUntil(`return window.__nose.length >= 3;`, 20000)
  && await tagCheckSrc('buttonDown', `
  const R = {}; await frames(3);
  R.once = window.__nose.length === 3 && window.__nose[2].by === 'tap';
  kit.button('nose', { down: false }); await frames(2);
  return R;`);
/* (v31.0, the eighty-sixth seam) `mid: true`: the button stands in the screen's middle, a little low, out of the round
   buttons' column (no column mark, the eye not moved down for it), pressed as ever; `mid: false` puts it back in the column */
await p.waitForTimeout(1000);
await tagEval(`kit.button('nose', { mid: true }); await frames(3); return true;`);
K.buttonMid = await tagCheckSrc('buttonMid', `
  const R = {}; await frames(2);
  const b = document.querySelector('.cBtn'), q = b.getBoundingClientRect(), W = innerWidth, H = innerHeight;
  R.cls = b.classList.contains('cMid');
  R.centred = Math.abs((q.left + q.right) / 2 - W / 2) < 3;
  R.low = (q.top + q.bottom) / 2 > H * 0.5 && (q.top + q.bottom) / 2 < H * 0.75;
  R.outOfColumn = !document.body.classList.contains('hasCBtn') && getComputedStyle(document.body).getPropertyValue('--cbtnN').trim() === '0';
  R.noTop = !b.style.top;
  kit.button('nose', { mid: false }); await frames(3);
  R.back = !b.classList.contains('cMid') && document.body.classList.contains('hasCBtn') && !!b.style.top;
  return R;`);
await p.keyboard.press('KeyM');
K.buttonHiddenUnderMenu = await tagUntil(`return E.getState() === 'menu';`, 20000)
  && await tagCheckSrc('buttonMenu', `await frames(2); return { hidden: getComputedStyle(document.querySelector('.cBtn')).display === 'none' };`);
await p.keyboard.press('KeyM');
await tagUntil(`return E.getState() === 'play';`, 20000);
/* (v33.0, build 127, R30 of docs/V33.0-E5C5-PLAN.md: HIDDEN IN A FILM, AND IN EVERY STATE THE RULE NAMES. The case above
   passed for six days while the rule meant to hide a chapter's button was cut in two by the rails' rules (14 to 20 Dec
   2026): under the menu the round buttons' own menu rule hid it, but a film from play keeps the page in play, and there it
   was drawn the size of the page, a dark blurred oval over the picture (episode 4 chapter 5's film at the gate). So: a
   real film, and each state the rule lists laid on the page in play and read, one at a time) */
K.buttonHiddenInFilm = await tagEval(`window.__bfDone = null;
  return kit.film('lay', { onDone: () => { window.__bfDone = true; kit.fade(0, 0.3); } });`)
  && await tagUntil(`return E.getState() === 'cine';`, 20000)
  && await tagCheckSrc('buttonFilm', `await frames(2); const b = document.querySelector('.cBtn'), cs = getComputedStyle(b), q = b.getBoundingClientRect();
    return { hidden: cs.display === 'none', noBox: q.width === 0 && q.height === 0, _w: cs.width, _h: cs.height, _body: document.body.className };`)
  && await tagUntil(`return window.__bfDone === true && E.getState() === 'play';`, 60000);
K.buttonHiddenEveryState = await tagCheckSrc('buttonStates', `
  const R = {}, b = document.querySelector('.cBtn'), B = document.body;
  R.inPlay = B.classList.contains('inplay') && getComputedStyle(b).display !== 'none';
  for (const c of ['cine', 'invopen', 'menuopen', 'cardup', 'evopen', 'unlockopen', 'chooseopen', 'galleryopen', 'pictureopen', 'tagOn']) {
    if (B.classList.contains(c)) { R[c] = 'already on'; continue; }
    B.classList.add(c); const cs = getComputedStyle(b); R[c] = cs.display === 'none' && cs.position === 'fixed' && cs.zIndex === '9'; B.classList.remove(c);
  }
  R.backInPlay = getComputedStyle(b).display !== 'none';
  return R;`);

/* 89 · THE RAILS (v32.0, the eighty-ninth seam: kit.rails). Absent: nothing made, every verb refused. Opened: his eyes are
   where the chapter says, frame after frame, whatever his keys do; the mode's clock runs; a real click is told as a ray
   through that point and never locks the pointer; the hold by its key and by a press on its button, a tap under a held
   hold; rings on the canvas at a screen place and following a place in the world; the clock slowed, and still under the
   menu with the hold let go; left where the rails put him with the roll and the lens given back, or exactly as he was */
K.railsAbsent = await tagCheckSrc('railsAbsent', `
  const s = E.rails();
  return { off: !s.on && !s.live && s.t === 0 && !s.held, noHold: !document.getElementById('railsHold'), noCanvas: !document.getElementById('railsFx'),
           noClass: !document.body.classList.contains('railsOn') && !document.body.classList.contains('railsHeld'),
           marksRefused: kit.railsMarks([{ sx: .5, sy: .5, r: 20 }]) === false, slowRefused: kit.railsSlow(0.5) === false,
           leaveRefused: kit.rails(null) === false, badRefused: kit.rails({}) === false && kit.rails({ pose: 3 }) === false };`);
K.railsOn = await tagCheckSrc('railsOn', `
  const R = {}, b = E.rails(); window.__rlB = b;
  window.__rl = { taps: [], holds: [], n: 0, t: 0, P: { x: b.pos[0] + 1.25, y: 1.5, z: b.pos[2] - 0.75, yaw: 0.6, pitch: -0.2, roll: 0.05, fov: 50 } };
  R.opened = kit.rails({ pose: () => __rl.P, onFrame: (t, dt) => { __rl.n++; __rl.t = t; }, onTap: r => __rl.taps.push(r),
                         hold: { label: 'EYES DOWN', key: 'Space', onChange: (d, by) => __rl.holds.push([d, by]) } }) === true;
  await frames(5);
  const s = E.rails(), P = __rl.P;
  R.live = s.on && s.live;
  R.pose = near(s.pos[0], P.x) && near(s.pos[1], P.y) && near(s.pos[2], P.z) && near(s.ry, P.yaw) && near(s.px, P.pitch) && near(s.roll, P.roll) && near(s.fov, P.fov);
  R.clock = __rl.n >= 4 && __rl.t > 0 && near(s.t, __rl.t, 0.25);
  R.cls = document.body.classList.contains('railsOn');
  const h = document.getElementById('railsHold');
  R.hold = !!h && h.textContent.includes('EYES DOWN') && getComputedStyle(h).display !== 'none';
  return R;`);
/* 91 · THE HOLD ASKING AND A BUTTON AT THE FOOT (v32.0, the ninety-first seam, R84 of episode 5 chapter 4). Never asked, the
   hold has no class of it and no animation; asked, it beats (its own keyframes); let go, it rests. A chapter button asked
   `foot` stands at the screen's foot to the right of the hold, on its middle line, clear of it, out of the right-hand column
   (the column's count is not moved by it), and asks as the hold does when its `pulse` is on; gone, nothing of it is left */
K.railsUrge = await tagCheckSrc('railsUrge', `
  const R = {}, h = document.getElementById('railsHold');
  R.restAbsent = !h.classList.contains('urge') && getComputedStyle(h).animationName === 'none';
  R.asked = kit.railsHoldUrge(true) === true; await frames(2);
  R.beats = h.classList.contains('urge') && getComputedStyle(h).animationName === 'rhUrge';
  kit.railsHoldUrge(false); await frames(2);
  R.rests = !h.classList.contains('urge') && getComputedStyle(h).animationName === 'none';
  return R;`);
K.buttonFoot = await tagCheckSrc('buttonFoot', `
  const R = {}, n0 = getComputedStyle(document.body).getPropertyValue('--cbtnN').trim();
  kit.button('chantF', { label: 'CHANT ALOUD', key: 'KeyC', foot: true, wait: 0.4, locked: 'Not yet.', onPress() {} }); await frames(3);
  const b = [...document.querySelectorAll('.cBtn')].find(e => e.getAttribute('aria-label') === 'CHANT ALOUD'), h = document.getElementById('railsHold');
  R.made = !!b && b.classList.contains('cFoot') && !b.style.top;
  if (b) { const q = b.getBoundingClientRect(), r = h.getBoundingClientRect();
    R.beside = q.left > r.right + 4 && Math.abs((q.top + q.bottom) / 2 - (r.top + r.bottom) / 2) < 4 && q.bottom <= innerHeight && q.right < innerWidth;
    R.column = getComputedStyle(document.body).getPropertyValue('--cbtnN').trim() === n0;
    R.word = b.textContent.includes('CHANT ALOUD');
    kit.button('chantF', { wait: 0, locked: null, pulse: true }); await frames(3);
    R.asks = b.classList.contains('urge') && getComputedStyle(b).animationName === 'cFootUrge'; }
  kit.button('chantF', null); await frames(3);
  R.gone = ![...document.querySelectorAll('.cBtn')].some(e => e.getAttribute('aria-label') === 'CHANT ALOUD');
  return R;`);
await p.keyboard.down('KeyW'); await p.waitForTimeout(350); await p.keyboard.up('KeyW');
K.railsWalkDead = await tagCheckSrc('railsWalkDead', `
  await frames(2); const s = E.rails(), P = __rl.P;
  return { still: near(s.pos[0], P.x) && near(s.pos[2], P.z) && near(s.ry, P.yaw) && near(s.px, P.pitch) };`);
{ const vp = p.viewportSize(); await p.mouse.click(Math.round(vp.width / 2), Math.round(vp.height / 2)); }
K.railsTapRay = await tagCheckSrc('railsTapRay', `
  await frames(2); const R = {}, P = __rl.P, t = __rl.taps[0];
  R.told = __rl.taps.length === 1 && !!t && t.by === 'mouse' && t.held === false;
  if (t) {
    const f = [-Math.sin(P.yaw) * Math.cos(P.pitch), Math.sin(P.pitch), -Math.cos(P.yaw) * Math.cos(P.pitch)];
    R.centre = Math.abs(t.nx) < 0.01 && Math.abs(t.ny) < 0.01;
    R.forward = t.dir[0] * f[0] + t.dir[1] * f[1] + t.dir[2] * f[2] > 0.9995;
    R.origin = near(t.origin[0], P.x, 1e-3) && near(t.origin[1], P.y, 0.2) && near(t.origin[2], P.z, 1e-3);
  }
  R.noLock = E.rails().locked === false && E.rails().taps === 1;
  return R;`);
await p.keyboard.down('Space');
K.railsHoldKey = await tagCheckSrc('railsHoldKey', `
  await frames(2); const s = E.rails();
  return { held: s.held === true, cls: document.body.classList.contains('railsHeld') && document.getElementById('railsHold').classList.contains('down'),
           told: __rl.holds.length === 1 && __rl.holds[0][0] === true && __rl.holds[0][1] === 'key' };`);
{ const vp = p.viewportSize(); await p.mouse.click(Math.round(vp.width * 0.7), Math.round(vp.height * 0.4)); }
K.railsTapUnderHold = await tagCheckSrc('railsTapUnderHold', `
  await frames(2); const t = __rl.taps[1];
  return { told: __rl.taps.length === 2 && !!t && t.held === true && t.nx > 0.3 && t.ny > 0.1, stillHeld: E.rails().held === true };`);
await p.keyboard.up('Space');
K.railsHoldUp = await tagCheckSrc('railsHoldUp', `
  await frames(2);
  return { up: E.rails().held === false && !document.body.classList.contains('railsHeld'), told: __rl.holds.length === 2 && __rl.holds[1][0] === false };`);
{ const q = await p.evaluate(() => { const r = document.getElementById('railsHold').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
  await p.mouse.move(q.x, q.y); await p.mouse.down(); }
K.railsHoldPress = await tagCheckSrc('railsHoldPress', `
  await frames(2);
  return { held: E.rails().held === true, told: __rl.holds.length === 3 && __rl.holds[2][0] === true && __rl.holds[2][1] === 'mouse', noTap: __rl.taps.length === 2 };`);
await p.mouse.up();
K.railsHoldRelease = await tagCheckSrc('railsHoldRelease', `
  await frames(2);
  return { up: E.rails().held === false, told: __rl.holds.length === 4 && __rl.holds[3][0] === false, noTap: __rl.taps.length === 2 };`);
K.railsMarks = await tagCheckSrc('railsMarks', `
  const R = {}, P = __rl.P, W = innerWidth, H = innerHeight;
  const f = [-Math.sin(P.yaw) * Math.cos(P.pitch), Math.sin(P.pitch), -Math.cos(P.yaw) * Math.cos(P.pitch)];
  R.set = kit.railsMarks([{ sx: 0.25, sy: 0.3, r: 30, color: '#ff0000', w: 6 }, { at: [P.x + f[0] * 6, P.y + f[1] * 6, P.z + f[2] * 6], rm: 0.5, color: '#00ff00', w: 6 }]) === true;
  await frames(3);
  const c = document.getElementById('railsFx'); R.canvas = !!c && E.rails().drawn === 2;
  if (c) {
    const g = c.getContext('2d'), k = c.width / W, px = (x, y) => g.getImageData(Math.round(x * k), Math.round(y * k), 1, 1).data;
    const a = px(W * 0.25 + 30, H * 0.3), mid = px(W * 0.25, H * 0.3);
    R.screenRing = a[0] > 200 && a[1] < 60 && a[3] > 200 && mid[3] === 0;
    /* the world ring: half a metre across at six metres straight ahead, so it is drawn round the screen's middle */
    const rr = 0.5 * H / (2 * Math.tan(P.fov * Math.PI / 360) * 6), cam = E.rails();
    const b = px(W / 2 + rr, H / 2 - (cam.pos[1] - P.y) * 0), z = px(W / 2, H / 2);
    R.worldRing = b[1] > 200 && b[0] < 60 && b[3] > 200 && z[3] === 0; R._rr = +rr.toFixed(1);
  }
  kit.railsMarks(null); await frames(3);
  R.cleared = E.rails().drawn === 0;
  return R;`);
/* (v32.0, R41: A MARK MAY PAINT ITSELF. One with `draw` is handed the seam's context where it stands: it fills a square
   of blue 20 px either side of the screen's middle, and blue is read there; the canvas's own state is put back after it
   (the plain ring listed after it is drawn in ITS colour, not the painter's); a painter that throws costs only its own
   mark (the ring is still drawn); and a mark without `draw` is drawn exactly as before (the checks above) */
K.railsMarksDraw = await tagCheckSrc('railsMarksDraw', `
  const R = {}, W = innerWidth, H = innerHeight; let got = null, calls = 0;
  R.set = kit.railsMarks([{ sx: 0.5, sy: 0.5, r: 33, draw(g, x, y, r, w, h) { calls++; got = [x, y, r, w, h]; g.fillStyle = '#0000ff'; g.globalAlpha = 1; g.lineWidth = 31; g.fillRect(x - 20, y - 20, 40, 40); } },
                         { sx: 0.5, sy: 0.5, r: 5, draw() { throw new Error('a painter that throws'); } },
                         { sx: 0.5, sy: 0.8, r: 40, color: '#00ff00', w: 6 }]) === true;
  await frames(3);
  const c = document.getElementById('railsFx'), k = c.width / W, g2 = c.getContext('2d');
  const px = (x, y) => Array.from(g2.getImageData(Math.round(x * k), Math.round(y * k), 1, 1).data);
  const mid = px(W / 2, H / 2), ring = px(W / 2 + 40, H * 0.8), inRing = px(W / 2, H * 0.8);
  R.called = calls >= 1; R.where = !!got && Math.abs(got[0] - W / 2) < 0.6 && Math.abs(got[1] - H / 2) < 0.6 && got[2] === 33 && got[3] === W && got[4] === H;
  R.painted = mid[2] > 200 && mid[0] < 40 && mid[1] < 40 && mid[3] > 200;
  R.stateBack = ring[1] > 200 && ring[2] < 60 && ring[3] > 200 && inRing[3] === 0;
  R.counted = E.rails().drawn === 3;
  kit.railsMarks(null); await frames(3);
  R.cleared = E.rails().drawn === 0;
  return R;`);
/* (v32.0: the marks' gauges. A bar 200 x 16 px at the screen's middle, three fifths filled in red: red inside its
   filled part, the dark ground past it, nothing beside it; a ring with k 0.25 is drawn from its top to its right and not
   on its left) */
K.railsMarksGauge = await tagCheckSrc('railsMarksGauge', `
  const R = {}, W = innerWidth, H = innerHeight;
  R.set = kit.railsMarks([{ sx: 0.5, sy: 0.4, bar: [200, 16], k: 0.6, color: '#ff0000' }, { sx: 0.5, sy: 0.7, r: 40, k: 0.25, color: '#00ff00', w: 8 }]) === true;
  await frames(3);
  const c = document.getElementById('railsFx'); R.canvas = !!c && E.rails().drawn === 2;
  if (c) {
    const g = c.getContext('2d'), k = c.width / W, px = (x, y) => g.getImageData(Math.round(x * k), Math.round(y * k), 1, 1).data;
    const fill = px(W * 0.5 - 60, H * 0.4), ground = px(W * 0.5 + 80, H * 0.4), out = px(W * 0.5 + 130, H * 0.4);
    R.barFill = fill[0] > 200 && fill[1] < 60 && fill[3] > 200;
    R.barGround = ground[0] < 60 && ground[3] > 100 && ground[3] < 220;
    R.barOutside = out[3] === 0;
    const s2 = Math.SQRT1_2 * 40, on = px(W * 0.5 + s2, H * 0.7 - s2), off = px(W * 0.5 - s2, H * 0.7 - s2);
    R.arcOn = on[1] > 200 && on[3] > 200; R.arcOff = off[3] === 0;
  }
  kit.railsMarks(null); await frames(3);
  R.cleared = E.rails().drawn === 0;
  return R;`);
K.railsSlow = await tagCheckSrc('railsSlow', `
  const R = {}; R.set = kit.railsSlow(0.25, { secs: 0 }) === true; await frames(2);
  const t0 = E.rails().t, w0 = performance.now(); await poll(() => performance.now() - w0 > 600, 5000);
  const t1 = E.rails().t, w = (performance.now() - w0) / 1000, k = (t1 - t0) / w;
  R.slowed = E.rails().slow === 0.25 && k > 0.05 && k < 0.45; R._k = +k.toFixed(3);
  kit.railsSlow(null); await frames(2); R.back = E.rails().slow === 1;
  return R;`);
await p.keyboard.down('Space'); await p.waitForTimeout(120);
await p.keyboard.press('KeyM');
K.railsUnderMenu = await tagUntil(`return E.getState() === 'menu';`, 20000) && await tagCheckSrc('railsUnderMenu', `
  await frames(3); const s0 = E.rails(), w0 = performance.now(); await poll(() => performance.now() - w0 > 400, 5000); const s1 = E.rails();
  return { still: s0.t === s1.t && !s1.live && s1.on, letGo: s1.held === false && !document.body.classList.contains('railsHeld'),
           hidden: getComputedStyle(document.getElementById('railsHold')).display === 'none' };`);
await p.keyboard.up('Space');
await p.keyboard.press('KeyM');
await tagUntil(`return E.getState() === 'play';`, 20000);
/* (24 Dec 2026, docs/HUD-CODEREVIEW.md section 3c, L23.) THE MOUSE STAYS HIS ON THE RAILS, and the bag stays shut: every click of the
   mode is aimed, so the pointer is never locked in it, not even by the key that closes the menu (a real press, which the
   browser would lock on); and I, whose button the mode hides, opens nothing. Until that day both slipped past the mode */
K.railsMouseFree = await tagCheckSrc('railsMouseFree', `
  let was = false; const t0 = performance.now(); while (performance.now() - t0 < 1200) { await frames(1); if (E.rails().locked) was = true; }
  return { neverLocked: !was, on: E.rails().on === true };`);
await p.keyboard.press('KeyI');
K.railsBagShut = await tagCheckSrc('railsBagShut', `
  await frames(3); const R = { play: E.getState() === 'play', shut: !document.body.classList.contains('invopen'), live: E.rails().live === true };
  if (!R.shut) { E.invClose(); await frames(2); }
  return R;`);
/* (24 Dec 2026, the first of the two proofs S89.2 of docs/V32.0-E5C4-BUILD.md still owed.) A FILM BEGUN INSIDE THE MODE. It
   is level and at the lens the mode found from the moment it is asked for and on every frame it plays (a film places its
   lens by the rig alone, so the chapter's roll and angle would tilt it: main.js railsCamZero), the mode open under it but
   not live, its hold out of sight; and when the film ends the mode goes on, the roll, the angle and the place the
   chapter's again */
K.railsFilm = await tagCheckSrc('railsFilm', `
  const R = {}, P = __rl.P, b = __rlB; window.__rlDone = null; await frames(3);
  R.before = near(E.rails().roll, P.roll) && near(E.rails().fov, P.fov) && Math.abs(P.roll) > 0.01 && Math.abs(P.fov - b.fov) > 1;
  R.begun = kit.film('lay', { onDone: () => { window.__rlDone = true; kit.fade(0, 0.3); } }) === true;
  const a = E.rails(); R.levelAtOnce = a.roll === 0 && near(a.fov, b.fov);
  let n = 0, roll = 0, lens = 0, live = 0, hold = 0;
  const t0 = performance.now();
  while (performance.now() - t0 < 60000) {
    await frames(1); if (E.getState() !== 'cine') break;
    const s = E.rails(), h = document.getElementById('railsHold');
    n++; roll = Math.max(roll, Math.abs(s.roll)); lens = Math.max(lens, Math.abs(s.fov - b.fov));
    if (s.live) live++; if (h && getComputedStyle(h).display !== 'none') hold++; if (!s.on) live += 1000;
  }
  R.levelAllThrough = n >= 2 && roll < 1e-9 && lens < 1e-6; R.openNotLive = live === 0; R.holdAway = hold === 0;
  R._frames = n; R._roll = roll; R._lens = lens; R._live = live; R._hold = hold;
  return R;`) && await tagUntil(`return window.__rlDone === true && E.getState() === 'play';`, 60000) && await tagCheckSrc('railsFilmBack', `
  await frames(4); const s = E.rails(), P = __rl.P;
  return { live: s.on && s.live, roll: near(s.roll, P.roll), lens: near(s.fov, P.fov), place: near(s.pos[0], P.x) && near(s.pos[2], P.z) && near(s.ry, P.yaw) };`);
K.railsLeft = await tagCheckSrc('railsLeft', `
  const R = {}, P = __rl.P, b = __rlB; await frames(3);
  R.liveAgain = E.rails().live === true && near(E.rails().pos[0], P.x);
  R.left = kit.rails(null) === true; await frames(2);
  const s = E.rails();
  R.off = !s.on && !s.live && !document.body.classList.contains('railsOn') && !document.getElementById('railsHold') && !document.getElementById('railsFx');
  R.where = near(s.pos[0], P.x, 0.05) && near(s.pos[2], P.z, 0.05) && near(s.ry, P.yaw, 1e-3);
  R.lensBack = near(s.roll, b.roll) && near(s.fov, b.fov);
  /* opened again and left with { back: true }: the rig exactly as it was when THAT opening found it */
  const c = E.rails(); kit.rails({ pose: () => ({ x: c.pos[0] + 3, y: 2, z: c.pos[2] + 3, yaw: -1, pitch: 0.3, roll: 0.2, fov: 30 }) }); await frames(3);
  R.again = near(E.rails().pos[0], c.pos[0] + 3) && near(E.rails().fov, 30) && !document.getElementById('railsHold');
  kit.rails(null, { back: true }); const d = E.rails();
  R.back = near(d.pos[0], c.pos[0]) && near(d.pos[2], c.pos[2]) && near(d.ry, c.ry) && near(d.px, c.px) && near(d.roll, c.roll) && near(d.fov, c.fov) && !d.on;
  await frames(2);
  return R;`);

/* 62 · the 'sour' tint on the cold (not a seam: one more colour of the thirty-third), and nothing drawn at 0 */
K.chillSour = await tagCheckSrc('sour', `
  const R = {};
  kit.chill(0.6, { tint: 'sour', secs: 0 }); await frames(3);
  const c = E.cold().chill;
  /* (the colours as the page reads them back: a browser writes rgba() with spaces, as the fog's check reads them) */
  R.tinted = c.tint === '150,166,128 128,146,104 52,64,40' && c.shown && /128,\\s*146,\\s*104/.test(c.tintBg) && /52,\\s*64,\\s*40/.test(c.tintBg)
    && !/104,\\s*158,\\s*232/.test(c.tintBg);
  kit.chill(0, { secs: 0, tint: null }); await frames(3);
  const d = E.cold().chill;
  R.goneAtZero = !d.shown && d.tint === null && d.filter === '';
  return R;`);

/* 64 · THE BRIEF'S PICTURE (\`tag\`): the fight is briefed by a guard event whose picture is the mode's own (two figures, the
   ring passing between them, a fingertip on the switch); START opens the fight */
await tagEval(`kit.give('rifle'); kit.equip('rifle'); return true;`);
await tagUntil(`return document.body.classList.contains('weaponUp');`, 20000);
await tagEval(`window.__briefR = null; st.fightBrief().then(r => { window.__briefR = r; }); return true;`);
await p.waitForFunction(() => { const d = window.__enc.kitDebug(); return !!(d.event && d.event.briefing); }, null, { timeout: 30000 });
K.tagPicture = await tagCheckSrc('picture', `
  const R = {}, dm = document.getElementById('evDemo');
  R.named = dm.className === 'tag' && getComputedStyle(dm).display !== 'none';
  R.drawn = ['dka', 'dkb', 'dkr', 'dks', 'dkf'].every(c => getComputedStyle(dm.querySelector('.' + c)).display === 'block');
  R.notOpenYet = !kit.tag().on;
  return R;`);
await tapOnce();                             // START
K.tagOpensFromBrief = await tagUntil(`return window.__briefR === true && kit.tag().on && kit.tag().live;`, 30000);

/* 60 · OPEN: the rig as it stood is held, the lens behind and above the played one, the first person's HUD aside */
K.tagOpen = await tagCheckSrc('open', `
  const R = {}; await frames(3);
  const T = E.tag(), A = st.fightBodies.a, B = st.fightBodies.b;
  R.played = T.played === 'a' && T.live && T.decl;
  R.boom = near(T.lens[0], A.position.x) && near(T.lens[1], A.position.y + 3.1) && near(T.lens[2], A.position.z + 4.0) && T.boomK === 1;
  R.pivot = near(E.yaw.position.x, A.position.x, 1e-9) && near(E.yaw.position.z, A.position.z, 1e-9) && near(E.yaw.position.y, A.position.y + 1.62, 1e-9);
  R.heading = E.yaw.rotation.y === 0 && near(E.pitch.rotation.x, -26 * Math.PI / 180, 1e-12) && E.camera.fov === 72;
  R.hud = getComputedStyle(document.getElementById('tagHud')).display === 'block'
    && document.querySelector('#tagA0 .tgLbl').textContent === 'ZAP' && document.querySelector('#tagA1 .tgLbl').textContent === 'RING'
    && document.getElementById('tagA2').classList.contains('hide') && document.querySelector('#tagSw .tgName').textContent === 'VIOLET'
    && document.querySelector('#tagSw').getAttribute('aria-label').endsWith('VIOLET');
  R.asideFirstPerson = !document.body.classList.contains('weaponUp') && ['invBtn', 'visionBtn', 'torchBtn'].every(id => getComputedStyle(document.getElementById(id)).display === 'none')
    && getComputedStyle(document.querySelector('.cBtn')).display === 'none' && document.getElementById('interact').classList.contains('hide');
  const vm0 = E.vmPasses(); await frames(3);
  R.handsNotDrawn = E.vmPasses() === vm0;
  const san = E.stats.sanity; window.__noPin = true; E.stats.sanity = 30; await frames(3);
  const pn = document.getElementById('panic');
  R.noRedEdge = +pn.style.opacity === 0 && !pn.classList.contains('critical') && E.stats.sanity < 31;
  E.stats.sanity = san; window.__noPin = false;
  R.rigSeenBefore = Array.isArray(F.rig0) && F.rig0.length === 16 * 4 + 7 && F.rig0[16 * 4 + 1] === 0 && F.rig0[16 * 4 + 2] === 0 && F.rig0[16 * 4 + 3] === 0;
  const s0 = E.tagSave0(), cd = E.checkpointData();
  R.saveHeld = !!s0 && JSON.stringify(cd.stats) === JSON.stringify(s0.st.stats) && cd.at.x === s0.at.x && cd.at.z === s0.at.z && cd.phase === s0.st.phase;
  R.refusedTwice = kit.tag({ bodies: [{ id: 'x', obj: A }] }) === false;
  return R;`);
/* v28.0 (R41): the crane where nothing holds the lens: exactly the boom's lens and its pitch */
K.tagCraneOpen = await tagCheckSrc('craneOpen', `
  E.tagCrane({ max: 60 }); await frames(2);
  const T = E.tag(), A = st.fightBodies.a;
  const R = { lens: near(T.lens[0], A.position.x) && near(T.lens[1], A.position.y + 3.1) && near(T.lens[2], A.position.z + 4.0) && T.boomK === 1,
              pitch: near(E.pitch.rotation.x, -26 * Math.PI / 180, 1e-12) && T.pitchNow === 26, _p: [E.pitch.rotation.x, T.pitchNow, T.boomK] };
  E.tagCrane(null); await frames(1);
  return R;`);

/* v28.0 (R76): a body's own WALL clearance (kit.tag's bodies[].wall): absent, a step beside a blocker is as it was; declared,
   a step that would bring the body within `wall` of a blocker is stopped, one beyond it is not, and one that takes it no
   nearer to a blocker it already stands too near is allowed */
K.tagWallSeam = await tagCheckSrc('wall', `
  const R = {}, A = st.fightBodies.a, o = A.position;
  const boxes = (st.blockers || []).filter(b => !b.isEmpty() && b.min.y < 1.2 && b.max.y > 1.2);
  const dist = (b, x, z) => Math.hypot(Math.max(b.min.x - x, 0, x - b.max.x), Math.max(b.min.z - z, 0, z - b.max.z));
  const b = boxes.slice().sort((p, q) => dist(p, o.x, o.z) - dist(q, o.x, o.z)).find(q => dist(q, o.x, o.z) > 0.6);
  R.found = !!b; if (!b) return R;
  /* (the face of it that looks toward the body: points out from it on the body's side) */
  const sx = o.x > b.max.x ? 1 : o.x < b.min.x ? -1 : 0, sz = sx ? 0 : (o.z > b.max.z ? 1 : -1);
  const fx = sx > 0 ? b.max.x : b.min.x, fz = sz > 0 ? b.max.z : b.min.z;
  const at = (d, side = 0) => sx ? [fx + sx * d, Math.max(b.min.z + 0.15, Math.min(b.max.z - 0.15, o.z)) + side] : [Math.max(b.min.x + 0.15, Math.min(b.max.x - 0.15, o.x)) + side, fz + sz * d];
  const [p0, p1] = [at(0.2), at(0.45)];
  const lone = (q) => boxes.every(c => c === b || dist(c, q[0], q[1]) > 0.5);
  R.free = !E.tagBlocked(p0[0], p0[1]) && !E.tagBlocked(p1[0], p1[1]) && lone(p0) && lone(p1);
  R.absentAsBefore = E.tagWall('a', 0, p0[0], p0[1]) === false && E.tagWall('a', 0, p1[0], p1[1]) === false;
  R.stopsWithin = E.tagWall('a', 0.3, p0[0], p0[1]) === true;
  R.passesBeyond = E.tagWall('a', 0.3, p1[0], p1[1]) === false;
  /* (stood too near already: a step along the face, no nearer, is allowed; a step nearer is not) */
  const ox = o.x, oz = o.z, s0 = at(0.1); o.x = s0[0]; o.z = s0[1];
  const along = at(0.1, 0.05), nearer = at(0.05);
  R.alongAllowed = E.tagWall('a', 0.3, along[0], along[1]) === false;
  R.nearerStopped = E.tagWall('a', 0.3, nearer[0], nearer[1]) === true;
  o.x = ox; o.z = oz;
  return R;`);

/* the walk BY THE SCREEN (W is away down the court, D to its right), the other body still; the look dead */
const walkKey = async (key, body, ms = 40000) => { await p.keyboard.down(key); const ok = await tagUntil(body, ms); await p.keyboard.up(key); return ok; };
await tagEval(`window.__w0 = { a: st.fightBodies.a.position.clone(), b: st.fightBodies.b.position.clone(), y: E.yaw.rotation.y, p: E.pitch.rotation.x }; return true;`);
const wMoved = await walkKey('KeyW', `return window.__w0.a.z - st.fightBodies.a.position.z > 0.08;`);
const dMoved = await walkKey('KeyD', `return st.fightBodies.a.position.x - window.__w0.a.x > 0.08;`);
await p.mouse.move(200, 200); await p.mouse.move(700, 420, { steps: 6 }); await p.mouse.move(890, 300, { steps: 4 });
K.tagWalk = wMoved && dMoved && await tagCheckSrc('walk', `
  const R = {}, w = window.__w0, A = st.fightBodies.a, B = st.fightBodies.b; await frames(4);
  R.awayDownTheCourt = A.position.z < w.a.z - 0.08;
  R.toItsRight = A.position.x > w.a.x + 0.08;
  R.otherStill = B.position.x === w.b.x && B.position.z === w.b.z;
  R.rigFollows = near(E.yaw.position.x, A.position.x, 1e-9) && near(E.yaw.position.z, A.position.z, 1e-9);
  R.facesItsWalk = Math.abs(Math.atan2(Math.sin(A.rotation.y - Math.PI / 2), Math.cos(A.rotation.y - Math.PI / 2))) < Math.abs(Math.atan2(Math.sin(Math.PI - Math.PI / 2), Math.cos(Math.PI - Math.PI / 2))) - 0.05;
  R.lookDead = E.yaw.rotation.y === w.y && E.pitch.rotation.x === w.p && !document.pointerLockElement;
  return R;`);

/* the acts: a key, a click on a button, the main act by a click on the world; one act a frame, the main first */
await tagEval(`window.__n0 = E.tag().log.length; return true;`);
await p.keyboard.press('Space');
const keyActs = await tagUntil(`return logSince(window.__n0).some(r => r.act === 'zap' && r.phase === 'up');`, 20000);
K.tagActByKey = keyActs && await tagCheckSrc('actKey', `
  const L = logSince(window.__n0);
  return { downThenUp: L.length === 2 && L[0].act === 'zap' && L[0].phase === 'down' && L[0].by === 'key' && L[0].who === 'a' && L[1].phase === 'up' };`);
await tagEval(`window.__n0 = E.tag().log.length; return true;`);
await p.click('#tagA1');
K.tagActByButton = await tagUntil(`return logSince(window.__n0).some(r => r.act === 'ring' && r.phase === 'down');`, 20000)
  && await tagCheckSrc('actButton', `
  await frames(2);
  const R = {}, L = logSince(window.__n0);
  R.told = L[0].act === 'ring' && L[0].by === 'click';
  R.ringWaits = E.tag().acts.ring.wait > 0.9 && document.getElementById('tagA1').classList.contains('waiting');
  return R;`);
await tagEval(`window.__n0 = E.tag().log.length; window.__r0 = E.tag().refused; return true;`);
await p.click('#tagA1');
K.tagWaitRefuses = await tagUntil(`return E.tag().refused > window.__r0;`, 20000)
  && await tagCheckSrc('actWait', `return { notTold: logSince(window.__n0).length === 0 };`);
K.tagOneActAFrame = await tagCheckSrc('oneAFrame', `
  const n0 = E.tag().log.length, d0 = E.tag().dropped;
  const ev = (type, id, pid) => document.getElementById(id).dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: pid, pointerType: 'touch', isPrimary: pid === 31, button: 0 }));
  ev('pointerdown', 'tagA1', 32); ev('pointerdown', 'tagA0', 31);      // (the second one in, but the main: it is the one)
  await frames(3);
  ev('pointerup', 'tagA0', 31); ev('pointerup', 'tagA1', 32);
  await frames(3);
  const L = logSince(n0);
  return { one: L.length === 2 && L[0].act === 'zap' && L[0].phase === 'down' && L[0].by === 'tap' && L[1].act === 'zap' && L[1].phase === 'up',
           dropped: E.tag().dropped === d0 + 1 };`);
await p.waitForTimeout(950);
K.tagLockSays = await tagCheckSrc('lockSays', `
  const n0 = E.tag().log.length;
  kit.tagAct('zap', { blocked: 'Not now.' }); await frames(2);
  const dim = document.getElementById('tagA0').classList.contains('blocked');
  document.getElementById('tagA0').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, pointerId: 33, pointerType: 'mouse', button: 0 }));
  await frames(3);
  document.getElementById('tagA0').dispatchEvent(new PointerEvent('pointerup', { bubbles: true, cancelable: true, pointerId: 33, pointerType: 'mouse', button: 0 }));
  await frames(2);
  const R = { dim, notTold: logSince(n0).length === 0, said: document.getElementById('nofire').textContent === 'Not now.' };
  kit.tagAct('zap', { blocked: null, wait: 0.5 }); await frames(2);
  R.waitRing = document.getElementById('tagA0').classList.contains('waiting') && Math.abs(parseFloat(document.querySelector('#tagA0 .tgWait').style.strokeDashoffset) - 295.31 * 0.5) < 0.2;
  kit.tagAct('zap', { wait: 0, pulse: true }); await frames(2);
  R.asks = document.getElementById('tagA0').classList.contains('pulse');
  kit.tagAct('zap', { pulse: false });
  return R;`);

/* a pick: a click on a target's mark (the mouse is free); a click on the world elsewhere is the main act */
const markAt = await tagEval(`
  await frames(2);
  for (const m of E.tag().marks) { const el = document.elementFromPoint(m.x, m.y); if (el && el.id === 'scene') return m; }
  return null;`);
await tagEval(`window.__n0 = E.tag().log.length; return true;`);
if (markAt) await p.mouse.click(markAt.x, markAt.y);
K.tagPickByClick = !!markAt && await tagUntil(`return logSince(window.__n0).some(r => r.act === 'target');`, 20000)
  && await tagCheckSrc('pick', `
  const L = logSince(window.__n0);
  return { picked: L.length === 1 && L[0].id === arg.id && L[0].by === 'click' && F.picked === arg.id };`, markAt);
const emptyAt = await tagEval(`
  await frames(2);
  for (const [x, y] of [[120, 330], [200, 260], [90, 420], [300, 200], [160, 480]]) {
    const el = document.elementFromPoint(x, y);
    if (el && el.id === 'scene' && E.tag().marks.every(m => Math.hypot(m.x - x, m.y - y) > m.r + 12)) return { x, y };
  }
  return null;`);
await tagEval(`window.__n0 = E.tag().log.length; return true;`);
if (emptyAt) await p.mouse.click(emptyAt.x, emptyAt.y);
K.tagMainByClick = !!emptyAt && await tagUntil(`return logSince(window.__n0).some(r => r.act === 'zap' && r.phase === 'up');`, 20000)
  && await tagCheckSrc('mainClick', `const L = logSince(window.__n0); return { main: L[0].act === 'zap' && L[0].by === 'click', tired: st.fightTargets.some(t => t.tired) };`);

/* a hidden act: TAKE stands only while a tired one is within reach; its key does nothing until then; the count */
K.tagHiddenAct = await tagCheckSrc('hidden', `
  const R = {}, A = st.fightBodies.a;
  const n0 = E.tag().log.length;
  R.hiddenNow = document.getElementById('tagA2').classList.contains('hide');
  return R;`);
await p.keyboard.press('KeyE');
K.tagHiddenKeyNothing = await tagCheckSrc('hiddenKey', `await frames(3); return { nothing: !E.tag().log.slice(-1)[0] || E.tag().log.slice(-1)[0].act !== 'take' };`);
await tagEval(`const A = st.fightBodies.a, T = st.fightTargets.find(t => t.tired && !t.taken); T.m.position.set(A.position.x + 1.0, 1.0, A.position.z - 0.4); return true;`);
await tagUntil(`return !document.getElementById('tagA2').classList.contains('hide');`, 20000);
await tagEval(`window.__n0 = E.tag().log.length; return true;`);
await p.keyboard.press('KeyE');
K.tagTakeAndCount = await tagUntil(`return logSince(window.__n0).some(r => r.act === 'take' && r.phase === 'down') && F.left === 2;`, 20000)
  && await tagCheckSrc('count', `
  await frames(3);
  const dots = [...document.querySelectorAll('#tagCount i')];
  return { dots: dots.length === 3 && dots.filter(d => d.classList.contains('lit')).length === 2 && getComputedStyle(document.getElementById('tagCount')).display === 'flex',
           label: document.querySelector('#tagA2 .tgLbl').textContent === 'TAKE' };`);

/* THE SWITCH: by its key; the lens glides from behind one to behind the other (never a jump); a second inside the lock is
   refused; past it, back */
/* (sampled from the page's own frames, from before the press: on a fast frame the whole glide is over before a poll from
   outside could see it; inside the lock — the first frame and the second after the switch, a tenth of a second of the
   mode's clock at most each — a switch asked by the verb and one by the key are both refused) */
await tagEval(`
  window.__n0 = E.tag().log.length; window.__gs = []; window.__lockTries = null;
  const A = st.fightBodies.a, B = st.fightBodies.b;
  window.__gA = [A.position.x, A.position.y + 3.1, A.position.z + 4]; window.__gB = [B.position.x, B.position.y + 3.1, B.position.z + 4];
  let after = -1;
  const f = () => {
    const T = E.tag(); window.__gs.push({ p: T.played, g: T.gliding, l: T.lens, lock: T.lock });
    if (T.played === 'b') {
      after++;
      if (after === 0) window.__lockTries = { verb: kit.tagSwitch() === false };
      if (after === 1) { window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyF' })); window.dispatchEvent(new KeyboardEvent('keyup', { code: 'KeyF' })); }
      if (after === 3) window.__lockTries.key = E.tag().played === 'b' && E.tag().lock > 0;
    }
    if (window.__gs.length < 600 && !(after > 3 && !T.gliding)) requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
  return true;`);
await p.keyboard.press('KeyF');
const swOk = await tagUntil(`return E.tag().played === 'b' && !E.tag().gliding && window.__lockTries && window.__lockTries.key !== undefined;`, 30000);
K.tagSwitch = swOk && await tagCheckSrc('switch', `
  await frames(3);
  const R = {}, L = logSince(window.__n0), gB = window.__gB;
  const d = (l) => Math.hypot(l[0] - gB[0], l[1] - gB[1], l[2] - gB[2]);
  const tot = Math.hypot(window.__gA[0] - gB[0], window.__gA[1] - gB[1], window.__gA[2] - gB[2]);
  const glide = window.__gs.filter(s => s.p === 'b' && s.g).map(s => d(s.l));
  R.told = L.length === 1 && L[0].act === 'switch' && L[0].from === 'a' && L[0].to === 'b' && L[0].by === 'key';
  /* the switch's own frame shows the lens exactly where it stood (behind the one left: no jump), then every frame nearer
     the new one's boom, and it ends there */
  R.glided = glide.length >= 3 && glide.every((v, i) => i === 0 || v <= glide[i - 1] + 1e-9) && glide[1] < tot - 1e-6 && d(E.tag().lens) < 1e-6;
  R.notAJump = glide.length >= 2 && Math.abs(glide[0] - tot) < 1e-3;
  R.lockRefusedVerb = !!window.__lockTries && window.__lockTries.verb === true;
  R.lockRefusedKey = !!window.__lockTries && window.__lockTries.key === true && L.length === 1;
  R.buttonsChangeHands = document.querySelector('#tagA0 .tgLbl').textContent === 'GRIP' && document.querySelector('#tagSw .tgName').textContent === 'GOLD'
    && document.querySelector('#tagA1 .tgLbl').textContent === 'SNIFF' && document.getElementById('tagA2').classList.contains('hide');
  return R;`);
await tagUntil(`return E.tag().lock === 0;`, 30000);
await tagEval(`window.__n0 = E.tag().log.length; return true;`);
await p.keyboard.press('KeyF');
K.tagSwitchBack = await tagUntil(`return E.tag().played === 'a' && logSince(window.__n0).length === 1;`, 20000);

/* a press held does not cross a switch: its up is said as cut, and its lift afterwards says nothing (the one who arrives
   never spends it) */
await tagUntil(`return E.tag().lock === 0;`, 30000);
K.tagHoldCut = await tagCheckSrc('holdCut', `
  const n0 = E.tag().log.length, el = document.getElementById('tagA0');
  el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, pointerId: 41, pointerType: 'touch', isPrimary: true, button: 0 }));
  const down = await poll(() => logSince(n0).some(r => r.act === 'zap' && r.phase === 'down'), 20000);
  const sw = kit.tagSwitch();
  await frames(2);
  el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, cancelable: true, pointerId: 41, pointerType: 'touch', isPrimary: true, button: 0 }));
  await frames(3);
  const L = logSince(n0);
  return { down, sw, cut: L.length === 3 && L[1].act === 'zap' && L[1].phase === 'up' && L[1].cut === 'switch' && L[2].act === 'switch',
           nothingAfter: !L.some(r => r.act === 'grip') };`);

/* the bodies: never closer than their two discs; stopped by the walls (the engine's own test, from where each stands) */
await tagUntil(`return E.tag().lock === 0;`, 30000);
await tagEval(`kit.tagSwitch('a'); return true;`);
await tagUntil(`return E.tag().played === 'a' && !E.tag().gliding;`, 30000);
await tagEval(`const B = st.fightBodies.b; kit.tagPlace('a', B.position.x, B.position.z + 1.4, {}); window.__minD = 9;
  window.__apart = setInterval(() => { const A = st.fightBodies.a, B2 = st.fightBodies.b; window.__minD = Math.min(window.__minD, Math.hypot(A.position.x - B2.position.x, A.position.z - B2.position.z)); }, 30);
  await frames(2); return true;`);
await p.keyboard.down('KeyW');
await tagUntil(`return window.__minD < 0.97;`, 30000);
await p.waitForTimeout(1500);
await p.keyboard.up('KeyW');
await tagEval(`kit.tagPlace('a', -10.2, 3, {}); await frames(2); window.__minX = 0; window.__inWall = false;
  window.__wallT = setInterval(() => { const A = st.fightBodies.a; window.__minX = Math.min(window.__minX, A.position.x); if (E.tagBlocked(A.position.x, A.position.z)) window.__inWall = true; }, 30); return true;`);
await p.keyboard.down('KeyA');
await tagUntil(`return st.fightBodies.a.position.x < -10.85;`, 30000);
await p.waitForTimeout(1500);
await p.keyboard.up('KeyA');
K.tagBodiesKept = await tagCheckSrc('kept', `
  clearInterval(window.__apart); clearInterval(window.__wallT);
  const T = E.tag();
  return { apart: window.__minD >= 0.84 - 1e-6 && window.__minD < 0.97, wall: window.__minX >= -11 && window.__minX < -10.85 && !window.__inWall,
           _minD: window.__minD, _minX: window.__minX, _st: [E.getState(), T.on, T.live, T.played, !!E.kitDebug().event, T.t] };`);

/* the lens kept out of a wall: the violet one stands where his boom would pass through the pillar; switched to, the lens
   stands in front of it, never inside a blocker, and inside the chapter's box */
await tagEval(`kit.tagPlace('a', st.fightHome.a[0], st.fightHome.a[1], {}); kit.tagPlace('b', -3.2, 5.0, {}); await frames(2); return true;`);
await tagUntil(`return E.tag().lock === 0;`, 30000);
await p.keyboard.press('KeyF');
await tagUntil(`return E.tag().played === 'b' && !E.tag().gliding;`, 30000);
K.tagLensClear = await tagCheckSrc('lensClear', `
  await frames(3);
  const T = E.tag(), L = new (E.yaw.position.constructor)(...T.lens);
  return { pulledIn: T.boomK < 0.95, inFront: L.z < st.pillar.position.z - 0.4 - 0.28, notInABlocker: !E.blockers.some(b => b.containsPoint(L)),
           insideBox: L.x >= -10.4 && L.x <= 10.4 && L.z >= -10.4 && L.z <= 10.2,
           _lens: T.lens, _boomK: T.boomK, _b: [st.fightBodies.b.position.x, st.fightBodies.b.position.z], _st: [E.getState(), T.on, T.live, T.played, T.t] };`);

/* v28.0 (R41): THE CRANE (a chapter's `crane`): the same hold with it on keeps the lens's height and turns it down to keep
   his head where the whole boom puts it on the screen, never past its `max`; off again, the pull along the line and the
   boom's own pitch, exactly */
K.tagCrane = await tagCheckSrc('crane', `
  E.tagCrane({ max: 60 }); await frames(3);
  const T = E.tag(), B = st.fightBodies.b, bm = T.boom, V = E.yaw.position.constructor, L = new V(...T.lens);
  const H = new V(B.position.x, B.position.y + 1.6, B.position.z), deg = -E.pitch.rotation.x * 180 / Math.PI, e0 = Math.atan2(bm.up - 1.6, bm.back);
  E.camera.updateMatrixWorld(true); const hp = H.clone().project(E.camera), want = Math.tan(bm.pitch * Math.PI / 180 - e0) / Math.tan(E.camera.fov * Math.PI / 360);
  const R = { held: T.boomK < 0.95, height: near(L.y, B.position.y + bm.up, 1e-9), inFront: L.z < st.pillar.position.z - 0.4 - 0.28,
              notInABlocker: !E.blockers.some(b => b.containsPoint(L)), steeper: deg > bm.pitch + 1 && deg <= 60 + 1e-9 && near(deg, T.pitchNow, 1e-9),
              headKept: deg >= 60 - 1e-9 || Math.abs(hp.y - want) < 0.01, _deg: deg, _hp: [hp.x, hp.y], _want: want, _lens: T.lens };
  E.tagCrane(null); await frames(3);
  const T2 = E.tag();
  R.offExact = near(E.pitch.rotation.x, -bm.pitch * Math.PI / 180, 1e-12) && T2.lens[1] < B.position.y + bm.up - 0.05;
  R._off = [E.pitch.rotation.x, T2.lens];
  return R;`);

/* the other one's mark at the screen's edge while he is out of the picture: his name, his share */
/* (the gold one carries no share of the fixture's own; one is given here, so its ring is seen drawn, and taken back) */
await tagEval(`kit.tagPlace('a', -3.2, 10.3, {}); kit.tagBody('a', { share: 0.5 }); await frames(3); return true;`);
K.tagMate = await tagCheckSrc('mate', `
  await poll(() => document.getElementById('tagMate').classList.contains('on'), 20000);
  await frames(2);
  const el = document.getElementById('tagMate'), r = el.getBoundingClientRect(), T = E.tag();
  const R = { shown: el.classList.contains('on') && el.querySelector('.tmName').textContent === 'GOLD',
           onScreen: r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight,
           share: !el.classList.contains('noShare') && Math.abs(parseFloat(el.querySelector('.tmArc').style.strokeDashoffset) - 50.27 * 0.5) < 0.2,
           _cls: el.className, _a: [st.fightBodies.a.position.x, st.fightBodies.a.position.z], _st: [E.getState(), T.on, T.live, T.played, T.t] };
  kit.tagBody('a', { share: null }); await frames(2);
  R.shareGone = el.classList.contains('noShare');
  return R;`);
await tagEval(`kit.tagPlace('a', st.fightHome.a[0], st.fightHome.a[1], {}); kit.tagPlace('b', st.fightHome.b[0], st.fightHome.b[1], {}); await frames(2); return true;`);

/* under a minigame, the menu and a hidden tab NOTHING moves and the mode's clock stands; a held key's walk stops */
await tagUntil(`return E.tag().lock === 0;`, 30000);
await tagEval(`kit.tagSwitch('a'); return true;`);
await tagUntil(`return E.tag().played === 'a' && !E.tag().gliding;`, 30000);
await p.keyboard.down('KeyW');
await tagUntil(`return st.fightBodies.a.position.z < st.fightHome.a[1] - 0.05;`, 30000);
await p.keyboard.press('KeyM');
await tagUntil(`return E.getState() === 'menu';`, 20000);
const menu0 = await tagEval(`await frames(2); return { z: st.fightBodies.a.position.z, t: E.tag().t };`);
await p.waitForTimeout(2500);
const menu1 = await tagEval(`await frames(2); return { z: st.fightBodies.a.position.z, t: E.tag().t, hud: getComputedStyle(document.getElementById('tagHud')).display, boom: E.tag().wrote };`);
await p.keyboard.up('KeyW');
await p.keyboard.press('KeyM');
await tagUntil(`return E.getState() === 'play' && E.tag().live;`, 20000);
K.tagStillUnderMenu = menu0.z === menu1.z && menu0.t === menu1.t && menu1.hud === 'none' && menu1.boom === true;
if (!K.tagStillUnderMenu) console.log('tag menu', JSON.stringify({ menu0, menu1 }));
K.tagStillUnderPanel = await tagCheckSrc('panel', `
  window.__evr = null; kit.event({ kind: 'tap', secs: 30 }).then(r => { window.__evr = r; });
  await frames(2);
  const a = { z: st.fightBodies.a.position.z, t: E.tag().t };
  await new Promise(r => setTimeout(r, 1500)); await frames(2);
  const R = { stood: st.fightBodies.a.position.z === a.z && E.tag().t === a.t && !E.tag().live, hidden: getComputedStyle(document.getElementById('tagHud')).display === 'none' };
  kit.abortEvent(); await poll(() => window.__evr !== null && E.tag().live, 20000);
  R.back = E.tag().live;
  return R;`);
K.tagStillHidden = await tagCheckSrc('hiddenTab', `
  await frames(2);
  const t0 = E.tag().t;
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
  await new Promise(r => setTimeout(r, 1500));
  delete document.hidden; const w0 = performance.now();
  await frames(1);
  const dt = E.tag().t - t0, since = (performance.now() - w0) / 1000;
  return { atMostATenth: dt <= since + 0.2 + 1e-9, back: E.tag().live, _s: [+dt.toFixed(3), +since.toFixed(3)] };`);      // (what is asked: the second and a half hidden are not counted. The mode's clock may have gone as far as the wall's since the tab came back, and one capped frame, a tenth: 24 Dec 2026. Frames alone could not say it: five of them on a slow machine were over the old line, with nothing of the hidden time in them)

/* A FILM INSIDE IT: under the film no boom at all (the film places the lens by the rig alone); after it the mode is as it
   was: on, the lens behind the played one again, the hands not drawn, the save still the one it opened on, the bodies where
   the film left them */
K.tagFilmInside = await tagCheckSrc('film', `
  const R = {}, A = st.fightBodies.a, B = st.fightBodies.b;
  /* (both at rest first: a walk let go under the menu above coasts on for a moment once play is back, as his own does) */
  let still = 0; await poll(() => { still = E.tag().bodies.every(b => b.v === 0) ? still + 1 : 0; return still >= 3; }, 20000);
  const a0 = [A.position.x, A.position.z, B.position.x, B.position.z], s0 = JSON.stringify(E.tagSave0());
  window.__filmDone = null;
  R.started = kit.film('probe', { onDone: () => { window.__filmDone = true; kit.fade(0, 0.2); } }) === true;
  let zero = true, n = 0;
  await poll(() => { if (E.getState() === 'cine') { n++; const c = E.camera.position; if (c.x !== 0 || c.y !== 0 || c.z !== 0) zero = false; } return window.__filmDone && E.getState() === 'play'; }, 90000);
  R.noBoomInFilm = zero && n >= 2;
  await poll(() => kit.getFade() < 0.02, 30000); await frames(3);
  const T = E.tag();
  R.modeBack = T.on && T.live && T.wrote && near(T.lens[0], A.position.x) && near(T.lens[1], A.position.y + 3.1) && near(T.lens[2], A.position.z + 4.0);
  const vm0 = E.vmPasses(); await frames(3);
  R.handsStillOff = E.vmPasses() === vm0;
  R.saveStillHeld = JSON.stringify(E.tagSave0()) === s0 && JSON.stringify(E.checkpointData().stats) === JSON.stringify(JSON.parse(s0).st.stats);
  R.bodiesStay = A.position.x === a0[0] && A.position.z === a0[1] && B.position.x === a0[2] && B.position.z === a0[3];
  R._a0 = a0; R._a1 = [A.position.x, A.position.z, B.position.x, B.position.z]; R._v = E.tag().bodies.map(b => b.v);
  return R;`);

/* 65 · A LOSS THAT BEGINS AGAIN: the card (its own state, the chapter's words), its guard, and on BEGIN AGAIN the run as the
   mode held it; five running leave the same fight as the first (and from the third the second button) */
const retryOnce = async (i) => {
  await tagEval(`kit.award('sanity', -7); kit.award('awareness', -3); window.__lr = null; const pr = st.fightLose(); window.__lrOk = !!pr && typeof pr.then === 'function'; window.__lrEarly = E.retryPress('again'); if (window.__lrOk) pr.then(r => { window.__lr = r; }); return true;`);
  /* (the press inside the card's first 0.6 s is made in the very task that opened it: asked a call later, on a busy machine it came after the guard, was rightly taken, and
     the card was gone before the click this waits for: 24 Dec 2026, beside another program's work) */
  await tagUntil(`return E.getState() === 'retry';`, 20000);
  const card = await tagEval(`
    const early = window.__lrEarly;
    const c = document.getElementById('retryCard');
    return { early, open: !c.classList.contains('hide') && E.retryState().open, label: document.getElementById('rtLabel').textContent,
             line: document.getElementById('rtLine').textContent, again: document.getElementById('rtAgain').textContent,
             more: !document.getElementById('rtMore').classList.contains('hide') ? document.getElementById('rtMore').textContent : null,
             hud: getComputedStyle(document.getElementById('tagHud')).display };`);
  await p.waitForTimeout(800);
  const useMore = i === 4;
  await p.click(useMore ? '#rtMore' : '#rtAgain');
  await tagUntil(`return E.getState() === 'play' && window.__lr !== null && E.tag().live;`, 20000);
  const after = await tagEval(`await frames(2);
    const s0 = E.tagSave0();
    return { atRetry: F.atRetry, held: { s: s0.st.stats.sanity, a: s0.st.stats.awareness, w: s0.st.stats.wisdom, phase: s0.st.phase },
             restarts: F.restarts, last: F.lastRetry, told: window.__lr && window.__lr.button, presses: E.retryState().presses,
             fight: F.atRetryFight, played: E.tag().played, count: E.tag().count };`);
  return { card, after, useMore };
};
const retries = [];
for (let i = 0; i < 5; i++) retries.push(await retryOnce(i));
K.tagRetry = retries.every((r, i) => r.card.early === false && r.card.open && r.card.label === 'The room was lost' && r.card.again === 'BEGIN AGAIN'
    && r.card.line === 'Begin the fight again from where it opened.' && r.card.hud === 'none'
    && (i < 2 ? r.card.more === null : r.card.more === 'AN EASIER WAY')
    && r.after.atRetry.s === r.after.held.s && r.after.atRetry.a === r.after.held.a && r.after.atRetry.w === r.after.held.w && r.after.atRetry.phase === r.after.held.phase
    && r.after.restarts === i + 1 && r.after.presses === i + 1 && r.after.told === (r.useMore ? 'more' : 'again') && r.after.last === r.after.told
    && typeof r.after.fight === 'string' && r.after.fight === retries[0].after.fight && r.after.count && r.after.count.left === 3);
if (!K.tagRetry) console.log('tag retries', JSON.stringify(retries));

/* 69 · THE BOOM CHANGED WHILE THE MODE IS ON (kit.tagBoom, v28.0: chapter 5's roomy end, R46): never asked, the boom is
   the declaration's; laid at once it reads as laid; eased, part way it stands between the two; null eases back and lets go,
   the declaration's bit for bit again (a desktop here: its `boom`, not the portrait's) */
K.tagBoomOver = await tagCheckSrc('boomOver', `
  const R = {}, D = () => E.tag().boom;
  const b0 = D();
  R.asDeclared = b0.back === 4.0 && b0.up === 3.1 && b0.pitch === 26;
  R.laid = kit.tagBoom({ back: 6, up: 4.5, pitch: 34 }, { secs: 0 }) === true;
  const b1 = D(); R.atOnce = b1.back === 6 && b1.up === 4.5 && b1.pitch === 34 && b1.fov === b0.fov;
  R.letGo = kit.tagBoom(null, { secs: 0 }) === true;
  const b2 = D(); R.backExact = Object.is(b2.back, b0.back) && Object.is(b2.up, b0.up) && Object.is(b2.pitch, b0.pitch) && Object.is(b2.fov, b0.fov);
  kit.tagBoom({ back: 8 }, { secs: 3 });
  await poll(() => D().back > b0.back + 0.3, 30000);
  const bm = D(); R.eased = bm.back > b0.back && bm.back < 8 && bm.up === b0.up && bm.pitch === b0.pitch;
  kit.tagBoom(null, { secs: 0 }); const b3 = D();
  R.backAgain = Object.is(b3.back, b0.back) && Object.is(b3.up, b0.up);
  R.refusedBad = kit.tagBoom('far') === false;
  return R;`);
/* 63 · THE CAPTION IN THE MODE, and every overlap of what the mode adds, by bounding box (a desktop of 900 x 600 here; the
   phone's 390 x 844 and a low phone's 360 x 780 below) */
const TAG_HUD_MINE = ['#tagA0', '#tagA1', '#tagA2', '#tagSw', '#tagCount', '#tagMate', '#caption', '#nofire'];
const TAG_HUD_ALL = TAG_HUD_MINE.concat(['#stats', '#mute', '#menuBtn', '#volWrap', '#objective .obox']);
/* (the measure is ARMED before the press that says the refusal's words, and taken by the page itself in the very task the
   words go up (a watcher on their class), each thing where it stands risen: their rise (0.3 s from nothing, from the frame
   after) and the caption's set aside for the measure and given back. On a slow page the round trips between a touch, its
   acknowledgement and a measure from out here outlasted the words' 2.2 s) */
const tagArm = (pg, MINE = TAG_HUD_MINE, ALL = TAG_HUD_ALL) => pg.evaluate(([mine, all]) => {
  window.__tagOv = null;
  const nf = document.getElementById('nofire'), cp = document.getElementById('caption');
  const measure = (how) => {
    const on = id => { const el = document.getElementById(id); return !!el && el.classList.contains('on'); };
    const keep = [nf.style.animation, cp.style.transition, cp.style.animation];
    nf.style.animation = 'none'; cp.style.transition = 'none'; cp.style.animation = 'none'; void nf.offsetWidth; void cp.offsetWidth;
    const up = { caption: on('caption'), nofire: on('nofire'), words: nf.textContent, take: !document.getElementById('tagA2').classList.contains('hide'),
                 mate: document.getElementById('tagMate').classList.contains('on'), how };
    const shown = el => { for (let a = el; a && a !== document.documentElement; a = a.parentElement) { const cs = getComputedStyle(a); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false; } return true; };
    const box = s => { const el = document.querySelector(s); if (!el || !shown(el)) return null; const r = el.getBoundingClientRect(); return r.width >= 1 && r.height >= 1 ? { s, x: r.left, y: r.top, w: r.width, h: r.height } : null; };
    const B = all.map(box).filter(Boolean), bad = [], off = [];
    for (const a of B) if (a.x < -0.5 || a.y < -0.5 || a.x + a.w > innerWidth + 0.5 || a.y + a.h > innerHeight + 0.5) off.push(a.s);
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const a = B[i], b = B[j]; if (!mine.includes(a.s) && !mine.includes(b.s)) continue;
      if (a.x < b.x + b.w - 0.5 && b.x < a.x + a.w - 0.5 && a.y < b.y + b.h - 0.5 && b.y < a.y + a.h - 0.5) bad.push(a.s + ' x ' + b.s);
    }
    nf.style.animation = keep[0]; cp.style.transition = keep[1]; cp.style.animation = keep[2];
    window.__tagOv = { measured: B.map(b => b.s), bad, off, boxes: B, up };
  };
  if (window.__tagOvMo) window.__tagOvMo.disconnect();
  const mo = window.__tagOvMo = new MutationObserver(() => {
    if (!window.__tagOv && nf.classList.contains('on') && cp.classList.contains('on')) { mo.disconnect(); measure('as the words went up'); }
  });
  mo.observe(nf, { attributes: true, attributeFilter: ['class'] });
  return true;
}, [MINE, ALL]);
const tagRead = (pg) => pg.waitForFunction(() => !!window.__tagOv, null, { timeout: 20000, polling: 100 })
  .then(() => pg.evaluate(() => window.__tagOv), () => pg.evaluate(() => { if (window.__tagOvMo) window.__tagOvMo.disconnect();
    return { measured: [], bad: ['the refusal\'s words never went up'], off: [], up: { nofire: document.getElementById('nofire').className } }; }));
await p.waitForTimeout(950);
/* (everything the mode can put up at once: the caption, TAKE beside a tired one, the other one's mark at the edge while he
   is behind the lens, the count, and a refusal's words, the refusal last so its words are measured standing) */
await tagEval(`
  const A = st.fightBodies.a, T = st.fightTargets[1]; T.tired = true; T.taken = false; T.hidden = false; T.m.position.set(A.position.x + 1, 1, A.position.z - 0.4);
  kit.tagPlace('b', A.position.x + 0.6, A.position.z + 5.0, {});
  kit.captions([{ at: 0, end: 60, text: 'A line said while the fight is on, long enough to wrap a little.' }]);
  kit.tagAct('zap', { blocked: 'Not now.' });
  await poll(() => document.getElementById('caption').classList.contains('on') && !document.getElementById('tagA2').classList.contains('hide')
    && document.getElementById('tagMate').classList.contains('on'), 20000);
  return true;`);
await tagArm(p);
await tagEval(`
  document.getElementById('tagA0').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, pointerId: 51, pointerType: 'mouse', button: 0 }));
  await frames(2);
  document.getElementById('tagA0').dispatchEvent(new PointerEvent('pointerup', { bubbles: true, cancelable: true, pointerId: 51, pointerType: 'mouse', button: 0 }));
  return true;`);
const ovD = await tagRead(p);
K.tagHudDesktop = ovD.bad.length === 0 && ovD.off.length === 0 && ['#tagA0', '#tagA1', '#tagA2', '#tagSw', '#tagMate', '#caption', '#nofire', '#tagCount'].every(s => ovD.measured.includes(s));
console.log('tag HUD 900x600:', JSON.stringify({ bad: ovD.bad, off: ovD.off, measured: ovD.measured, up: ovD.up }));
await tagEval(`kit.tagPlace('a', st.fightHome.a[0], st.fightHome.a[1], {}); kit.tagPlace('b', st.fightHome.b[0], st.fightHome.b[1], {}); await frames(2); return true;`);
await tagEval(`kit.captions(null); kit.tagAct('zap', { blocked: null }); await frames(2); return true;`);

/* LEFT: the rig bit for bit as it was the instant the mode opened (every matrix, the lens, the turns), no boom, the hands
   drawn again, the first person's HUD back, the save moving again */
K.tagLeave = await tagCheckSrc('leave', `
  const R = {};
  R.left = st.fightEnd('restore') === true && !kit.tag().on;
  R.rigExact = Array.isArray(F.rig0) && Array.isArray(F.rig1) && F.rig0.length === F.rig1.length && F.rig0.every((v, i) => Object.is(v, F.rig1[i]));
  R.noBoom = E.camera.position.x === 0 && E.camera.position.y === 0 && E.camera.position.z === 0 && !E.tag().wrote;
  await frames(3);
  const vm0 = E.vmPasses(); await frames(3);
  R.handsBack = E.vmPasses() > vm0;
  R.hudBack = !document.body.classList.contains('tagOn') && getComputedStyle(document.getElementById('tagHud')).display === 'none'
    && document.body.classList.contains('weaponUp') && getComputedStyle(document.getElementById('visionBtn')).display !== 'none'
    && getComputedStyle(document.querySelector('.cBtn')).display !== 'none';
  R.saveMoves = !E.tagSave0() && JSON.stringify(E.checkpointData().stats) === JSON.stringify(E.worldState().stats);
  R.refusedAfter = kit.tagAct('zap', { wait: 0.5 }) === false && kit.tagSwitch() === false && kit.retry({}) === false && kit.tagBoom({ back: 6 }) === false;
  return R;`);
await tagEval(`kit.take('rifle'); kit.button('nose', null); await frames(2); return true;`);
K.buttonGone = await tagCheckSrc('buttonGone', `await frames(2); return { gone: !document.querySelector('.cBtn') && E.buttons().length === 0 && !document.body.classList.contains('hasCBtn') };`);

/* v28.0 (the films' builder, measured): A FILM FROM PLAY THAT KEEPS ITS OWN VIEW gives the arm back on play's first frame, as
   the film found it (restoreWorld hides it for a scene's card; play has none) — read by the page on that very frame; and a
   film that does not keep its view is untouched: an arm hidden in play before it is hidden after it, as it always was */
const filmArm = (key, hideBefore) => tagEval(`
  await frames(2);
  E.armR.visible = !arg.hide; await frames(2);
  const before = E.armNow().rv;
  window.__armFirst = null; window.__filmDone = null; let was = E.getState();
  const f = () => { const s = E.getState(); if (was === 'cine' && s === 'play' && window.__armFirst === null) window.__armFirst = E.armNow().rv; was = s;
                    if (window.__armFirst === null) requestAnimationFrame(f); };
  requestAnimationFrame(f);
  const started = kit.film(arg.key, { onDone: () => { window.__filmDone = true; kit.fade(0, 0.2); } }) === true;
  await poll(() => window.__filmDone && E.getState() === 'play' && window.__armFirst !== null, 90000);
  await poll(() => kit.getFade() < 0.02, 30000); await frames(2);
  const r = { started, before, first: window.__armFirst, after: E.armNow().rv };
  E.armR.visible = true; await frames(2);
  return r;`, { key, hide: hideBefore });
const kvShown = await filmArm('keepView', false), kvHidden = await filmArm('keepView', true), nkHidden = await filmArm('probe', true);
K.filmKeepViewArmBack = kvShown.started && kvShown.before === true && kvShown.first === true && kvShown.after === true
  && kvHidden.started && kvHidden.before === false && kvHidden.first === false;
K.filmNoKeepArmUntouched = nkHidden.started && nkHidden.before === false && nkHidden.first === false && nkHidden.after === false;
if (!K.filmKeepViewArmBack || !K.filmNoKeepArmUntouched) console.log('film arm', JSON.stringify({ kvShown, kvHidden, nkHidden }));
await p.evaluate((parts) => { window.__tag = parts; }, tagParts);
if (Object.entries(K).some(([k, v]) => /^(tag|button|chillSour)/.test(k) && v !== true))
  console.log('tag trace', JSON.stringify(await p.evaluate(() => window.__tagTrace)));
await p.evaluate(() => { clearInterval(window.__tagPin); clearInterval(window.__tagTraceT); window.__enc.stats.sanity = 100; window.__enc.stats.awareness = 50; });
// the lens level again, as the block found it: the walk to the pile below sets only the yaw
await p.evaluate(() => { window.__enc.pitch.rotation.x = 0; });
out.kit = K;

// walk to the thing (teleport: this is not a movement test)
await p.evaluate(() => {
  const c = window.__enc.chapter;
  window.__enc.yaw.position.set(c.shrine.x + 1.2, 1.62, c.shrine.z + 2.6);
  window.__enc.yaw.rotation.y = Math.PI;      // face back toward the shrine
});
await p.waitForTimeout(1500);
out.inReach = await p.evaluate(() => window.__enc.pileDist() < window.__enc.INTERACT_R);

// the decision opens on a chapter the engine has never seen
out.decisionOpens = await p.evaluate(() => {
  window.__enc.interactPile();
  return window.__enc.getState() === 'decide';
});
/* v33.0 (seam 98): a chapter that declares no `decideScene` has its decision as it always was */
K.decideSceneAbsent = await p.evaluate(() => !document.getElementById('decide').classList.contains('scene'));
out.fixtureWords = await p.evaluate(() =>
  (document.getElementById('qtext')?.textContent || '').includes('marker on the floor'));

// pick one and let its scene run. The wait is not padding: pick() ignores
// anything inside 340 ms of the panel opening, because the panel appears
// under wherever the finger already was and a stray event is not a decision.
await p.waitForTimeout(700);
await p.evaluate(() => window.__enc.pick(2));
await p.waitForTimeout(1200);
out.cutscenePlays = await p.evaluate(() => window.__enc.getState() === 'cine');
await p.waitForFunction(() => window.__enc.getState() !== 'cine', null, { timeout: 60000 });
await p.waitForTimeout(1200);
out.reachesOutcome = await p.evaluate(() => window.__enc.getState() === 'result');
// v7.0: what play did is on the card — the switch flipped, +3 awareness
out.conductOnCard = await p.evaluate(() => {
  const el = document.getElementById('conduct');
  return !!el && !el.classList.contains('hide') && el.textContent.includes('light on') && el.textContent.includes('+3');
});
// the teaching writes itself a letter at a time, and only after the stat rows
// have finished animating — so poll for it rather than guessing a duration
out.fixtureTeaching = await p.waitForFunction(() =>
  (document.getElementById('teach')?.textContent || '').includes('Looking costs nothing'),
  null, { timeout: 60000 }).then(() => true).catch(() => false);

/* v34.0 (25 Dec 2026, the hundred-and-fourteenth seam) · A CHAPTER'S LAMPS ARE ITS OWN (`render.ownLamps`): a lamp another chapter's world left at the scene's top is taken out before the world of a chapter that declares
   it is built, the engine's own three let be; since 29 Dec 2026 (Chad's R345) of every chapter's, said or not; only one that says `ownLamps: false` finds the lamp where it was left */
const ownLampsProof = await p.evaluate(() => {
  const E = window.__enc, C = window.__CHAPTERS__.chtest, had = C.render, on = (L) => E.scene.children.includes(L), lamp = E.scene.children.find(o => o.isDirectionalLight), three = E.scene.children.filter(o => o.isLight && !o.isPointLight && !o.isSpotLight && !o.userData.pad), R = {};      // (the engine's own three; the stand-ins that keep a paint's lamps at one number, all at nought, are none of them: since build 301)
  const L = lamp.clone(); L.intensity = 0.001; E.scene.add(L); R.laid = on(L) && three.length === 3;
  E.rebuildStage(); R.taken = !on(L); R.engineKept = three.every(on);
  C.render = { phoneRatio: had.phoneRatio, ownLamps: false }; E.rebuildStage(); R.saidNoKeepsIt = on(L) && three.every(on);
  C.render = { phoneRatio: had.phoneRatio }; E.rebuildStage(); R.absentTakesItToo = !on(L) && three.every(on);      // (29 Dec 2026, Chad's R345: so for every chapter)
  C.render = had; E.rebuildStage(); R.takenAgain = !on(L);
  E.rebuildStage(window.__CHAPTERS__.ch1); R.goneForAnother = !on(L) && three.every(on); E.scene.remove(L);
  E.rebuildStage();      // (2 Jan 2027: and the test's own world put back: chapter 1's had been left standing for all that came after, and since chapter 1 has a colour of its own, its colour lay over the test's pictures: `gradeSeam` and `lifeLook` said no to a picture no player ever sees)
  /* (and the light states a device learnt while that lamp still stood in the chapter are not made again for it) */
  const KEY = 'mz.encounters.lightsets', N = '2,9,0,0,1,0,0,0', was = localStorage.getItem(KEY);
  try { const all = JSON.parse(was || '{}'); for (const k of ['chtest', 'chtest:low']) all[k] = [...(all[k] || []), N]; localStorage.setItem(KEY, JSON.stringify(all)); R.oldListPassed = !E.lightMem().includes(N); C.render = { phoneRatio: had.phoneRatio, ownLamps: false }; R.saidNoKeepsIts = E.lightMem().includes(N); } finally { C.render = had; if (was === null) localStorage.removeItem(KEY); else localStorage.setItem(KEY, was); }
  return R;
}).catch(e => ({ threw: String(e && e.message || e) }));
/* (2 Jan 2027: every number of the place's light that is handed to the card only when it changed IS seen to change: nudged one by one) */
const numbersProof = await p.evaluate(() => window.__enc.placeStamp()).catch(e => ({ threw: String(e && e.message || e) }));
K.placeNumbers = numbersProof.numbers > 30 && Array.isArray(numbersProof.deaf) && numbersProof.deaf.length === 0; if (!K.placeNumbers) console.log('the light\'s numbers the card would not be told of:', JSON.stringify(numbersProof));
K.ownLampsSeam = Object.values(ownLampsProof).every(v => v === true); if (!K.ownLampsSeam) console.log('own lamps proof parts:', JSON.stringify(ownLampsProof));

// and the world survives being swapped back to the real chapter, in place
out.swapsBack = await p.evaluate(() => {
  const chapters = window.__CHAPTERS__;
  if (!chapters || !chapters.ch1) return false;
  window.__enc.rebuildStage(chapters.ch1);
  return !!window.__enc.chapterWorld() && window.__enc.blockers.length > 0;
});
await p.waitForTimeout(1500);
out.aliveAfterSwap = await p.evaluate(() =>
  isFinite(window.__enc.pileDist()) && window.__enc.getState() !== 'error');
/* v23.0 · S40: and kitReset clears a pose (here, at the end — it clears the conduct the card above read) */
await p.evaluate(() => { window.__enc.kit.handPose('cross', 1, { secs: 0 }); window.__enc.kit.rain(1); window.__enc.kit.lens(44, { secs: 0 }); window.__enc.kit.hush(1, { secs: 0 }); });   // (v24.0: and rain, for the reset to clear; v26.0: a borrowed lens and a hush)
await p.evaluate(() => { const k = window.__enc.kit; k.health({ label: 'x', k: 0.5, at: () => [0, 1, 0] }); k.edge({ k: 1, secs: 0.01 }); k.sprayColor(0xff0000); k.visionUrge('open'); k.weaponGlow(true); });
await p.evaluate(() => window.__enc.kit.press(0.6, { secs: 0, cine: true }));   // (v29.0, seam 81: the pressure, for the reset to clear)   // (v27.0: the stakes, for the reset to clear; seam 67: and the fire button's glow)
await until(() => window.__enc.hpose().on && window.__enc.armNow().lv, 20000).catch(() => {});
await p.evaluate(() => { const m = document.getElementById('moth'); m.classList.add('on', 'said'); window.__mothBefore = m.classList.contains('on'); });   // (v33.0, seam 92: the moth's layer laid, for the reset to clear: here the outcome card is up, where kit.moth is refused by design)
await p.evaluate(() => window.__enc.kitReset());
await p.waitForTimeout(400);
K.hposeClearedByReset = await p.evaluate(() => { const e = window.__enc, a = e.armNow(); return e.hpose().on === false && a.lv === false; });
K.rainClearedByReset = await p.evaluate(() => { const w = window.__enc.wxState(); return !w.visible && w.k === 0 && w.thunder === 0; });   // v24.0 (S45)
K.lensClearedByReset = await p.evaluate(() => { const l = window.__enc.lens(); return l.took === false && l.fov === 72; });               // v26.0 (S47)
K.hushClearedByReset = await p.evaluate(() => { const h = window.__enc.hush(); return h.k === 0 && h.wired === false; });                 // v26.0 (S48)
K.barClearedByReset = await p.evaluate(() => window.__enc.kitBar() === null);                                                       // v27.0 (S52)
K.stakesClearedByReset = await p.evaluate(() => { const q = window.__enc.stakes(); return q.life.on === false && q.edge.to === 0 && q.edge.k === 0 && q.edge.cine === false && q.spray.col === null && q.spray.scale === 1 && q.urge === false && q.wave.on === false && q.show === null; });   // v27.0 (S54, S56, S55, S57)
K.pressClearedByReset = await p.evaluate(() => { const q = window.__enc.press(); return q.k === 0 && q.to === 0 && q.cine === false && q.tex === false && q.beat === 0
  && q.tint === null && q.beatK === 0.15 && q.flare === 0; });   // (v29.0, R105: and its tint, beat and flare)   // v29.0 (seam 81)
K.glowClearedByReset = await p.evaluate(() => !document.body.classList.contains('wpnGlow') && window.__enc.weaponGlowOn() === false);   // v27.0 (seam 67)
K.mothClearedByReset = await p.evaluate(() => window.__mothBefore === true && !document.getElementById('moth').classList.contains('on'));   // v33.0 (seam 92)
/* v27.0 (S50): a chapter that declares no vision takes the seam down (no eye, no state, no class): what setChapter's
   kitReset does on a real change of chapter. The swap above is rebuildStage alone, which builds the next stage and keeps
   the chapter (CH), so the fixture's own declaration is taken away for a moment instead, and put back */
K.visionGoneWithChapter = await p.evaluate(() => {
  const E = window.__enc, C = window.__CHAPTERS__.chtest, had = C.vision;
  delete C.vision; E.kitReset();
  const v = E.vision();
  const gone = v.decl === false && v.on === false && v.r === 0 && !document.body.classList.contains('hasVision') && !document.body.classList.contains('visionOn');
  C.vision = had; E.kitReset();
  return gone && E.vision().decl === true && document.body.classList.contains('hasVision');
});
/* v33.0 (build 128, R31 of docs/V33.0-E5C5-PLAN.md): A CHANGE OF CHAPTER SETS SPIRIT VISION UP FROM THE NEW CHAPTER'S OWN
   DECLARATION. kitReset only shut it while one was set up, so a chapter entered from another with Spirit Vision opened his
   sight with the last chapter's sounds, bed, music, heart and look (episode 5 chapter 4 entered from chapter 3: no bed, no
   music, no heart; chapter 3's sounds, let go with its pack), for every pair of such chapters from 20 Nov to 20 Dec. Here a
   new declaration object stands in for the next chapter's: it is taken at the reset, kept by a second (the same chapter
   begun again), and the fixture's own is taken back when it returns */
K.visionOwnAfterChange = await p.evaluate(() => {
  const E = window.__enc, C = window.__CHAPTERS__.chtest, had = C.vision, R = {};
  R.before = E.vision().own === true;
  C.vision = Object.assign({}, had, { sound: Object.assign({}, had.sound || {}, { on: 'fixtureVisOn' }) }); E.kitReset();
  let v = E.vision(); R.taken = v.own === true && v.sound === 'fixtureVisOn' && v.on === false && v.r === 0;
  E.kitReset(); v = E.vision(); R.kept = v.own === true && v.sound === 'fixtureVisOn';
  C.vision = had; E.kitReset(); v = E.vision(); R.back = v.own === true && v.sound === ((had.sound || {}).on || null);
  return R.before && R.taken && R.kept && R.back ? true : JSON.stringify(R);
});
/* v27.0 (seam 67): with no weapon there is no button to glow: kit.weaponGlow refused, nothing drawn (the fixture's own weapon
   taken away for a moment, as the vision's is above, and put back) */
K.glowNeedsWeapon = await p.evaluate(() => {
  const E = window.__enc, C = window.__CHAPTERS__.chtest, had = C.weapon;
  delete C.weapon; E.kitReset();
  const refused = E.kit.weaponGlow(true) === false && !document.body.classList.contains('wpnGlow') && E.weaponGlowOn() === false;
  C.weapon = had; E.kitReset();
  return refused && E.kit.weaponGlow(true) === true && E.kit.weaponGlow(false) === true && !document.body.classList.contains('wpnGlow');
});

/* v27.0 (the fifty-third seam): THE CHAPTER'S OWN LOSS, last of all (Retry begins the chapter again, and nothing after
   this reads the run). Refused outside play; from play, its film (the fixture's own) and its two lines on the card, his
   nerve NOT emptied by it (the loss is the chapter's, not his nerve's); an own loss with no lines has the sheet's two; and
   Retry gives play back */
K.loseRefusedOutsidePlay = await p.evaluate(() => { const E = window.__enc, st = E.getState(); return st !== 'play' && E.kit.lose({ say: 'x' }) === false && E.getState() === st; });
await p.evaluate(() => window.__enc.restart());
K.loseOwn = await until(() => window.__enc.getState() === 'play', 120000).then(async () => {
  await p.evaluate(() => { window.__enc.stats.sanity = 80; });
  const took = await p.evaluate(() => window.__enc.kit.lose({ film: 'probe', say: 'Her life ran out.', teaching: 'See first.' }));
  const lost = await until(() => window.__enc.getState() === 'lost', 120000).then(() => true, () => false);
  /* (the teaching is TYPED onto the card after its first line: it is read once written, never the moment the card opens;
     build 20's run, on a slow box, read it empty and failed a card that was right) */
  await until(() => /See first\./.test(document.getElementById('overTeach').textContent), 60000).catch(() => {});
  const L = await p.evaluate(() => ({ say: document.getElementById('overSay').textContent, teach: document.getElementById('overTeach').textContent, san: window.__enc.stats.sanity }));
  console.log('loseOwn', JSON.stringify({ took, lost, L }));
  return took === true && lost && L.say === 'Her life ran out.' && /See first\./.test(L.teach) && L.san > 0;
}, () => false);
/* (v27.0, seam 66: the card's buttons answer only once it is ready, as a player's finger only finds them then: the harness
   waits for that, where it had pressed the instant the card opened) */
const lostReady = (id = 'retryBtn') => p.waitForFunction((id) => { const b = document.getElementById(id);
  return window.__enc.getState() === 'lost' && !!b && !b.classList.contains('waiting') && !b.classList.contains('hide'); }, id, { timeout: 120000 }).then(() => true, () => false);
await lostReady();
await p.evaluate(() => document.getElementById('retryBtn').click());
K.loseRetry = await until(() => window.__enc.getState() === 'play', 120000).then(() => true, () => false);
K.loseSheetLines = K.loseRetry && await p.evaluate(() => window.__enc.kit.lose({})) === true
  && await until(() => window.__enc.getState() === 'lost', 120000).then(() => true, () => false)
  && await p.evaluate(() => { const s = document.getElementById('overSay').textContent; return s.length > 0 && s !== 'Her life ran out.'; });
await lostReady();
await p.evaluate(() => document.getElementById('retryBtn').click());
await until(() => window.__enc.getState() === 'play', 120000).catch(() => {});

/* v27.0 (the sixty-sixth seam): A LOSS THAT BEGINS AGAIN AT THE CHAPTER'S HELD POINT (Chad, R139, R144). Held in play, the
   save IS the held run while the run moves on; a loss that asks for it keeps it, its card offers Restart chapter under
   Retry, a press before the card is ready is no press, and Retry pressed twice at once (a double tap) lands ONCE, at the
   held phase, stats, earnings and place (never the chapter's start), up from black, with the point let go; Restart
   chapter is the chapter's start; a loss that does not ask, or asks with nothing held, is the chapter's start with no
   second button; refused outside play; null lets the point go and the save follows the run; kitReset lets it go */
{
  const R = {}, FILM = { film: 'probe', say: 'Her life ran out.', teaching: 'See first.' };
  const holdAt = () => p.evaluate(() => { const E = window.__enc, k = E.kit;
    E.stats.sanity = 66; k.setPhase('held:1'); k.conduct({ note: 'Held note.' });
    E.yaw.position.set(1.25, 1.62, 2.5); E.yaw.rotation.y = 0.4;
    return k.losePoint() === true; });
  const moveOn = () => p.evaluate(() => { const E = window.__enc, k = E.kit;
    E.stats.sanity = 41; k.setPhase('after'); k.conduct({ note: 'After note.' }); E.yaw.position.set(3, 1.62, 4); });
  const lostBy = async (o) => await p.evaluate((o) => window.__enc.kit.lose(o), o) === true && await until(() => window.__enc.getState() === 'lost', 120000).then(() => true, () => false);
  R.held = await holdAt();
  await moveOn();
  R.saveIsHeld = await p.evaluate(() => { const E = window.__enc, h = E.loseHold(), cd = E.checkpointData();
    return !!h && h.ch === 'chtest' && h.st.phase === 'held:1' && h.st.stats.sanity === 66 && h.at.x === 1.25
      && cd.phase === 'held:1' && cd.stats.sanity === 66 && cd.at.x === 1.25 && cd.at.z === 2.5
      && cd.conduct.notes.includes('Held note.') && !cd.conduct.notes.includes('After note.')
      && E.checkpointData({ at: null }).phase === null; });                  // (a save that names its place is never the held one)
  R.lostHeld = await lostBy({ ...FILM, resume: true });
  R.refusedOutsidePlay = await p.evaluate(() => window.__enc.kit.losePoint() === false && window.__enc.loseAgainHeld() === true);
  R.earlyPressIgnored = await p.evaluate(() => { const b = document.getElementById('retryBtn');
    if (!b.classList.contains('waiting')) return null;                         // (the card was ready already: nothing to try)
    b.click(); return window.__enc.getState() === 'lost'; });
  R.cardReady = await lostReady() && await lostReady('restartChBtn');
  R.secondButton = await p.evaluate(() => { const b = document.getElementById('restartChBtn');
    return getComputedStyle(b).display !== 'none' && b.textContent.trim().length > 0; });
  R.retryOnce = await p.evaluate(() => { const E = window.__enc, b = document.getElementById('retryBtn');
    b.click(); b.click();                                                      // a double tap: the second finds play
    const k = E.kit, at = E.yaw.position;
    return E.getState() === 'play' && k.getPhase() === 'held:1' && E.stats.sanity === 66
      && Math.abs(at.x - 1.25) < 1e-6 && Math.abs(at.z - 2.5) < 1e-6 && Math.abs(E.yaw.rotation.y - 0.4) < 1e-6
      && k.getConduct().notes.includes('Held note.') && !k.getConduct().notes.includes('After note.')
      && E.loseHold() === null && E.loseAgainHeld() === false && k.getFade() > 0.9; });
  R.upFromBlack = await until(() => window.__enc.kit.getFade() === 0, 120000).then(() => true, () => false);
  R.stillHeldPhase = await p.evaluate(() => window.__enc.kit.getPhase() === 'held:1');
  /* Restart chapter: the chapter's start */
  R.held2 = await holdAt(); await moveOn();
  R.lostHeld2 = await lostBy({ ...FILM, resume: true });
  R.restartReady = await lostReady('restartChBtn');
  R.restartIsStart = await p.evaluate(() => { const E = window.__enc;
    document.getElementById('restartChBtn').click();
    return E.getState() === 'play' && E.kit.getPhase() === null && E.stats.sanity === 100 && E.loseHold() === null && E.loseAgainHeld() === false; });
  /* a loss that does not ask: the chapter's start, no second button, though a point is held */
  R.held3 = await holdAt();
  R.lostPlain = await lostBy({ ...FILM });
  R.plainCard = await lostReady() && await p.evaluate(() => window.__enc.loseAgainHeld() === false
    && getComputedStyle(document.getElementById('restartChBtn')).display === 'none');
  R.plainRetryIsStart = await p.evaluate(() => { const E = window.__enc; document.getElementById('retryBtn').click();
    return E.getState() === 'play' && E.kit.getPhase() === null && E.loseHold() === null; });
  /* a loss that asks with nothing held: the same */
  R.lostNothingHeld = await lostBy({ ...FILM, resume: true });
  R.nothingHeldCard = await lostReady() && await p.evaluate(() => window.__enc.loseAgainHeld() === false
    && getComputedStyle(document.getElementById('restartChBtn')).display === 'none');
  R.nothingHeldRetryIsStart = await p.evaluate(() => { const E = window.__enc; document.getElementById('retryBtn').click();
    return E.getState() === 'play' && E.kit.getPhase() === null; });
  /* let go by null (the save follows the run again) and by kitReset */
  R.nullLetsGo = await holdAt() && await p.evaluate(() => { const E = window.__enc, k = E.kit;
    k.setPhase('moved'); const heldSave = E.checkpointData().phase === 'held:1';
    k.losePoint(null); return heldSave && E.loseHold() === null && E.checkpointData().phase === 'moved'; });
  R.resetLetsGo = await holdAt() && await p.evaluate(() => { const E = window.__enc; E.kitReset(); return E.loseHold() === null; });
  await p.evaluate(() => { const E = window.__enc; E.kit.setPhase(null); E.stats.sanity = 100; });
  console.log('losePointSeam', JSON.stringify(R));
  K.losePointSeam = Object.entries(R).every(([k, v]) => v === true || (k === 'earlyPressIgnored' && v === null));
}
/* (v33.0, build 130) THE FILM'S LOOK AND FOCUS (seams 94 and 95) HERE, AMONG THE RESETS IN PLAY, where it begins and ends in
   play: at first it stood just after the decision, on the outcome card, where its film was refused and its wait ran out
   (build 129c); moved before the decision, its kitResets cleared the conduct banked at the switch, and conductOnCard failed
   on build 129's run alone (21 Dec 2026) */
/* v33.0 (seam 94, R32 and R33 of docs/V33.0-E5C5-PLAN.md): THE FILM'S LOOK. ABSENT (the fixture declares none): nothing
   built, copied or drawn, however many frames pass. DECLARED (the fixture's render given a grade for a moment, as the next
   chapter's would be, kitReset taking it): built, the frame copied with its mip chain and drawn back every frame with no GL
   error, its grain read off the picture itself (the difference between neighbouring pixels well over the ungraded picture's);
   kit.grade at once (colour taken out: the picture grey) and eased on wall time (half-way read between its ends, then home);
   kitReset putting the declaration back at once; taken away, its texture let go, nothing drawn, and the picture as it was */
/* (2 Jan 2027: the test's own world under this and all that follows: `swapsBack` above leaves chapter 1's standing, which since build 301 wears a lighting design with a colour of its own. And the eye stood where it has the yard's whole length before it: the soft focus is asked of two cards at a metre and a half and at four,
   and where the checks above had left him a wall stood nearer than the second) */
/* (2 Jan 2027, found by asking the page what it saw: the scenes' own checks above end on the outcome card, and no film begins behind a card: back to play first, as a player's own tap on it would) */ if (await p.evaluate(() => window.__enc.getState() !== 'play')) { await p.evaluate(() => window.__enc.restart()); await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 60000, polling: 50 }); await settle(); } 
await p.evaluate(() => window.__enc.rebuildStage()); await settle(); await p.evaluate(() => { const E = window.__enc; E.yaw.position.x = 0; E.yaw.position.z = 9; E.yaw.rotation.y = 0; E.pitch.rotation.x = 0; }); await settle();
K.gradeSeam = await (async () => {
  const vp = p.viewportSize();
  const grab = async () => sharp(await p.screenshot({ clip: { x: Math.round(vp.width / 2 - 160), y: Math.round(vp.height / 2 - 100), width: 320, height: 200 } })).removeAlpha().raw().toBuffer();
  const hf = (b) => { let t = 0, n = 0; for (let i = 3; i < b.length; i++) { if (i % 960 < 3) continue; t += Math.abs(b[i] - b[i - 3]); n++; } return t / n; };
  const spread = (b) => { let t = 0, n = 0; for (let i = 0; i + 2 < b.length; i += 3) { t += Math.abs(b[i] - b[i + 1]) + Math.abs(b[i + 1] - b[i + 2]); n++; } return t / n; };
  const fr = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
  const gs = () => p.evaluate(() => window.__enc.grade());
  const R = {};
  R.play = await p.evaluate(() => window.__enc.getState() === 'play');
  const g0 = await gs();
  R.absent = g0.decl === false && g0.live === false && out.gradeNotAtBoot === true;      // (29 Dec 2026: nothing built and nothing drawn is asked where the page has just opened, `gradeNotAtBoot`: by here the films' own checks above have asked for a look and a soft background, and given them back)
  await fr(4);
  const g0b = await gs();
  R.absentNothing = g0b.drawn === g0.drawn && g0b.copied === g0.copied;
  await p.evaluate(() => { const el = document.createElement('style'); el.id = '__gradeBare';
    el.textContent = 'body *{visibility:hidden!important}#scene{visibility:visible!important}'; document.head.appendChild(el); });
  await fr(3);
  const A = await grab();
  await p.evaluate(() => { const E = window.__enc, C = window.__CHAPTERS__.chtest; window.__gradeHad = C.render;
    C.render = Object.assign({}, C.render || {}, { grade: { grain: 0.3, sat: 1 } }); E.kitReset(); });
  R.drawsWhenDeclared = await p.waitForFunction(() => window.__enc.grade().drawn >= 3, null, { timeout: 120000, polling: 50 }).then(() => true, () => false);
  await fr(2);
  const g1 = await gs();
  R.drawn = g1.decl === true && g1.live === true && g1.ok === true && g1.err === 0 && g1.built === true && g1.tex === true && g1.copied >= 3;
  const B = await grab();
  R.grainSeen = hf(B) > 3 * hf(A) + 6;
  await p.evaluate(() => window.__enc.kit.grade({ grain: 0, sat: 0 }, { secs: 0 })); await fr(3);
  const C0 = await grab();
  R.atOnce = hf(C0) < hf(A) + 4 && (spread(A) < 3 || spread(C0) < 0.35 * spread(A) + 1);
  await p.evaluate(() => window.__enc.kit.grade({ sat: 1 }, { secs: 2 }));
  await p.waitForFunction(() => { const g = window.__enc.grade(); return g.cur && g.cur.sat > 0; }, null, { timeout: 60000, polling: 20 });
  const gm = await gs();
  R.eases = gm.easing === true && gm.cur.sat > 0 && gm.cur.sat < 1;
  R.arrives = await p.waitForFunction(() => { const g = window.__enc.grade(); return g.easing === false && g.cur.sat === 1; }, null, { timeout: 60000, polling: 50 }).then(() => true, () => false);
  await p.evaluate(() => window.__enc.kitReset());
  const gr = await gs();
  R.reset = gr.decl === true && gr.easing === false && gr.cur.grain === 0.3 && gr.cur.sat === 1;
  /* (seam 95) THE FILM'S FOCUS, riding the look: refused nothing in play (asked there, nothing drawn); in a film, its depth
     drawn every frame and the picture softened (its neighbouring pixels' difference well under the same film's unfocused);
     let go with the film's end */
  await p.evaluate(() => window.__enc.kit.grade({ grain: 0 }, { secs: 0 })); await fr(2);
  const f0 = await p.evaluate(() => { const E = window.__enc; const ok = E.kit.focus({ dist: 0.3, range: 0.05, blur: 5 }, { secs: 0 }); return { ok, f: E.focus() }; });
  await fr(4);
  const f1 = await p.evaluate(() => window.__enc.focus());
  R.focusNotInPlay = f0.ok === true && f1.live === false && f1.drawn === f0.f.drawn;
  await p.evaluate(() => window.__enc.kit.focus(null, { secs: 0 })); await fr(2);
  const fr0 = await p.evaluate(() => window.__enc.focus().drawn);
  const filmOn = await p.evaluate(() => window.__enc.kit.film('phone', {}) === true);
  await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 60000, polling: 50 });
  /* (held at 0.05 s: the phone covers the world from 0.2 s, and on a slow box three frames ran past it, so the picture to be
     softened was flat (hf 0) and focusInFilm read nothing, build 129's run alone) */
  await p.evaluate(() => window.__enc.cine.seek(0.05));
  await fr(3);
  /* (2 Jan 2027: a picture that has something in it to be softened, whatever world stands there: a check four metres off, for these two pictures) */
  await p.evaluate(() => { const E = window.__enc, { T } = window.__fxKit, cam = E.camera, cv = document.createElement('canvas'); cv.width = cv.height = 512; const c = cv.getContext('2d'); for (let y = 0; y < 512; y += 4) for (let x = 0; x < 512; x += 4) { c.fillStyle = (x + y) & 4 ? '#5a5a5a' : '#0a0a0a'; c.fillRect(x, y, 4, 4); } const tx = new T.CanvasTexture(cv), m = new T.Mesh(new T.PlaneGeometry(9, 9), new T.MeshBasicMaterial({ map: tx, fog: false })); m.quaternion.copy(cam.getWorldQuaternion(new T.Quaternion())); m.position.set(0, 0, -4).applyQuaternion(m.quaternion).add(cam.getWorldPosition(new T.Vector3())); m.frustumCulled = false; E.scene.add(m); window.__softCard = m; }); await fr(3);
  const S0 = await grab();
  await p.evaluate(() => window.__enc.kit.focus({ dist: 0.3, range: 0.05, blur: 5 }, { secs: 0 }));
  await p.waitForFunction((d) => window.__enc.focus().drawn >= d + 2, fr0, { timeout: 60000, polling: 30 }).catch(() => {});
  await fr(2);
  const S1 = await grab();
  const f2 = await p.evaluate(() => { const m = window.__softCard; m.removeFromParent(); m.geometry.dispose(); m.material.map.dispose(); m.material.dispose(); return window.__enc.focus(); });
  R.focusInFilm = filmOn && f2.live === true && f2.rt === true && f2.drawn >= fr0 + 2 && hf(S1) < 0.7 * hf(S0);
  /* (25 Dec 2026) AN OUTLINE KEPT (kit.focus's `edge`): not asked, its small pass is never drawn (none in this film so far). Then a white card a metre and a half before the lens, its side leaning, a fine check of grey and black four metres behind it, the focus on the card: along the card's side, how far the picture of it goes
     from the one drawn with no focus at all. As it was, the soft room was cut into the side two points at a time; asked, the side is the side the game drew, the check beside it as soft as before, one small pass a frame; not asked again, no pass more, and the picture is the one before to the byte */
  const ed = await p.evaluate(async () => { const E = window.__enc, { T } = window.__fxKit, K = E.kit, cam = E.camera, sc = E.scene, frs = (n) => window.__clk.frames(n), n0 = E.focus().edges, own = [], put = (m, x, y, z, r) => { m.quaternion.copy(cam.getWorldQuaternion(new T.Quaternion())); m.position.set(x, y, z).applyQuaternion(m.quaternion).add(cam.getWorldPosition(new T.Vector3())); if (r) m.rotateZ(r); m.frustumCulled = false; sc.add(m); own.push(m); };
    const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const c = cv.getContext('2d'); for (let y = 0; y < 1024; y += 4) for (let x = 0; x < 1024; x += 4) { c.fillStyle = (x + y) & 4 ? '#3a3a3a' : '#060606'; c.fillRect(x, y, 4, 4); } const tx = new T.CanvasTexture(cv);
    put(new T.Mesh(new T.PlaneGeometry(9, 9), new T.MeshBasicMaterial({ map: tx, fog: false })), 0, 0, -4); put(new T.Mesh(new T.PlaneGeometry(1.2, 6), new T.MeshBasicMaterial({ color: 0xffffff, fog: false })), 0.62, 0, -1.5, 0.12);
    const gl = E.renderer.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, shot = () => new Promise(r => { const R0 = E.renderer.render; let b = null; E.renderer.render = function () { const x = R0.apply(this, arguments); if (!this.getRenderTarget()) { b = new Uint8Array(W * 240 * 4); gl.readPixels(0, (H >> 1) - 120, W, 240, gl.RGBA, gl.UNSIGNED_BYTE, b); } return x; }; frs(1).then(() => { E.renderer.render = R0; r(b); }); });
    const at = (b, y) => { for (let x = W >> 2; x < W - 8; x++) { const v = (k) => b[(y * W + x + k) * 4 + 1]; if (v(0) >= 200 && v(3) >= 200) return x - (v(0) - 200) / Math.max(1, v(0) - v(-1)); } return null; }, off = (a, b) => { let s = 0, n = 0; for (let y = 4; y < 236; y++) { const p = at(a, y), q = at(b, y); if (p != null && q != null) { s += Math.abs(p - q); n++; } } return n > 150 ? s / n : 99; };
    const rough = (b) => { let s = 0, n = 0; for (let y = 4; y < 236; y++) { const e = at(b, y); if (e == null) continue; for (let k = 6; k < 40; k++) { const i = (y * W + Math.round(e) - k) * 4; if (i > 8) { s += Math.abs(b[i + 1] - b[i - 3]); n++; } } } return n ? s / n : -1; };
    window.__clk.hold(); K.grade({ grain: 0, vignette: 0, split: 0, glow: 0 }, { secs: 0 }); const ask = async (o) => { K.focus(o, { secs: 0 }); await frs(2); return shot(); }, F = { dist: 1.5, range: 0.3, blur: 4.5 };
    try { const none = await ask(null), was = await ask(F), n1 = E.focus().edges, now = await ask({ ...F, edge: true }), f = E.focus(), n2 = f.edges, again = await ask(F), n3 = E.focus().edges; let same = 0; for (let i = 0; i < was.length; i++) if (was[i] !== again[i]) same++;
      return { never: n0 - (window.__shotEdges || 0) /* (the proof of the films shot again draws it, as every such film does: those are its own, by its own count; anybody else's are not) */, notAsked: n1 - n0, asked: n2 - n1, on: f.edge, after: n3 - n2, side: [off(none, was), off(none, now)], room: [rough(none), rough(was), rough(now)], same, err: gl.getError() }; }
    finally { K.focus(null, { secs: 0 }); window.__clk.go(); for (const m of own) { sc.remove(m); m.geometry.dispose(); m.material.dispose(); } tx.dispose(); } }).catch((e) => ({ bad: String((e && e.message) || e).slice(0, 400) }));
  /* (28 Dec 2026) AND THE SOFT ONE IN FRONT (edge 2, a film shot again). The same two things the other way about: the focus on a check four metres off (a faint one: its own squares are no steps), the white card before it and soft. Asked as before (edge true) its side keeps a hard step inside a glow of itself, which is what a reader called a cut-out line; asked with 2 there is no step in it anywhere (`step`, over three points; `line`, between two neighbours at the outline: a hair of the picture as it was, left standing there), its middle lies where the card's side
     is, the card's own inside is as white as it was, the check beyond its reach is the check to the byte; three small passes a frame, and none where 2 is not asked */
  const ft = await p.evaluate(async () => { const E = window.__enc, { T } = window.__fxKit, K = E.kit, cam = E.camera, sc = E.scene, frs = (n) => window.__clk.frames(n), n0 = E.focus().nears, own = [], put = (m, x, y, z, r) => { m.quaternion.copy(cam.getWorldQuaternion(new T.Quaternion())); m.position.set(x, y, z).applyQuaternion(m.quaternion).add(cam.getWorldPosition(new T.Vector3())); if (r) m.rotateZ(r); m.frustumCulled = false; sc.add(m); own.push(m); };
    const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const c = cv.getContext('2d'); for (let y = 0; y < 1024; y += 4) for (let x = 0; x < 1024; x += 4) { c.fillStyle = (x + y) & 4 ? '#0b0b0b' : '#080808'; c.fillRect(x, y, 4, 4); } const tx = new T.CanvasTexture(cv);
    put(new T.Mesh(new T.PlaneGeometry(9, 9), new T.MeshBasicMaterial({ map: tx, fog: false })), 0, 0, -4); put(new T.Mesh(new T.PlaneGeometry(1.2, 6), new T.MeshBasicMaterial({ color: 0xffffff, fog: false })), 0.62, 0, -1.5, 0.12);
    const gl = E.renderer.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, shot = () => new Promise(r => { const R0 = E.renderer.render; let b = null; E.renderer.render = function () { const x = R0.apply(this, arguments); if (!this.getRenderTarget()) { b = new Uint8Array(W * 240 * 4); gl.readPixels(0, (H >> 1) - 120, W, 240, gl.RGBA, gl.UNSIGNED_BYTE, b); } return x; }; frs(1).then(() => { E.renderer.render = R0; r(b); }); });
    window.__clk.hold(); K.grade({ grain: 0, vignette: 0, split: 0, glow: 0 }, { secs: 0 }); const ask = async (o) => { K.focus(o, { secs: 0 }); await frs(2); return shot(); }, F = { dist: 4, range: 0.3, blur: 5 }, far = 1 / 1.5 - 1 / 4 - 0.3 / 16, RAD = far * 32 * H / 800;
    try { const none = await ask(null), was = await ask({ ...F, edge: true }), n1 = E.focus().nears, now = await ask({ ...F, edge: 2 }), n2 = E.focus().nears, v = (b, x, y) => b[(y * W + x) * 4 + 1], side = (y) => { for (let x = W >> 2; x < W - 8; x++) if (v(none, x, y) >= 200 && v(none, x + 3, y) >= 200) return x; return null; };
      const q = { step: [0, 0, 0], line: [0, 0, 0], mid: 0, hi: 0, lo: 0, inside: 0, off: 0, n: 0 }; for (let y = 8; y < 232; y += 4) { const x0 = side(y); if (x0 == null || x0 < RAD * 2 + 12) continue; q.n++; [none, was, now].forEach((b, k) => { let m = 0; for (let x = Math.round(x0 - RAD - 4); x < Math.min(W - 4, x0 + RAD + 4); x++) m = Math.max(m, Math.abs((v(b, x + 2, y) + v(b, x + 3, y)) / 2 - (v(b, x, y) + v(b, x - 1, y)) / 2)); q.step[k] += m; let l = 0; for (let x = x0 - 4; x < x0 + 4; x++) l = Math.max(l, Math.abs(v(b, x + 1, y) - v(b, x, y))); q.line[k] += l; }); q.mid += (v(now, x0 - 1, y) + v(now, x0, y) + v(now, x0 - 1, y + 1) + v(now, x0, y + 1)) / 4;
        const xi = Math.min(W - 6, Math.round(x0 + RAD * 1.3 + 4)); q.inside = Math.max(q.inside, Math.abs(v(now, xi, y) - v(none, xi, y))); q.hi += v(none, xi, y); for (let k = 1; k <= 16; k++) q.lo += v(none, Math.round(x0 - RAD * 1.3 - 24 - k), y) / 16; for (let x = 4; x < x0 - RAD * 1.3 - 24; x++) if (v(now, x, y) !== v(none, x, y)) q.off++; }
      return { rad: +RAD.toFixed(1), n: q.n, step: q.step.map(s => +(s / q.n).toFixed(1)), line: q.line.map(s => +(s / q.n).toFixed(1)), mid: +(q.mid / q.n).toFixed(1), hi: +(q.hi / q.n).toFixed(1), lo: +(q.lo / q.n).toFixed(1), inside: q.inside, off: q.off, notAsked: n1 - n0, asked: n2 - n1, err: gl.getError() }; }
    finally { K.focus(null, { secs: 0 }); window.__clk.go(); for (const m of own) { sc.remove(m); m.geometry.dispose(); m.material.dispose(); } tx.dispose(); } }).catch((e) => ({ bad: String((e && e.message) || e).slice(0, 400) }));
  R.focusFront = !ft.bad && ft.n > 20 && ft.hi - ft.lo > 60 && ft.step[0] > 0.8 * (ft.hi - ft.lo) && ft.step[1] > 0.6 * ft.step[0] && ft.step[2] < 0.35 * ft.step[0] && ft.line[2] < 0.16 * ft.step[0] && ft.mid - ft.lo > 0.35 * (ft.hi - ft.lo) && ft.mid - ft.lo < 0.75 * (ft.hi - ft.lo) && ft.inside < 12 && ft.off === 0 && ft.notAsked === 0 && ft.asked >= 3 && ft.err === 0; console.log('focusFront', JSON.stringify(ft));
  /* (28 Dec 2026) WHAT HE FEELS IS NOT SEEN FROM OUTSIDE HIM. The cold, the glow at the edges and the pressing-in, all asked for in this film: there while the film has no shots of its own; gone in a picture taken of the room, on the very frame, and that picture untouched; there again in his own eyes, in the picture itself: its corners a quarter darker at the least, its middle less; their own numbers the same all through; and let go, all as it was */
  const ou = await p.evaluate(async () => { const E = window.__enc, K = E.kit, frs = (n) => window.__clk.frames(n), ids = ['chillBlur', 'chillTint', 'edgeGlow'], gl = E.renderer.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, R0 = E.renderer.render; let seen = null;
    /* (28 Dec 2026: in his own eyes of a film shot again the three are drawn into the picture itself, main.js sightPass: so the picture is asked. What stood in it just before that pass and just after: its four corners inside the film's bars, its middle) */
    const patch = (u, v) => { const b = new Uint8Array(24 * 24 * 4); gl.readPixels(Math.round(u * (W - 24)), Math.round(v * (H - 24)), 24, 24, gl.RGBA, gl.UNSIGNED_BYTE, b); let t = 0; for (let i = 0; i < b.length; i += 4) t += 0.2126 * b[i] + 0.7152 * b[i + 1] + 0.0722 * b[i + 2]; return t / 576; }, look = () => [[0.01, 0.17], [0.99, 0.17], [0.01, 0.83], [0.99, 0.83]].reduce((t, [u, v]) => t + patch(u, v), 0), mid = () => patch(0.5, 0.5);
    E.renderer.render = function (sc) { const q = sc && sc.children && sc.children[0], mine = !this.getRenderTarget() && q && q.material && q.material.uniforms && q.material.uniforms.kP, was = mine ? [look(), mid()] : null, x = R0.apply(this, arguments); if (mine) seen = { was, now: [look(), mid()] }; return x; };
    const read = () => ({ pass: seen, shown: ids.map(id => { const e = document.getElementById(id); return !e.classList.contains('hide') && e.style.visibility !== 'hidden'; }), press: E.press().live, k: [E.press().k, E.stakes().edge.k] });
    window.__clk.hold(); K.chill(0.8, { secs: 0, cine: true }); K.press(0.8, { secs: 0, cine: true }); K.edge({ color: '255,40,30', k: 1, secs: 0.01, cine: true }); window.__clk.step(40); await frs(6); window.__clk.hold(); await frs(2);
    const C = E.chapter, had = C.filmLife, out = {}; try { out.none = read(); for (const [n, shots] of [['room', [{ t: 0, wide: [1.2, 1.5, 1.2], at: [0, 1, 0] }]], ['eyes', [{ t: 0, eyes: true }]], ['again', [{ t: 0, wide: [1.2, 1.5, 1.2], at: [0, 1, 0] }]]]) { C.filmLife = { '*': { shots } }; E.lifeAgain(); seen = null; await frs(1); out[n] = read(); } } finally { E.renderer.render = R0; if (had === undefined) delete C.filmLife; else C.filmLife = had; E.lifeAgain(); }
    seen = null; await frs(2); out.after = read(); K.chill(0, { secs: 0, cine: false }); K.press(0, { secs: 0, cine: false }); K.edge(null); window.__clk.step(40); await frs(30); await window.__clk.go(); out.gone = read(); return out; }).catch((e) => ({ bad: String((e && e.message) || e).slice(0, 400) }));
  { const all = (o, v) => !!o && o.shown.every(x => x === v) && o.press === v; R.feltInside = !ou.bad && all(ou.none, true) && all(ou.room, false) && ou.eyes.shown.every(x => !x) && ou.eyes.press === true && !ou.none.pass && !ou.room.pass && !ou.again.pass && !!ou.eyes.pass && ou.eyes.pass.was[0] > 6 && ou.eyes.pass.now[0] < 0.75 * ou.eyes.pass.was[0] && ou.eyes.pass.now[1] / ou.eyes.pass.was[1] > ou.eyes.pass.now[0] / ou.eyes.pass.was[0] + 0.1 && all(ou.again, false) && ou.room.k.every((k, i) => Math.abs(k - ou.none.k[i]) < 0.02) && ou.after.press === true && ou.gone.shown.every(x => !x); if (!R.feltInside) console.log('feltInside', JSON.stringify(ou)); }
  R.focusEdge = !ed.bad && ed.never === 0 && ed.notAsked === 0 && ed.asked >= 3 && ed.on === true && ed.after === 0 && ed.side[1] < 0.12 && ed.side[1] < 0.6 * ed.side[0] && ed.room[1] < 0.5 * ed.room[0] && ed.room[2] < 1.15 * ed.room[1] + 0.5 && ed.same === 0 && ed.err === 0;
  if (!R.focusEdge) console.log('focusEdge', JSON.stringify(ed));
  await p.evaluate(() => window.__enc.kit.focus({ dist: 0.3, range: 0.05, blur: 5 }, { secs: 0 })); await fr(2);
  /* (25 Dec 2026) A FACE KEEPS ITS OWN COLOUR UNDER A LOOK (the grade's `skin`): a card of a tan skin's colour under the older films' look. Not named, the look turns it (or this proves nothing); named, its hue and its strength are what the game drew, and its light goes with the look, half the way; a blue card is the same to the byte named or not */
  const sk = await p.evaluate(async () => { const E = window.__enc, { T } = window.__fxKit, K = E.kit, cam = E.camera, frs = (n) => window.__clk.frames(n), m = new T.Mesh(new T.PlaneGeometry(6, 6), new T.MeshBasicMaterial({ color: 0xffffff, fog: false, toneMapped: false })); m.quaternion.copy(cam.getWorldQuaternion(new T.Quaternion())); m.position.set(0, 0, -1.5).applyQuaternion(m.quaternion).add(cam.getWorldPosition(new T.Vector3())); m.frustumCulled = false; E.scene.add(m);
    const gl = E.renderer.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, shot = () => new Promise(r => { const R0 = E.renderer.render; let b = null; E.renderer.render = function () { const x = R0.apply(this, arguments); if (!this.getRenderTarget()) { b = new Uint8Array(64); gl.readPixels((W >> 1) - 2, (H >> 1) - 2, 4, 4, gl.RGBA, gl.UNSIGNED_BYTE, b); } return x; }; frs(1).then(() => { E.renderer.render = R0; r(Array.from(b)); }); });
    const plain = { black: 0, contrast: 0, sat: 1, glow: 0, grain: 0, vignette: 0, split: 0, foot: 0, skin: 0, shadow: [1, 1, 1], high: [1, 1, 1] }, look = { ...plain, black: 0.02, contrast: 0.32, shadow: [0.93, 0.97, 1.07], high: [1.06, 1, 0.92] }, on = async (c, g) => { m.material.color.setHex(c); K.grade(g, { secs: 0 }); await frs(2); return shot(); };
    const read = ([r, g, b]) => { const hi = Math.max(r, g, b), lo = Math.min(r, g, b); return [60 * (g - lo) / Math.max(1, hi - lo), (hi - lo) / hi, 0.2126 * r + 0.7152 * g + 0.0722 * b]; };
    window.__clk.hold(); K.focus(null, { secs: 0 }); try { const a = read(await on(0xc89673, plain)), b = read(await on(0xc89673, look)), c = read(await on(0xc89673, { ...look, skin: 1 })), u = await on(0x2850b0, look), v = await on(0x2850b0, { ...look, skin: 1 }); return { a, b, c, blue: u.every((x, i) => x === v[i]) }; }
    finally { window.__clk.go(); E.scene.remove(m); m.geometry.dispose(); m.material.dispose(); } }).catch((e) => ({ bad: String((e && e.message) || e).slice(0, 400) }));
  R.gradeSkin = !sk.bad && Math.hypot(sk.b[0] - sk.a[0], 60 * (sk.b[1] - sk.a[1])) > 0.6 && Math.abs(sk.c[0] - sk.a[0]) < 0.5 && Math.abs(sk.c[1] - sk.a[1]) < 0.012 && Math.abs(sk.c[2] - (sk.a[2] + sk.b[2]) / 2) < 3 && sk.blue === true;
  if (!R.gradeSkin) console.log('gradeSkin', JSON.stringify(sk));
  await p.evaluate(() => { window.__enc.kit.grade({ black: 0, contrast: 0, sat: 1, glow: 0, grain: 0, vignette: 0, split: 0, foot: 0, skin: 0, shadow: [1, 1, 1], high: [1, 1, 1] }, { secs: 0 }); window.__enc.kit.focus({ dist: 0.3, range: 0.05, blur: 5 }, { secs: 0 }); }); await fr(2);
  /* (seam 108, R109) THE DEPTH PASS'S LIGHTER BODIES: a stage with a depthLod(on) is told on before every depth pass draws and off after it; with it taken away the pass
     draws on and tells nobody */
  const dl = await p.evaluate(async () => { const E = window.__enc, S = E.stage, own = !S.dlodCount, frs = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
    /* (24 Dec 2026, read at last on build 175's run alone: by here the world is chapter 1's, swapped in on purpose a while above, and it has no counter of the fixture's. The seam is ANY stage's: one that has none is given its own for this step, and gives it back) */
    const c0 = S.dlodCount || { on: 0, off: 0 }, was = { on: c0.on, off: c0.off }, n0 = E.depthLod(), c = { get on() { return c0.on - was.on; }, get off() { return c0.off - was.off; } }; if (own) S.depthLod = (on) => { if (on) c0.on++; else c0.off++; }; await frs(4);      // (2 Jan 2027: counted from here, whosever world it is: the passes drawn in another world before were counted against this one's)
    const a = { n: E.depthLod() - n0, on: c.on, off: c.off, drawn: E.focus().drawn };
    const keep = S.depthLod; delete S.depthLod;
    await frs(3); const b = { n: E.depthLod() - n0, on: c.on, off: c.off, drawn: E.focus().drawn }; if (!own) S.depthLod = keep; return { a, b, own }; })
    /* (22 Dec 2026, build 157's run alone: this step came back unread, a bare null, and the two checks failed with nothing to say why; the same block run by itself on the same
       build read 14 passes, 14 told on, 14 off, and 3 more passes with nobody told. What the step threw is kept and printed from now on) */
    .catch((e) => ({ err: String((e && e.message) || e).slice(0, 400) }));
  R.depthLodOn = !!dl && !dl.err && dl.a.n >= 2 && dl.a.on === dl.a.n && dl.a.off === dl.a.on;
  R.depthLodAbsent = !!dl && !dl.err && dl.b.drawn > dl.a.drawn && dl.b.n === dl.a.n && dl.b.on === dl.a.on && dl.b.off === dl.a.off;
  if (!(R.depthLodOn && R.depthLodAbsent)) console.log('depthLod', JSON.stringify(dl));
  /* v35.0 WHAT STANDS SO FAR OFF THAT ITS SOFTNESS IS THE FAR END'S OWN is left out of the depth's second drawing (edge 2 alone): a card at two metres, one at ninety, and a lot of two cards, both far; then one of the two is brought near and the lot is drawn; without edge 2, and with ?opt=depthFar:0, everything; the picture draws all three every time, and each is shown again after */
  const fa = await p.evaluate(async () => { const E = window.__enc, { T } = window.__fxKit, frs = (n) => window.__clk.frames(n), cam = E.camera, qn = cam.getWorldQuaternion(new T.Quaternion()), P0 = cam.getWorldPosition(new T.Vector3()), mt = new T.MeshBasicMaterial({ color: 0x808080, side: T.DoubleSide }), at = (x, y, z) => new T.Vector3(x, y, z).applyQuaternion(qn).add(P0), card = (s, p) => { const m = new T.Mesh(new T.PlaneGeometry(s, s), mt); m.quaternion.copy(qn); m.position.copy(p); E.scene.add(m); return m; };
    const near = card(0.2, at(-0.3, 0, -2)), far = card(9, at(0, 0, -90)), lot = new T.InstancedMesh(new T.PlaneGeometry(6, 6), mt, 2), M = (p) => new T.Matrix4().compose(p, qn, new T.Vector3(1, 1, 1)); lot.setMatrixAt(0, M(at(8, 0, -80))); lot.setMatrixAt(1, M(at(-8, 0, -70))); lot.frustumCulled = true; E.scene.add(lot); const all = [near, far, lot], real = E.renderer.renderBufferDirect;
    const count = async () => { const seen = { pic: new Set(), depth: new Set() }; E.renderer.renderBufferDirect = function (c, sc, geo, mat, o, gr) { const i = all.indexOf(o); if (i >= 0) (mat.isMeshDepthMaterial ? seen.depth : seen.pic).add(i); return real.call(this, c, sc, geo, mat, o, gr); }; try { await frs(2); } finally { E.renderer.renderBufferDirect = real; } return [[...seen.pic].sort().join(''), [...seen.depth].sort().join(''), all.every(o => o.visible)]; }, out = {}, foc = (edge) => E.kit.focus({ dist: 1.2, range: 0.2, blur: 4, edge }, { secs: 0 });
    window.__clk.hold(); try { foc(2); await frs(2); out.far = await count(); lot.setMatrixAt(1, M(at(-0.5, 0.2, -3))); lot.instanceMatrix.needsUpdate = true; lot.computeBoundingSphere(); await frs(1); out.brought = await count(); lot.setMatrixAt(1, M(at(-8, 0, -70))); lot.instanceMatrix.needsUpdate = true; lot.computeBoundingSphere(); E.opt.depthFar = false; await frs(1); out.off = await count(); E.opt.depthFar = true; foc(true); await frs(2); out.plain = await count(); }
    finally { E.opt.depthFar = true; await window.__clk.go(); for (const o of all) { E.scene.remove(o); o.geometry.dispose(); } lot.dispose(); mt.dispose(); foc(false); } return out; }).catch((e) => ({ err: String((e && e.message) || e).slice(0, 400) }));
  { const is = (a, b) => JSON.stringify(a) === JSON.stringify(b); R.depthFar = !fa.err && is(fa.far, ['012', '0', true]) && is(fa.brought, ['012', '02', true]) && is(fa.off, ['012', '012', true]) && is(fa.plain, ['012', '012', true]); if (!R.depthFar) console.log('depthFar', JSON.stringify(fa)); }
  /* v35.0 A MESH'S LIGHTER LISTS (tools/listsin.mjs): a file written here, one card of eight triangles with a list of two behind them and another of one, for the depth: read through the engine's own door it draws its eight and nothing else. Hung before the lens while the focus is on: the picture draws eight, the depth's drawing one (it strays half a millimetre, a card two metres off), and after it the
     card is set as it was; its lists straying a hand's breadth, the depth draws all eight; `?opt=depthLists:0`, eight; and a chapter's own lighter choice for the picture is given back after every drawing */
  const ll = await p.evaluate(async () => { const E = window.__enc, { T } = window.__fxKit, frs = (n) => window.__clk.frames(n), P = [], I = []; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) P.push(i - 1, j - 1, 0); for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { const a = j * 3 + i; I.push(a, a + 1, a + 4, a, a + 4, a + 3); } I.push(0, 2, 8, 0, 8, 6, 0, 2, 8);
    const pos = new Float32Array(P), ix = new Uint16Array(I), pad = (n) => (4 - n % 4) % 4, bin = new Uint8Array(pos.byteLength + ix.byteLength + pad(ix.byteLength)); bin.set(new Uint8Array(pos.buffer)); bin.set(new Uint8Array(ix.buffer), pos.byteLength);
    const js = new TextEncoder().encode(JSON.stringify({ asset: { version: '2.0' }, buffers: [{ byteLength: bin.length }], bufferViews: [{ buffer: 0, byteOffset: 0, byteLength: pos.byteLength }, { buffer: 0, byteOffset: pos.byteLength, byteLength: ix.byteLength }], accessors: [{ bufferView: 0, componentType: 5126, type: 'VEC3', count: 9, min: [-1, -1, 0], max: [1, 1, 0] }, { bufferView: 1, componentType: 5123, type: 'SCALAR', count: I.length }], meshes: [{ primitives: [{ attributes: { POSITION: 0 }, indices: 1, extras: { own: 24, lists: [[0, 24, 0], [24, 6, 0.0004], [30, 3, 0.0005, 1]] } }] }], nodes: [{ mesh: 0 }], scenes: [{ nodes: [0] }], scene: 0 })), jl = js.length + pad(js.length), f = new Uint8Array(28 + jl + bin.length).fill(32), d = new DataView(f.buffer);
    d.setUint32(0, 0x46546C67, true); d.setUint32(4, 2, true); d.setUint32(8, f.length, true); d.setUint32(12, jl, true); d.setUint32(16, 0x4E4F534A, true); f.set(js, 20); d.setUint32(20 + jl, bin.length, true); d.setUint32(24 + jl, 0x004E4942, true); f.set(bin, 28 + jl);
    const g = await new Promise((r, no) => E.newLoader().parse(f.buffer, '', r, no)); let m = null; g.scene.traverse(o => { if (o.isMesh) m = o; }); const q = m.geometry, out = { read: [q.drawRange.start, q.drawRange.count, q.index.count] }; m.material = new T.MeshBasicMaterial({ color: 0x808080, side: T.DoubleSide }); const cam = E.camera; m.quaternion.copy(cam.getWorldQuaternion(new T.Quaternion())); m.position.set(0, 0, -2).applyQuaternion(m.quaternion).add(cam.getWorldPosition(new T.Vector3())); E.scene.add(m);
    const real = E.renderer.renderBufferDirect, count = async () => { const seen = { pic: [], depth: [] }; E.renderer.renderBufferDirect = function (c, sc, geo, mat, o, gr) { if (geo === q) (mat.isMeshDepthMaterial ? seen.depth : seen.pic).push(geo.drawRange.start, geo.drawRange.count); return real.call(this, c, sc, geo, mat, o, gr); }; try { await frs(2); } finally { E.renderer.renderBufferDirect = real; } return { pic: seen.pic.slice(-2), depth: seen.depth.slice(-2), after: [q.drawRange.start, q.drawRange.count] }; };
    window.__clk.hold(); try { E.kit.focus({ dist: 0.3, range: 0.05, blur: 5 }, { secs: 0 }); await frs(2); out.light = await count(); out.said = E.focus().light; const L = q.userData.lists; q.userData.lists = [L[0], [24, 6, 0.1], [30, 3, 0.1, 1]]; out.far = await count(); q.userData.lists = L; E.opt.depthLists = false; out.off = await count(); E.opt.depthLists = true; q.setDrawRange(24, 6); out.own = await count(); }
    finally { E.opt.depthLists = true; await window.__clk.go(); E.scene.remove(m); q.dispose(); m.material.dispose(); } return out; }).catch((e) => ({ err: String((e && e.message) || e).slice(0, 400) }));
  { const is = (a, b) => JSON.stringify(a) === JSON.stringify(b), W = [0, 24]; R.listsRead = !ll.err && is(ll.read, [0, 24, 33]); R.depthLists = !ll.err && is(ll.light, { pic: W, depth: [30, 3], after: W }) && is(ll.far, { pic: W, depth: W, after: W }) && is(ll.off, { pic: W, depth: W, after: W }) && is(ll.own, { pic: [24, 6], depth: [30, 3], after: [24, 6] }); if (!(R.listsRead && R.depthLists)) console.log('depthLists', JSON.stringify(ll)); }
  /* (25 Dec 2026) A FACE THAT MOVES BY ITS OWN LIST (seam 110) STANDS IN THE FOCUS'S DEPTH WHERE THE PICTURE HAS IT: a small card before the lens, six metres under its sight at rest, that a shape of its own list lifts into the middle of the picture; the depth's own drawing is read there. Lifted, it stands
     at its metre and a half; let down, what is behind it does; its own paint is given back each time, and no such face is counted once it is gone. (Without the mend it reads what is behind, lifted or not: every talking mouth stood shut in the depth, and the city showed sharp between the lips) */
  const fd = await p.evaluate(async () => { const E = window.__enc, { F, T } = window.__fxKit, r = E.renderer, R0 = r.render, cam = E.camera, sc = E.scene, frs = (n) => window.__clk.frames(n); let got = null;
    const g = new T.PlaneGeometry(0.5, 0.5, 2, 2); g.morphAttributes = { position: [new T.BufferAttribute(Float32Array.from({ length: 27 }, (_, i) => i % 3 === 1 ? 6 : 0), 3)] }; g.morphTargetsRelative = true;
    const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: 0xffffff })); m.updateMorphTargets(); m.morphTargetDictionary = { lift: 0 }; const X = F.fxLay(T, m, { still: 1e-5, blink: ['none', 'none2'] }), own = m.material;
    own.onBeforeCompile = (sh) => F.fxHook(sh, X, { lids: false }); own.customProgramCacheKey = () => 'focus-face'; m.morphTargetInfluences = undefined; m.frustumCulled = false;
    m.quaternion.copy(cam.getWorldQuaternion(new T.Quaternion())); m.position.set(0, -6, -1.5).applyQuaternion(m.quaternion).add(cam.getWorldPosition(new T.Vector3())); sc.add(m);
    r.render = function (s) { const t = this.getRenderTarget(), ov = s.overrideMaterial, x = R0.apply(this, arguments); if (t && ov && ov.isMeshDepthMaterial) { got = new Uint8Array(4); this.readRenderTargetPixels(t, t.width >> 1, t.height >> 1, 1, 1, got); } return x; };
    const z = () => got ? cam.near * cam.far / (cam.far - (got[0] + got[1] / 256 + got[2] / 65536) / 256 * (cam.far - cam.near)) : null;
    try { F.fxSet(X, [1]); await frs(3); const on = z(), faces = E.focus().faces, back = m.material === own; F.fxSet(X, [0]); await frs(3); const off = z(); sc.remove(m); await frs(3); return { on, off, faces, back, left: E.focus().faces }; }
    finally { r.render = R0; sc.remove(m); g.dispose(); own.dispose(); X.dispose(); } }).catch((e) => ({ err: String((e && e.message) || e).slice(0, 400) }));
  R.focusFace = !fd.err && Math.abs(fd.on - 1.5) < 0.03 && (fd.off > 2 || fd.off < 0) && fd.faces === 1 && fd.back === true && fd.left === 0;
  if (!R.focusFace) console.log('focusFace', JSON.stringify(fd));
  /* (R109) THE LOOK'S PASS WITHOUT THE WRITE-OUT AND THE LOAD (main.js gradePass, `gradeLean`): the same picture with the switch on, off and on again, counted byte by byte;
     the two pictures taken with it on are what one moment's pictures differ by on their own (nothing, where the film stands still), and the one taken with it off may differ
     from the first by no more */
  /* (the same block run by itself, 22 Dec 2026: the film was not standing still there, 53,909 bytes of 192,000 differed between two pictures with nothing changed, and the
     switch's own difference, 53,955, lost to it by 46 bytes: a strict comparison of two noisy counts is a coin toss. The noise is now taken twice, before and after, and the
     switch may differ by the larger of them and a twentieth more; where the picture stands still that is still nothing at all) */
  const dif = (a, b) => { let n = 0; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) n++; return n; };
  /* (24 Dec 2026: and the page's clock is held for the five, so what is left between two pictures of one switch is what a frame draws at random) */
  const hfr = (n) => p.evaluate((n) => window.__clk.frames(n), n); await p.evaluate(() => window.__clk.hold()); await hfr(3);
  const L1 = await grab(); await hfr(3); const L1b = await grab(); await p.evaluate(() => { window.__enc.opt.gradeLean = false; }); await hfr(3);
  const L0 = await grab(); await p.evaluate(() => { window.__enc.opt.gradeLean = true; }); await hfr(3);
  const L2 = await grab(); await hfr(3); const L2b = await grab(); await p.evaluate(() => window.__clk.go());
  const lean = { off: dif(L1b, L0), noise: Math.max(dif(L1, L1b), dif(L2, L2b)), back: dif(L0, L2), dead: await p.evaluate(() => window.__enc.grade().dead) };
  R.gradeLeanSame = L1.length === L0.length && lean.off <= lean.noise * 1.05 + 64 && lean.back <= lean.noise * 1.05 + 64;
  console.log('gradeLean', JSON.stringify(lean));
  await p.evaluate(() => { const E = window.__enc; if (E.cine && E.cine.skip) E.cine.skip(); });
  await p.waitForFunction(() => window.__enc.getState() !== 'cine', null, { timeout: 120000, polling: 50 }).catch(() => {});
  await fr(3);
  const f3 = await p.evaluate(() => window.__enc.focus());
  R.focusGoneWithFilm = f3.on === false && f3.live === false;      // (its small picture may stand: since build 190 it is kept between two shots and let go with the look itself: focusFreed below)
  console.log('focusSeam', JSON.stringify({ hf: [hf(S0), hf(S1)].map(v => +v.toFixed(2)), f2, f3 }));
  await p.evaluate(() => { const E = window.__enc, C = window.__CHAPTERS__.chtest; if (window.__gradeHad === undefined) delete C.render; else C.render = window.__gradeHad; E.kitReset(); });
  await fr(3);
  const g2 = await gs(); R.focusFreed = await p.evaluate(() => window.__enc.focus().rt === false); await fr(4); const g3 = await gs();
  R.gone = g2.decl === false && g2.tex === false && g3.drawn === g2.drawn && g3.copied === g2.copied;
  if (!R.gone) console.log('gradeSeam gone parts', JSON.stringify({ g2, g3 }));
  const D = await grab();
  R.pictureBack = hf(D) < hf(A) + 4;
  await p.evaluate(() => { const el = document.getElementById('__gradeBare'); if (el) el.remove(); });
  console.log('gradeSeam', JSON.stringify({ R, hf: [hf(A), hf(B), hf(C0), hf(D)].map(v => +v.toFixed(2)), spread: [spread(A), spread(C0)].map(v => +v.toFixed(2)) }));
  return Object.values(R).every(v => v === true);
})().catch(e => { console.log('gradeSeam threw', e.message); return false; });
/* v35.0 · A FILM'S OWN LOOK, AND ITS FOCUS (the hundred-and-eleventh seam's other half, riding the ninety-fourth and ninety-fifth) — a chapter with no look of its own whose film `phone` asks for one: play is not graded before it, the film is, with the soft focus on what it named; a second after the film nothing of either is left;
   and a film that is not named is drawn as it always was */
K.lifeLook = await p.evaluate(async () => {
  const E = window.__enc, C = window.__CHAPTERS__.chtest, had = C.render, R = {}, frames = (n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), until = async (f, ms = 60000) => { const t = performance.now(); while (!f() && performance.now() - t < ms) await frames(1); return !!f(); };
  if (had) { C.render = Object.assign({}, had); delete C.render.grade; } E.kitReset(); if (E.cine.active()) E.cine.skip(); await until(() => E.getState() === 'play'); await frames(3);
  C.filmLife = { phone: { look: { name: 'lamps', k: 0.5 }, focus: [[0, { on: 0.3, k: 1, blur: 4 }]] } };
  try { await frames(3); R.playPlain = E.grade().decl === false; R.on = E.kit.film('phone') === true; await until(() => E.getState() === 'cine'); E.cine.seek(1.2); await until(() => { const g = E.grade(); return g.decl && !g.easing; }); await frames(3); const g = E.grade(), f = E.focus();
    R.look = g.decl === true && g.live === true && Math.abs(g.cur.contrast - 0.3265 / 2) < 1e-6 && Math.abs(g.cur.sat - 1) < 1e-9 && g.cur.skin === 1; R.focus = f.live === true && Math.abs(f.dist - 0.3) < 1e-3 && f.edge === true && f.edges > 0; E.cine.skip(); await until(() => E.getState() === 'play'); R.gone = await until(() => E.grade().decl === false, 8000); await frames(2); R.focusGone = E.focus().live === false;
    const n = E.grade().drawn; R.other = E.kit.film('titles') === true; await until(() => E.getState() === 'cine'); E.cine.seek(0.5); await frames(4); R.otherPlain = E.grade().decl === false && E.grade().drawn === n; E.cine.skip(); await until(() => E.getState() === 'play');
  } finally { delete C.filmLife; C.render = had; E.kitReset(); }
  const ok = Object.values(R).every(v => v === true); if (!ok) console.warn('life look parts ' + JSON.stringify(R)); window.__lifeLook = R; return ok; }).catch(e => { console.log('lifeLook threw', e.message); return false; });
if (K.lifeLook !== true) console.log('life look parts:', JSON.stringify(await p.evaluate(() => window.__lifeLook || null).catch(() => null)));
/* v33.0 (the ninety-eighth seam, R33 of episode 5 chapter 5, the AAA pass's D3): THE DECISION AS A SCENE. The fixture given
   `decideScene` for a moment: its decision opens drawn over the picture (the class; the sheet solid dark behind its words
   since R35, a soft shadow above it, no line across its top), stepped back from, and the declaration taken away: the next
   decision as it was */
K.decideSceneOn = await p.evaluate(async () => {
  const E = window.__enc, C = window.__CHAPTERS__.chtest, R = {};
  const fr = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  if (E.getState() !== 'play') return false;
  C.decideScene = true; E.decide(); await fr(3);
  const d = document.getElementById('decide'), pn = d.querySelector('.panel'), cs = getComputedStyle(pn);
  R.open = E.getState() === 'decide'; R.cls = d.classList.contains('scene');
  /* (R34 and R35 of episode 5 chapter 5, build 133: "Solid dark behind words", his tap: the sheet behind the question and the
     answers solid dark, nothing of the picture through the words; a soft shadow above its edge, no line across its top. Build
     131 drew a fall of dark from the foot, a gradient, which this read until build 133 made it solid) */
  { const m = /rgba?\(([^)]+)\)/.exec(cs.backgroundColor), v = m ? m[1].split(',').map(Number) : [], a = v.length > 3 ? v[3] : (v.length ? 1 : 0);
    R.solid = a >= 0.9 && Math.max(v[0] || 0, v[1] || 0, v[2] || 0) < 40 && cs.borderTopWidth === '0px' && /-44px/.test(cs.boxShadow); }
  E.dismissDecision(); await fr(3); R.back = E.getState() === 'play';
  delete C.decideScene; E.decide(); await fr(2); R.plainAgain = !document.getElementById('decide').classList.contains('scene');
  E.dismissDecision(); await fr(2); R.backAgain = E.getState() === 'play';
  if (!Object.values(R).every(v => v === true)) console.log('decideScene parts', JSON.stringify(R));
  return Object.values(R).every(v => v === true);
}).catch(() => false);
/* v31.0 (seam 85): kitReset ends a shove still pushing, its delta on his look taken off (here, among the resets in play:
   in the shove's own block it cleared what later checks read) */
{
  const r = await p.evaluate(async () => { const E = window.__enc; if (E.getState() !== 'play') return { state: E.getState() };
    E.pitch.rotation.x = 0; E.kit.shove({ x: 0, z: -1 }, { m: 1, secs: 2 });
    /* (12 Dec 2026, build 34: polled, never a fixed wait (v8.7): a fixed 150 ms held no drawn frame on a box drawing one a
       second, so the shove had laid nothing yet and the check failed with the engine right) */
    const t0 = performance.now(); while (!(E.shove().laid > 0) && performance.now() - t0 < 30000) await new Promise(r => requestAnimationFrame(r));
    const mid = E.shove().laid; E.kitReset(); return { mid, q: E.shove(), pitch: E.pitch.rotation.x }; });
  K.shoveResetClears = !!r.q && r.mid > 0 && r.q.on === false && r.q.laid === 0 && r.q.n === 0 && Math.abs(r.pitch) < 1e-9;
  if (!K.shoveResetClears) console.log('shoveResetClears parts:', JSON.stringify(r));
}

/* v32.0 (seam 89; 24 Dec 2026, the second of the two proofs S89.2 still owed): kitReset LEAVES THE RAILS (a restart, a
   Continue, a change of chapter in the middle of them): no mode, no class, no hold, no canvas of rings, the roll and the
   lens given back, and the chapter's own step never called again (here, among the resets in play) */
K.railsResetClears = await p.evaluate(async () => {
  const E = window.__enc, kit = E.kit, R = {};
  const frames = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  const near = (a, b) => Math.abs(a - b) < 1e-6;
  R.inPlay = E.getState() === 'play';
  const b = E.rails(); let n = 0;
  R.opened = kit.rails({ pose: () => ({ x: b.pos[0] + 1, y: b.pos[1], z: b.pos[2], yaw: 0.4, pitch: 0, roll: 0.2, fov: 40 }), onFrame() { n++; }, hold: { label: 'HOLD' } }) === true;
  kit.railsMarks([{ sx: 0.5, sy: 0.5, r: 30 }]);
  await frames(5);
  const q = E.rails();
  R.wasOn = q.on && q.live && near(q.roll, 0.2) && near(q.fov, 40) && !!document.getElementById('railsHold') && !!document.getElementById('railsFx') && document.body.classList.contains('railsOn') && n >= 2;
  E.kitReset(); const n1 = n; await frames(4);
  const r = E.rails();
  R.left = !r.on && !r.live && !document.body.classList.contains('railsOn') && !document.body.classList.contains('railsHeld');
  R.nothingDrawn = !document.getElementById('railsHold') && !document.getElementById('railsFx');
  R.lensBack = near(r.roll, b.roll) && near(r.fov, b.fov);
  R.stepSilent = n === n1;
  if (!Object.values(R).every(v => v === true)) console.log('railsResetClears parts:', JSON.stringify(R), JSON.stringify({ b, q, r, n, n1 }));
  return Object.values(R).every(v => v === true);
}).catch(() => false);

/* v28.0 (seams 60, 61, 65): kitReset takes an open tag mode down (no boom, no class, the rig left to whoever resets: a
   restart, a Continue, a change of chapter), with every button of the chapter's own and a retry card; and a chapter that
   declares no `tag` has none: kit.tag refused, nothing drawn (what setChapter's kitReset does on a real change of chapter;
   the fixture's declaration is taken away for a moment and put back, as the vision's proof does). Two bare points stand
   for the bodies here: the stage is chapter 1's since the swap above */
K.tagResetClears = await p.evaluate(async () => {
  const E = window.__enc, kit = E.kit;
  const frames = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  const O = E.yaw.constructor, a = new O(), b = new O();
  a.position.set(E.yaw.position.x, 0, E.yaw.position.z); b.position.set(E.yaw.position.x + 1.5, 0, E.yaw.position.z + 0.4);
  E.scene.add(a); E.scene.add(b);
  const opened = kit.tag({ bodies: [{ id: 'a', obj: a }, { id: 'b', obj: b }] }) === true;
  kit.button('x', { label: 'X' });
  await frames(3);
  const wasOn = E.tag().wrote && E.camera.position.length() > 1 && document.body.classList.contains('tagOn') && !!document.querySelector('.cBtn');
  E.kitReset();
  await frames(3);
  const T = E.tag();
  const cleared = !T.on && !T.wrote && E.camera.position.x === 0 && E.camera.position.y === 0 && E.camera.position.z === 0
    && !document.body.classList.contains('tagOn') && !document.querySelector('.cBtn') && T.decl === true && !E.retryState().open;
  E.scene.remove(a); E.scene.remove(b);
  return opened && wasOn && cleared;
}).catch(() => false);
K.tagGoneWithChapter = await p.evaluate(() => {
  const E = window.__enc, C = window.__CHAPTERS__.chtest, had = C.tag;
  delete C.tag; E.kitReset();
  const a = new (E.yaw.constructor)();
  const gone = E.tag().decl === false && E.kit.tag({ bodies: [{ id: 'a', obj: a }] }) === false && !E.kit.tag().on && !E.tag().wrote;
  C.tag = had; E.kitReset();
  return gone && E.tag().decl === true;
}).catch(() => false);

/* ---- v35.0: THE SOUND TAKEN BY SOMETHING ELSE WITH THE PAGE IN SIGHT: stopped from outside, it is running again within three seconds, nobody having touched anything */
K.soundComesBack = await p.evaluate(async () => { const c = window.__enc.actx && window.__enc.actx(); if (!c) return 'never ran'; const wait = (ms) => new Promise(r => setTimeout(r, ms)); if (c.state !== 'running') { await c.resume().catch(() => {}); await wait(300); } if (c.state !== 'running') return 'never ran'; await wait(100); if (window.__enc.audio().muted) window.__enc.setMuted(false); await wait(100); let was = false; const saw = () => { if (c.state !== 'running') was = true; }; c.addEventListener('statechange', saw); await c.suspend(); saw(); for (let i = 0; i < 35 && !(was && c.state === 'running'); i++) await wait(100); c.removeEventListener('statechange', saw); return was && c.state === 'running' ? true : 'stopped ' + was + ', then ' + c.state + (window.__enc.audio().muted ? ', his sound off' : '') + (document.hidden ? ', the page hidden' : ''); }).catch(e => String(e.message));
if (K.soundComesBack === 'never ran') { console.log('soundComesBack: no sound card here'); K.soundComesBack = true; } else if (K.soundComesBack !== true) { console.log('soundComesBack:', K.soundComesBack); K.soundComesBack = false; }
/* and WITH THE SOUND TURNED OFF nothing asks for it: it stays stopped until he turns it on again */
K.soundLeftOff = await p.evaluate(async () => { const E = window.__enc, c = E.actx && E.actx(); if (!c || c.state !== 'running') return 'never ran'; const wait = (ms) => new Promise(r => setTimeout(r, ms)), was = E.audio().muted; E.setMuted(true); await wait(200); let asked = 0; const r0 = c.resume; c.resume = function () { asked++; return r0.apply(this, arguments); }; await c.suspend(); await wait(2600); const quiet = asked === 0 && c.state === 'suspended'; E.setMuted(false); for (let i = 0; i < 30 && c.state !== 'running'; i++) await wait(100); const back = c.state === 'running'; delete c.resume; if (was) E.setMuted(true); return quiet && back; }).catch(e => String(e.message));
if (K.soundLeftOff === 'never ran') { console.log('soundLeftOff: no sound card here'); K.soundLeftOff = true; }
/* and ON THE TITLE, before anything of his has started it, nothing asks and there is none */
K.soundNotAsked = false;      // (until it is seen; 28 Dec 2026: it stood among the phone page's own names below, which set it false again whatever was seen here)
{ const c = await b.newContext({ viewport: { width: 900, height: 600 } }), q = await c.newPage(); try { await q.addInitScript(() => { window.__asked = 0; const P = (window.AudioContext || window.webkitAudioContext).prototype, r0 = P.resume; P.resume = function () { window.__asked++; return r0.apply(this, arguments); }; });
  await q.goto(PAGE, { waitUntil: 'load', timeout: 180000 }); await q.waitForFunction(() => window.__enc && window.__enc.getState() === 'title', null, { timeout: 180000 }); await q.waitForTimeout(2600); const z = await q.evaluate(() => [window.__asked, window.__enc.actx() ? window.__enc.actx().state : 'none', navigator.getAutoplayPolicy ? navigator.getAutoplayPolicy('audiocontext') : '?']); let free = false; if (z[1] === 'running') { const q2 = await c.newPage(); await q2.goto('about:blank'); free = await q2.evaluate(async () => { const a = new AudioContext(); await new Promise(r => setTimeout(r, 400)); const st = a.state; a.close(); return st === 'running'; }); }      /* (a browser told to let any page's sound begin by itself, as the rented machine's is, starts it under the title unasked by us: there this cannot be seen, and it says so) */
  if (free) console.log('soundNotAsked: this browser lets a page\'s sound begin by itself: not to be seen here'); K.soundNotAsked = free || (z[0] === 0 && z[1] !== 'running'); if (!K.soundNotAsked) console.log('soundNotAsked parts:', JSON.stringify(z)); } catch (e) { console.log('soundNotAsked:', String(e.message).slice(0, 200)); } await c.close(); }

/* ---- v28.0: THE TAG MODE ON A PHONE (a touch page of 390 x 844, as his phone lays it out; real touches with their own
   timestamps, CDP): a finger already down when the mode opens is not its stick; the stick moves the played one by the screen;
   a drag on the right turns nothing; a tap on a target's mark is a pick even in the stick's half; a button by a tap; the
   upright screen's own boom and lens; and every overlap of what the mode adds, at 390 x 844 and at a low phone's 360 x 780 */
{
  const pctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  const pp = await pctx.newPage();
  pp.on('pageerror', e => errs.push('phone pageerror: ' + e.message));
  pp.setDefaultNavigationTimeout(180000); pp.setDefaultTimeout(120000);
  const pEval = (body, arg) => pp.evaluate(new Function('arg', 'return (async () => {' + TAG_HELP + body + '})();'), arg);
  const pUntil = (body, ms = 30000) => pp.waitForFunction(new Function('return (() => {' + TAG_HELP + body + '})();'), null, { timeout: ms, polling: 100 }).then(() => true, () => false);
  const pCheck = async (name, body, arg) => {
    const r = await pEval(body, arg).catch(e => ({ threw: String(e && e.message || e) }));
    tagParts['phone.' + name] = r;
    const ok = !!r && typeof r === 'object' && !r.threw && Object.entries(r).every(([k, v]) => k[0] === '_' || v === true);
    if (!ok) console.log('tag phone ' + name + ' parts:', JSON.stringify(r));
    return ok;
  };
  for (const k of ['thumbBagAlone', 'thumbBagUnderStick', 'thumbOnceLooking', 'thumbLateClick', 'badgeDownAbsent', 'badgeDownOn', 'badgeDownOnce', 'badgeDownUnderStick', 'motionAbsent', 'motionStill', 'motionFlinch', 'motionQuiet', 'tagPhoneOpen', 'tagPhoneStaleFinger', 'tagPhoneStick', 'tagPhoneNoLook', 'tagPhonePickInStickHalf', 'tagPhoneButton', 'tagHudPhone', 'tagHudLowPhone',
                   'tagPartyShown', 'tagCallSeam', 'tagArtSeam', 'tagWideSeam', 'tagPartyFilm', 'tagPartyTap', 'tagPartyHere', 'tagPartyLock', 'tagPartyAsk', 'tagPartyTab', 'tagPartyHudPhone', 'tagPartyHudLowPhone', 'tagPartyHudWide', 'tagArrowClear', 'tagArrowBy',
                   'tagSlowSeam', 'popSeam', 'cutInWide', 'cutInSeam', 'barsSeam']) K[k] = false;
  try {
    /* (a phone page boots slower than the desktop's on a shared box: the budgets are tools/probes/boot.mjs's kind, and the
       time it took is printed; a Start the tap did not take is said, and pressed as that probe presses it) */
    const tp0 = Date.now();
    await pp.goto(PAGE + sep + 'ch=chtest', { waitUntil: 'load', timeout: 300000 });
    await pp.waitForFunction(() => !!window.__enc, null, { timeout: 300000, polling: 500 });
    await pp.tap('#startBtn');
    const left = await pp.waitForFunction(() => window.__enc.getState() !== 'title', null, { timeout: 60000, polling: 500 }).then(() => true, () => false);
    if (!left) { console.log('tag phone: the tap on Start was not taken', JSON.stringify(await pp.evaluate(() => ({ st: window.__enc.getState(),
      at: (() => { const r = document.getElementById('startBtn').getBoundingClientRect(), el = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return el ? (el.id || el.className) : null; })() }))));
      await pp.evaluate(() => document.getElementById('startBtn').click()); }
    await pp.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 900000, polling: 500 });
    console.log('tag phone: in play after ' + Math.round((Date.now() - tp0) / 1000) + ' s');
    await pp.evaluate(() => { const E = window.__enc; E.stats.sanity = 100;      // (pinned, as the desktop block is)
      setInterval(() => { if (E.stats.sanity < 50) E.stats.sanity = 100; }, 1000); });
    const cdp = await pctx.newCDPSession(pp);
    /* (a touch carries its own time, as a finger's does: on this box the page answers one CDP touch a slow frame later, so
       two sent back to back land half a second apart, and a tap read by its events' own times (v24.2) was a long press) */
    const touch = (type, pts, ts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y, id]) => ({ x, y, id, radiusX: 4, radiusY: 4, force: 1 })),
                                                                           ...(ts ? { timestamp: ts } : {}) });
    const tap = async (x, y, id) => { const ts = Date.now() / 1000; await touch('touchStart', [[x, y, id]], ts); await touch('touchEnd', [], ts + 0.09); };
    /* ---- v32.0 (the eighty-eighth seam): A HOTSPOT'S BADGE PRESSED AS A FINGER COMES DOWN (`badgeDown`). He is stood at the
       fixture's switch, whose badge is then on the glass. ABSENT: a finger down on the badge presses nothing, and its lift
       (the click a lone finger's tap makes) presses once, as it always did. DECLARED: the finger's coming down presses
       at once, and the click after it is that same press. UNDER A HELD STICK (another finger down on the left, not
       moved, so he stands where he is): the badge's finger still presses, where a click would never come. A lifted
       finger is a touchEnd that LISTS it (tools/probes/e5c4presstap.mjs: tried on a blank page) */
    { const home = await pEval(`const y = E.yaw; const h = { x: y.position.x, z: y.position.z, r: y.rotation.y }; y.position.x = -6; y.position.z = -4.7; y.rotation.y = 0; return h;`);
      const shown = await pUntil(`const el = document.getElementById('interact'); return !!el && !el.classList.contains('hide') && document.getElementById('itxt').textContent === 'Flip the switch';`, 30000);
      const at = await pEval(`const r = document.querySelector('#interact .ibadge').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2];`);
      const flips = () => pEval(`return st.switchFlips();`), settle = async () => { await pEval(`await frames(3); return true;`); await pp.waitForTimeout(250); };
      const n0 = await flips();
      let ts = Date.now() / 1000;
      await touch('touchStart', [[at[0], at[1], 7]], ts); await settle(); const a1 = await flips();
      await touch('touchEnd', [], ts + 0.09); await settle(); await pUntil(`return st.switchFlips() >= ${n0 + 1};`, 8000); const a2 = await flips();
      K.badgeDownAbsent = shown && a1 === n0 && a2 === n0 + 1;
      if (!K.badgeDownAbsent) console.log('badgeDownAbsent parts:', JSON.stringify({ shown, at, n0, a1, a2 }));
      await pp.waitForTimeout(1000);
      await pEval(`return st.switchBadgeDown(true);`);
      ts = Date.now() / 1000;
      await touch('touchStart', [[at[0], at[1], 7]], ts); await settle(); const b1 = await flips();
      K.badgeDownOn = b1 === a2 + 1;
      await touch('touchEnd', [], ts + 0.09); await settle(); await pp.waitForTimeout(600); const b2 = await flips();
      K.badgeDownOnce = b2 === a2 + 1;
      if (!K.badgeDownOn || !K.badgeDownOnce) console.log('badgeDownOn/Once parts:', JSON.stringify({ a2, b1, b2 }));
      await pp.waitForTimeout(1000);
      ts = Date.now() / 1000;
      await touch('touchStart', [[80, 700, 1]], ts); await settle();
      await touch('touchStart', [[80, 700, 1], [at[0], at[1], 7]], ts + 0.5); await settle(); const c1 = await flips();
      const held = await pEval(`return document.getElementById('stick').classList.contains('on');`);
      await touch('touchEnd', [[at[0], at[1], 7]], ts + 0.59); await settle(); await pp.waitForTimeout(600); const c2 = await flips();
      await touch('touchEnd', [], ts + 1.2); await settle();
      K.badgeDownUnderStick = held === true && c1 === b2 + 1 && c2 === b2 + 1;
      if (!K.badgeDownUnderStick) console.log('badgeDownUnderStick parts:', JSON.stringify({ held, b2, c1, c2 }));
      await pEval(`st.switchBadgeDown(false); const y = E.yaw; y.position.x = arg.x; y.position.z = arg.z; y.rotation.y = arg.r; await frames(3); return true;`, home);
      await pp.waitForTimeout(400); }
    /* ---- v35.0: THE SCREEN'S OWN BUTTONS AND THE OTHER THUMB. The bag's button tapped by a lone finger opens the bag once (the browser's click, as ever); tapped with the left thumb on the stick it opens it too, once
       (no browser makes a click of that tap), and what the browser does after it presses nothing more */
    { const at = await pEval(`const r = document.getElementById('invBtn').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2];`), st0 = () => pEval(`return E.getState();`), inBag = () => pUntil(`return E.getState() === 'inventory';`, 8000);
      const shut = async () => { await pEval(`document.getElementById('invCloseBtn').click(); return true;`); await pUntil(`return E.getState() === 'play';`, 8000); await pp.waitForTimeout(500); };
      await tap(at[0], at[1], 7); const a1 = await inBag(); await pp.waitForTimeout(900); const a2 = await st0(); await shut();
      K.thumbBagAlone = a1 && a2 === 'inventory';
      const ts = Date.now() / 1000; await touch('touchStart', [[80, 700, 1]], ts); await pp.waitForTimeout(250); const held = await pEval(`return document.getElementById('stick').classList.contains('on');`);
      await touch('touchStart', [[80, 700, 1], [at[0], at[1], 7]], ts + 0.5); await touch('touchEnd', [[at[0], at[1], 7]], ts + 0.59); const b1 = await inBag(); await pp.waitForTimeout(900); const b2 = await st0();
      await touch('touchEnd', [], ts + 2); await pp.waitForTimeout(300); const b3 = await st0(); if (b3 !== 'play') await shut();
      K.thumbBagUnderStick = held === true && b1 && b2 === 'inventory' && b3 === 'inventory';
      if (!K.thumbBagAlone || !K.thumbBagUnderStick) console.log('thumbBag parts:', JSON.stringify({ at, a1, a2, held, b1, b2, b3 }));
      /* THE SOUND'S BUTTON WHILE THE OTHER FINGER LOOKS ROUND: one press, never two; and A LATE CLICK OF THE BROWSER'S OWN (a page zoomed on an old phone makes one a third of a second after the tap: here a mouse's, trusted as that one is) that lands in the middle of a quick
         second tap: two taps, two presses. And a lone finger's tap straight after one of the other finger's is still a press */
      const m = await pEval(`const b = document.getElementById('mute'), r = b.getBoundingClientRect(); window.__n = 0; b.addEventListener('click', () => { window.__n++; }); return [r.x + r.width / 2, r.y + r.height / 2];`), n = () => pEval(`return window.__n;`), LOOK = [300, 600, 3];
      const late = async () => { for (const type of ['mousePressed', 'mouseReleased']) await cdp.send('Input.dispatchMouseEvent', { type, x: m[0], y: m[1], button: 'left', clickCount: 1 }); };
      let t2 = Date.now() / 1000; await touch('touchStart', [LOOK], t2); await touch('touchStart', [LOOK, [m[0], m[1], 7]], t2 + 0.3); await touch('touchEnd', [[m[0], m[1], 7]], t2 + 0.38); await pp.waitForTimeout(900); const c1 = await n();
      K.thumbOnceLooking = c1 === 1;
      t2 = Date.now() / 1000; await touch('touchStart', [LOOK, [m[0], m[1], 7]], t2); await touch('touchEnd', [[m[0], m[1], 7]], t2 + 0.08); await touch('touchStart', [LOOK, [m[0], m[1], 8]], t2 + 0.2); await late(); await touch('touchEnd', [[m[0], m[1], 8]], t2 + 0.33); await late(); await pp.waitForTimeout(600); const c2 = await n();
      await touch('touchEnd', [], t2 + 1); await pp.waitForTimeout(2100);
      t2 = Date.now() / 1000; await touch('touchStart', [LOOK], t2); await touch('touchStart', [LOOK, [m[0], m[1], 7]], t2 + 0.1); await touch('touchEnd', [[m[0], m[1], 7]], t2 + 0.18); await touch('touchEnd', [], t2 + 0.2); await tap(m[0], m[1], 9); await pp.waitForTimeout(900); const c3 = await n();
      K.thumbLateClick = c2 === 3 && c3 === 5; if (!K.thumbOnceLooking || !K.thumbLateClick) console.log('thumb parts:', JSON.stringify({ m, c1, c2, c3 }));
      await pEval(`if (E.audio().muted) E.setMuted(false); return true;`); }
    /* ---- v33.0 (the ninety-seventh seam): THE PHONE HELD STILL (the hold kind's `motion`, R33 of episode 5 chapter 5, the AAA
       pass's C2). On this phone page (touchFirst) a sensor is played as a phone's sends (a devicemotion with a rotation rate
       every 50 ms, from the page) and the finger held by a real touch (CDP). ABSENT: nothing listened to, and a phone turning
       fast passes a finger held still. DECLARED: the phone's own turning judges: a phone held still passes a finger that
       wanders past the drift, the ring saying the phone judges; a sharp turn (150 degrees a second) is a flinch; a sensor gone
       quiet hands the judgement back to the finger, whose wander then fails. Each hold run alone, its answer read */
    /* PHONE-MOTION */
    {
      const feed = (rate) => pEval(`if (window.__mfeed) clearInterval(window.__mfeed); window.__mfeed = null; window.__mrate = arg;
        if (arg != null) window.__mfeed = setInterval(() => window.dispatchEvent(new DeviceMotionEvent('devicemotion', { rotationRate: { alpha: window.__mrate, beta: 0, gamma: 0 }, interval: 50 })), 50);
        return true;`, rate);
      const hold = async (o, script) => {
        await pEval(`window.__mres = undefined; window.__mphone = false; const pr = E.kit.event(arg); if (pr && pr.then) pr.then(r => { window.__mres = r || null; }, () => { window.__mres = null; });
          return E.kit.eventActive();`, o);
        await script();
        const done = await pUntil(`return window.__mres !== undefined;`, 120000);
        const r = await pEval(`return { r: window.__mres, m: E.kit.motionState(), phone: window.__mphone };`);
        return Object.assign({ done }, r);
      };
      const watchPhone = () => pEval(`const el = document.getElementById('evStill'); if (el && el.classList.contains('phone')) window.__mphone = true; return true;`);
      let ts = Date.now() / 1000;
      await feed(200);
      const A = await hold({ kind: 'hold', ring: true, secs: 1.0, grace: 5, drift: 14 }, async () => {
        ts = Date.now() / 1000; await touch('touchStart', [[195, 520, 3]], ts); await pp.waitForTimeout(2500); await touch('touchEnd', [], ts + 30); });
      K.motionAbsent = A.done && !!A.r && A.r.ok === true && A.m.on === false && A.m.asked === false;
      /* (21 Dec 2026, build 131's first run: Chromium 158 asks for the sensor, DeviceMotionEvent.requestPermission, as an iPhone's
         Safari does: it is asked for from a gesture, the finger's press on START of a briefing that names `motion`, as the game's
         first DON'T MOVE is taught (e5c5's guard card): a real tap on START here, its click asking, before the holds that read it) */
      await pEval(`window.__gres = undefined; const pr = E.kit.event({ kind: 'guard', label: 'HOLD STILL', demo: 'still', brief: 'Hold the phone still.', motion: true });
        if (pr && pr.then) pr.then(r => { window.__gres = r || null; }, () => { window.__gres = null; }); return true;`);
      await pUntil(`const b = document.getElementById('evBtn'); return !!b && b.offsetWidth > 0 && document.getElementById('event').classList.contains('brief');`, 20000);
      const gat = await pEval(`const r = document.getElementById('evBtn').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2];`);
      ts = Date.now() / 1000; await touch('touchStart', [[gat[0], gat[1], 8]], ts); await touch('touchEnd', [], ts + 0.08);
      const asked = await pUntil(`return window.__gres !== undefined;`, 20000);
      const askedM = await pEval(`return E.kit.motionState();`);
      if (!(asked && askedM.asked && askedM.on)) console.log('motion ask parts:', JSON.stringify({ asked, askedM }));
      await feed(3);
      const B = await hold({ kind: 'hold', ring: true, secs: 1.0, grace: 5, drift: 14, motion: { limit: 45 } }, async () => {
        ts = Date.now() / 1000; await touch('touchStart', [[195, 520, 4]], ts); await pp.waitForTimeout(300);
        await touch('touchMove', [[235, 520, 4]], ts + 0.3); await watchPhone(); await pp.waitForTimeout(2500); await watchPhone(); await touch('touchEnd', [], ts + 30); });
      /* (21 Dec 2026, build 132's run alone: `live` read AFTER the hold is a race on this box, a drawn frame here can stand
         longer than the sensor's 0.4 s window; the ring's own phone class, read DURING the hold, says the phone judged it) */
      K.motionStill = B.done && !!B.r && B.r.ok === true && B.m.on === true && B.phone === true;
      const C = await hold({ kind: 'hold', ring: true, secs: 3.0, grace: 5, drift: 14, motion: { limit: 45 } }, async () => {
        ts = Date.now() / 1000; await touch('touchStart', [[195, 520, 5]], ts); await pp.waitForTimeout(600); await feed(150); await pp.waitForTimeout(2500); await touch('touchEnd', [], ts + 30); });
      K.motionFlinch = C.done && !!C.r && C.r.ok === false;
      await feed(null); await pp.waitForTimeout(800);
      const D = await hold({ kind: 'hold', ring: true, secs: 1.5, grace: 5, drift: 14, motion: { limit: 45 } }, async () => {
        ts = Date.now() / 1000; await touch('touchStart', [[195, 520, 6]], ts); await pp.waitForTimeout(300);
        await touch('touchMove', [[245, 520, 6]], ts + 0.3); await pp.waitForTimeout(2500); await touch('touchEnd', [], ts + 30); });
      K.motionQuiet = D.done && !!D.r && D.r.ok === false && D.m.live === false;
      if (!(K.motionAbsent && K.motionStill && K.motionFlinch && K.motionQuiet)) console.log('motion parts:', JSON.stringify({ A, B, C, D }));
      await pp.waitForTimeout(400);
    }
    /* PHONE-MOTION-END */
    /* a finger down on the stick's half BEFORE the mode opens */
    await touch('touchStart', [[80, 700, 1]]);
    await touch('touchMove', [[80, 694, 1]]);
    K.tagPhoneOpen = await pCheck('open', `
      const R = {}; R.stickBefore = document.getElementById('stick').classList.contains('on');
      R.opened = st.fightOpen() === true; await frames(3);
      const T = E.tag(), A = st.fightBodies.a;
      R.uprightBoom = near(T.lens[0], A.position.x) && near(T.lens[1], A.position.y + 3.4) && near(T.lens[2], A.position.z + 4.4) && E.camera.fov === 74
        && near(E.pitch.rotation.x, -26 * Math.PI / 180, 1e-12) && T.boom.back === 4.4;
      R.staleTaken = T.stale >= 1 && !document.getElementById('stick').classList.contains('on');
      R.noArrow = !document.getElementById('tagArrow').classList.contains('on');   // (seam 71: undeclared, never shown)
      window.__p0 = { a: [A.position.x, A.position.z] };
      return R;`);
    await touch('touchMove', [[80, 640, 1]]);
    await pp.waitForTimeout(1500);
    await touch('touchMove', [[80, 600, 1]]);
    await pp.waitForTimeout(1000);
    K.tagPhoneStaleFinger = await pCheck('stale', `await frames(3); const A = st.fightBodies.a; return { notMoved: A.position.x === window.__p0.a[0] && A.position.z === window.__p0.a[1] };`);
    await touch('touchEnd', []);
    /* a fresh finger on the stick: the played one walks away down the court; the other stands */
    await pEval(`const B = st.fightBodies.b; window.__p1 = { a: [st.fightBodies.a.position.x, st.fightBodies.a.position.z], b: [B.position.x, B.position.z] }; return true;`);
    await touch('touchStart', [[80, 700, 2]]);
    await touch('touchMove', [[80, 676, 2]]);
    await touch('touchMove', [[80, 650, 2]]);
    const walked = await pUntil(`return window.__p1.a[1] - st.fightBodies.a.position.z > 0.08;`, 40000);
    await touch('touchEnd', []);
    K.tagPhoneStick = walked && await pCheck('stick', `
      await frames(2); const A = st.fightBodies.a, B = st.fightBodies.b;
      return { away: A.position.z < window.__p1.a[1] - 0.08 && Math.abs(A.position.x - window.__p1.a[0]) < 0.02, otherStill: B.position.x === window.__p1.b[0] && B.position.z === window.__p1.b[1],
               stickGone: !document.getElementById('stick').classList.contains('on') };`);
    /* a drag on the right turns nothing */
    await touch('touchStart', [[300, 520, 3]]);
    for (const [x, y] of [[280, 480], [240, 430], [200, 380]]) await touch('touchMove', [[x, y, 3]]);
    await touch('touchEnd', []);
    K.tagPhoneNoLook = await pCheck('noLook', `await frames(3); return { still: E.yaw.rotation.y === 0 && near(E.pitch.rotation.x, -26 * Math.PI / 180, 1e-12) };`);
    /* a target's mark in the stick's half: a tap there is a pick, and never the stick */
    const pm = await pEval(`
      const A = st.fightBodies.a, T = st.fightTargets[0]; T.tired = false; T.taken = false; T.hidden = false;
      T.m.position.set(A.position.x - 1.2, 1.0, A.position.z - 2.5);
      await frames(3);
      const m = E.tag().marks.find(k => k.id === T.id);
      window.__n0 = E.tag().log.length; window.__p2 = [A.position.x, A.position.z];
      /* (the stick watched while the finger is down, by the page itself: a read from out here between the two touches
         would hold the finger down longer than a tap) */
      const sk = document.getElementById('stick'); window.__stickSeen = sk.classList.contains('on');
      window.__stickMo = new MutationObserver(() => { if (sk.classList.contains('on')) window.__stickSeen = true; }); window.__stickMo.observe(sk, { attributes: true });
      const at = m && document.elementFromPoint(m.x, m.y);
      return { m: m && m.x < innerWidth * 0.45 && at && at.id === 'scene' ? m : null,
               seen: m ? { x: m.x, y: m.y, r: m.r, at: at ? (at.id || at.className) : null, W: innerWidth } : null };`).then(r => { tagParts['phone.pickAt'] = r.seen; return r.m; });
    if (pm) {
      const ts = Date.now() / 1000;
      await touch('touchStart', [[pm.x, pm.y, 4]], ts);
      await touch('touchEnd', [], ts + 0.09);
      tagParts['phone.pickStick'] = await pp.evaluate(() => { window.__stickMo.disconnect(); return window.__stickSeen; });
    }
    if (!pm || tagParts['phone.pickStick'] !== false) console.log('tag phone pick', JSON.stringify({ at: tagParts['phone.pickAt'], stick: tagParts['phone.pickStick'] }));
    K.tagPhonePickInStickHalf = !!pm && tagParts['phone.pickStick'] === false
      && await pUntil(`return logSince(window.__n0).some(r => r.act === 'target');`, 20000)
      && await pCheck('pick', `
        await frames(2); const L = logSince(window.__n0), A = st.fightBodies.a;
        return { picked: L.length === 1 && L[0].id === 't1' && L[0].by === 'tap' && F.picked === 't1', notMoved: A.position.x === window.__p2[0] && A.position.z === window.__p2[1] };`);
    /* a button, by a tap */
    const bA0 = await pEval(`window.__n0 = E.tag().log.length; const r = document.getElementById('tagA0').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 };`);
    await tap(bA0.x, bA0.y, 5);
    K.tagPhoneButton = await pUntil(`return logSince(window.__n0).some(r => r.act === 'zap' && r.phase === 'up');`, 20000)
      && await pCheck('button', `const L = logSince(window.__n0); return { tapped: L[0].act === 'zap' && L[0].phase === 'down' && L[0].by === 'tap', noClick: !L.some(r => r.by === 'click') };`);
    /* every overlap of what the mode adds, the caption up, a refusal said, TAKE shown, the other one's mark up */
    const phoneHud = async (label, party) => {
      await pEval(`
        const A = st.fightBodies.a, T = st.fightTargets[1]; T.tired = true; T.taken = false; T.hidden = false; T.m.position.set(A.position.x + 1, 1, A.position.z - 0.4);
        kit.tagPlace('b', A.position.x + 0.6, A.position.z + 5.4, {});
        kit.captions([{ at: 0, end: 60, text: 'A line said while the fight is on, long enough to wrap onto two lines here.' }]);
        kit.tagAct('zap', { blocked: 'Not now.' }); await frames(3); return true;`);
      /* (the caption, TAKE and the other one's mark first; the refusal LAST, so its words, up for 2.2 s, are measured
         standing: on a slow box four things waited for together outlast them) */
      await pUntil(`return document.getElementById('caption').classList.contains('on')
        && !document.getElementById('tagA2').classList.contains('hide') && document.getElementById('tagMate').classList.contains('on');`, 30000);
      await new Promise(r => setTimeout(r, 950));
      const r0 = await pEval(`const r = document.getElementById('tagA0').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 };`);
      const sw = party ? '#tagParty' : '#tagSw', mine = TAG_HUD_MINE.map(x => x === '#tagSw' ? sw : x), all = TAG_HUD_ALL.map(x => x === '#tagSw' ? sw : x);
      await tagArm(pp, mine, all);
      await tap(r0.x, r0.y, 6);
      const ov = await tagRead(pp);
      console.log('tag HUD ' + label + ':', JSON.stringify({ bad: ov.bad, off: ov.off, measured: ov.measured, up: ov.up }));
      return ov.bad.length === 0 && ov.off.length === 0 && ['#tagA0', '#tagA1', '#tagA2', sw, '#tagCount', '#tagMate', '#caption', '#nofire', '#stats', '#objective .obox'].every(s => ov.measured.includes(s))
        && (!party || !ov.measured.includes('#tagSw'));
    };
    K.tagHudPhone = await phoneHud('390x844');
    await pp.setViewportSize({ width: 360, height: 780 });
    await pEval(`await frames(4); return true;`);
    K.tagHudLowPhone = await phoneHud('360x780');
    /* v28.0 · THE PARTY LIST (the sixty-eighth seam; Chad's R49 and R50): the same fight opened with `party` and Tab for its
       key. Its tiles drawn (the played one lit, the round button not drawn); a REAL TAP on the other's tile switches to that
       one; a tap on the played one's tile only bumps it; a tap inside the switch's lock is refused and shakes the tile; the
       switch's ask makes the other tile call; Tab switches and never moves the browser's focus; and every overlap of what
       the mode puts up, the list in place of the round button, on this phone, a low phone and a desktop's width */
    await pEval(`kit.captions(null); kit.tagAct('zap', { blocked: null }); st.fightEnd('restore'); await frames(2); return true;`);
    await pp.setViewportSize({ width: 390, height: 844 });
    K.tagPartyShown = await pCheck('partyShown', `
      await frames(2);
      const R = {};
      R.opened = st.fightOpen({ party: true, keys: { switch: 'Tab' }, arrow: { y: 1.6 } }) === true;
      await poll(() => { const s0 = kit.tagState(); return s0.live && s0.party && s0.party.tiles.length === 2; }, 20000);
      await frames(4);
      const P0 = kit.tagState().party, cs = getComputedStyle(document.getElementById('tagParty'));
      R.tiles = P0.tiles.length === 2 && P0.tiles[0].id === 'a' && P0.tiles[0].on && !P0.tiles[1].on && P0.tiles[0].name === 'GOLD' && P0.tiles[1].title === 'THE SECOND';
      R.pics = P0.tiles.every(t => t.pic);
      R.shown = cs.display === 'flex' && getComputedStyle(document.getElementById('tagSw')).display === 'none';
      /* (24 Dec 2026: once it has come to rest: what the page puts up as a fight opens moves it aside for a moment, and on a crowded machine it was read in that moment, on the live build too) */
      const tb = () => document.querySelector('#tagParty .tpTile[data-id="b"]').getBoundingClientRect(), t0 = performance.now(), at = () => { const r = tb(); return Math.abs(r.right - innerWidth) < 1 && r.top > innerHeight * 0.3 && r.bottom < innerHeight * 0.55; };
      { const r = tb(); R._first = [r.left, r.top, r.right, r.bottom].map(Math.round); } R.atEdge = await poll(at, 15000); { const r = tb(); R._b = [r.left, r.top, r.right, r.bottom].map(Math.round); R._ms = Math.round(performance.now() - t0); }
      /* (v28.0, the seventy-first seam: the played one's arrow, declared here, stands over the played body: on, his, and
         above where his body's feet are drawn) */
      { const A = document.getElementById('tagArrow'), ar = A.getBoundingClientRect(), b = kit.tagState().bodies.find(q => q.id === 'a');
        const f = E.projectTo ? E.projectTo(b.x, 0, b.z) : null;
        R.arrow = A.classList.contains('on') && A.dataset.who === 'a' && ar.width > 10 && (!f || ar.bottom < (-f.y * 0.5 + 0.5) * innerHeight); }
      return R;`);
    /* (and GONE under a film played from the mode, back as play comes back: R47's lab, 23 Nov, found the list standing over
       the Naga's film, its showing rule naming one class more than the hiding ones and so outweighing them) */
    /* v28.0 · THE CALL (the seventieth seam; Chad's R68: "show up in the middle of the screen but slightly offset towards the
       bottom"): absent, the main act stands in its slot with no 'call'; set `call`, the same button stands in the screen's
       middle a little below its centre and the others step aside (none can be pressed); let go, it is back in its slot as it
       was and the others with it */
    K.tagCallSeam = await pCheck('callSeam', `
      const R = {}, B = () => document.getElementById('tagA0'), others = () => ['tagA1', 'tagA2'].map(i => document.getElementById(i));
      /* (24 Dec 2026: each place is read once the button has come to rest there: it glides, and on a slow machine it was read three pixels short of its slot) */
      const rest = async () => { let a = B().getBoundingClientRect(); for (let i = 0; i < 40; i++) { await frames(4); const b = B().getBoundingClientRect(); if (Math.abs(b.left - a.left) < 0.3 && Math.abs(b.top - a.top) < 0.3 && Math.abs(b.width - a.width) < 0.3) return b; a = b; } return a; };
      const r0 = await rest();
      R.absentNoCall = !B().classList.contains('call') && !document.querySelector('#tagHud .tagBtn.call');
      kit.tagAct('zap', { call: true });
      const r1 = await rest(), cx = r1.left + r1.width / 2, cy = r1.top + r1.height / 2;
      R.called = B().classList.contains('call');
      R.middle = Math.abs(cx - innerWidth / 2) < innerWidth * 0.08 && cy > innerHeight * 0.5 && cy < innerHeight * 0.75;
      R.othersAside = others().every(o => !o || o.classList.contains('hide') || (getComputedStyle(o).opacity === '0' && getComputedStyle(o).pointerEvents === 'none'));
      kit.tagAct('zap', { call: false });
      const r2 = await rest();
      R.back = !B().classList.contains('call') && Math.abs(r2.left - r0.left) < 2 && Math.abs(r2.top - r0.top) < 2 && Math.abs(r2.width - r0.width) < 2;
      R.othersBack = others().every(o => !o || o.classList.contains('hide') || getComputedStyle(o).opacity !== '0');
      R._r = [r0, r1, r2].map(r => [Math.round(r.left), Math.round(r.top), Math.round(r.width)]);
      return R;`);
    /* v28.0 · AN ACT'S PICTURE (the seventy-fourth seam; Chad's R107: the painted picture of the two inside the TOGETHER button):
       absent, the button holds no picture span at all, its page as it always was; given a picture (a node here: the fixture has
       no assets), it fills the button's round face, the icon stands aside and the word stands over it; null takes it away */
    K.tagArtSeam = await pCheck('artSeam', `
      const R = {}, B = () => document.getElementById('tagA0');
      await frames(2);
      R.absentNoSpan = !B().querySelector('.tgArt') && !B().classList.contains('art');
      const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#c08030'; x.fillRect(0, 0, 64, 64);
      kit.tagAct('zap', { art: c }); await frames(4);
      const a = B().querySelector('.tgArt'), rb = B().getBoundingClientRect(), ra = a ? a.getBoundingClientRect() : null;
      R.shown = !!a && B().classList.contains('art') && getComputedStyle(a).display === 'block' && !!a.querySelector('canvas');
      R.fills = !!ra && Math.abs(ra.width - rb.width) < 4 && Math.abs(ra.height - rb.height) < 4;
      R.iconAside = getComputedStyle(B().querySelector('.tgIco')).display === 'none';
      R.wordOver = +getComputedStyle(B().querySelector('.tgLbl')).zIndex >= 1;
      kit.tagAct('zap', { art: null }); await frames(4);
      R.gone = !B().classList.contains('art') && getComputedStyle(B().querySelector('.tgArt')).display === 'none' && !B().querySelector('.tgArt canvas');
      R._r = [rb, ra].map(r => r && [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]);
      return R;`);
    /* v28.0 · THE WIDE CALL (the seventy-fifth seam; Chad's R118: "can you make it more rectangular instead with the skewed
       angle edges?"): absent, no button has the class or the fill's value; asked for with the call, the call stands in the
       middle as a wide shape (more than twice as wide as tall), its ring hidden and its fill carried in --tgFill; let go,
       the button is back to its round self */
    K.tagWideSeam = await pCheck('wideSeam', `
      const R = {}, B = () => document.getElementById('tagA0');
      await frames(2);
      R.absentNoWide = !document.querySelector('#tagHud .tagBtn.wide') && !B().style.getPropertyValue('--tgFill');
      kit.tagAct('zap', { call: true, wide: true, fill: 0.5 }); await frames(4);
      const r1 = B().getBoundingClientRect();
      R.wide = B().classList.contains('wide') && B().classList.contains('call') && r1.width > r1.height * 2;
      R.middle = Math.abs(r1.left + r1.width / 2 - innerWidth / 2) < innerWidth * 0.08;
      R.fillVar = Math.abs(parseFloat(B().style.getPropertyValue('--tgFill')) - 0.5) < 0.01;
      R.ringHidden = getComputedStyle(B().querySelector('.tgRing')).display === 'none';
      kit.tagAct('zap', { call: false, wide: false, fill: 0 }); await frames(4);
      const r2 = B().getBoundingClientRect();
      R.gone = !B().classList.contains('wide') && !B().classList.contains('call') && Math.abs(r2.width - r2.height) < 2;
      R._r = [r1, r2].map(r => [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]);
      return R;`);
    K.tagPartyFilm = await pCheck('partyFilm', `
      const R = {};
      R.started = kit.film('flash') === true;
      R.cine = await poll(() => E.getState() === 'cine', 30000);
      await frames(3);
      R.hidden = getComputedStyle(document.getElementById('tagParty')).display === 'none';
      R.back = await poll(() => E.getState() === 'play', 180000);
      await frames(4);
      R.shownAgain = getComputedStyle(document.getElementById('tagParty')).display === 'flex' && kit.tagState().on;
      return R;`);
    const tb = await pEval(`window.__n0 = E.tag().log.length; window.__pn = kit.tagState().party; const r = document.querySelector('#tagParty .tpTile[data-id="b"]').getBoundingClientRect(); return { x: r.left + r.width * 0.6, y: r.top + r.height / 2 };`);
    await tap(tb.x, tb.y, 7);
    K.tagPartyTap = await pUntil(`return kit.tagState().played === 'b';`, 20000)
      && await pCheck('partyTap', `
        await frames(2); const L = logSince(window.__n0), P0 = kit.tagState().party;
        return { told: L.some(r => r.act === 'switch' && r.to === 'b' && r.by === 'tap'), lit: P0.tiles[1].on && !P0.tiles[0].on, took: P0.took === window.__pn.took + 1,
                 arrow: document.getElementById('tagArrow').dataset.who === 'b' };`);   // (seam 71: the arrow moved over the other)
    /* the played one's tile: a bump, nothing switched (after the switch's lock has run) */
    await pEval(`await poll(() => kit.tagState().lock === 0, 20000); window.__n0 = E.tag().log.length; window.__pn = kit.tagState().party; return true;`);
    const tb2 = await pEval(`const r = document.querySelector('#tagParty .tpTile[data-id="b"]').getBoundingClientRect(); return { x: r.left + r.width * 0.6, y: r.top + r.height / 2 };`);
    await tap(tb2.x, tb2.y, 8);
    K.tagPartyHere = await pCheck('partyHere', `
      await frames(4);
      return { still: kit.tagState().played === 'b', none: !logSince(window.__n0).some(r => r.act === 'switch'), bump: kit.tagState().party.here === window.__pn.here + 1 };`);
    /* inside the lock: refused, and the tile it would have gone to shakes */
    K.tagPartyLock = await pCheck('partyLock', `
      const f0 = E.tag().refused, n0 = kit.tagState().party.nope;
      const sw = kit.tagSwitch('a');
      const el = document.querySelector('#tagParty .tpTile[data-id="b"]');
      el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, pointerId: 61, pointerType: 'touch' }));
      el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, cancelable: true, pointerId: 61, pointerType: 'touch' }));
      await frames(3);
      return { switched: sw === true, held: kit.tagState().played === 'a', refused: E.tag().refused === f0 + 1, shook: kit.tagState().party.nope === n0 + 1 };`);
    /* the switch's ask: the other tile calls (its row's chevrons too) */
    K.tagPartyAsk = await pCheck('partyAsk', `
      kit.tagAct('switch', { pulse: true }); await frames(3);
      const P0 = kit.tagState().party, row = document.querySelector('#tagParty .tpTile[data-id="b"]').parentElement;
      const r = { asks: P0.tiles[1].ask && !P0.tiles[0].ask, row: row.classList.contains('ask') };
      kit.tagAct('switch', { pulse: false }); await frames(3);
      r.stops = !kit.tagState().party.tiles[1].ask;
      return r;`);
    /* Tab: the switch, and the browser's focus never moved */
    await pEval(`await poll(() => kit.tagState().lock === 0, 20000); window.__tabDP = null;
      window.addEventListener('keydown', e => { if (e.code === 'Tab') setTimeout(() => { window.__tabDP = e.defaultPrevented; }, 0); }, { once: true });
      window.__n0 = E.tag().log.length; return true;`);
    await pp.keyboard.press('Tab');
    K.tagPartyTab = await pUntil(`return kit.tagState().played === 'b';`, 20000)
      && await pCheck('partyTab', `await frames(2); return { told: logSince(window.__n0).some(r => r.act === 'switch' && r.by === 'key'), kept: window.__tabDP === true };`);
    /* (the first one played again before the HUD's measures: they refuse the first one's main act, 'zap', and Tab left the
       second played, whose main act is never refused, so the refusal's words never went up: build 41's run) */
    await pEval(`await poll(() => kit.tagState().lock === 0, 20000); kit.tagSwitch('a'); return await poll(() => kit.tagState().played === 'a', 20000);`);
    K.tagPartyHudPhone = await phoneHud('party 390x844', true);
    await pp.setViewportSize({ width: 360, height: 780 });
    await pEval(`await frames(4); return true;`);
    K.tagPartyHudLowPhone = await phoneHud('party 360x780', true);
    await pp.setViewportSize({ width: 900, height: 600 });
    await pEval(`await frames(4); return true;`);
    K.tagPartyHudWide = await phoneHud('party 900x600', true);
    await pEval(`kit.captions(null); kit.tagAct('zap', { blocked: null }); st.fightEnd('restore'); await frames(2); return true;`);
    /* v28.0 (R75's debug: on a phone the R60 arrow stood under the order's box and the count, only its tip showing). On the
       phone's 390 x 844: the fight opened with the arrow where it always is (1.6 m), the height found whose point would stand
       4 px up inside the lowest of the box and the count; opened again with the arrow there: its 30 px now stand clear
       under them (or its point sits just over the head, where the head itself is under them), and never under the head */
    await pp.setViewportSize({ width: 390, height: 844 });
    K.tagArrowClear = await pCheck('arrowClear', `
      await frames(2);
      const R = {}, A = document.getElementById('tagArrow');
      const prj = (x, y, z) => { const v = new E.camera.position.constructor(x, y, z); E.camera.updateMatrixWorld(true); v.project(E.camera); return (-v.y * 0.5 + 0.5) * innerHeight; };
      const floorNow = () => Math.max(0, ...[document.querySelector('#objective .obox'), document.getElementById('tagCount')]
        .filter(e => e && e.getBoundingClientRect().height > 0 && e.getBoundingClientRect().top < innerHeight / 2).map(e => e.getBoundingClientRect().bottom));
      const played = () => { const s0 = kit.tagState(); return s0.bodies.find(q => q.id === s0.played); };
      R.opened1 = st.fightOpen({ party: true, keys: { switch: 'Tab' }, arrow: { y: 1.6 } }) === true;
      await poll(() => kit.tagState().live, 20000); await frames(6); await new Promise(r => setTimeout(r, 900)); await frames(2);
      const f0 = floorNow(), b0 = played(); let yTry = null;
      for (let h = 1.6; h <= 14; h += 0.02) if (prj(b0.x, (b0.y || 0) + h, b0.z) < f0 - 4) { yTry = +h.toFixed(2); break; }
      R.floorSeen = f0 > 0; R.found = yTry != null;
      st.fightEnd('restore'); await frames(2);
      R.opened = st.fightOpen({ party: true, keys: { switch: 'Tab' }, arrow: { y: yTry || 3, head: 1.1 } }) === true;
      await poll(() => kit.tagState().live, 20000); await frames(6); await new Promise(r => setTimeout(r, 900)); await frames(2);
      await new Promise(r => setTimeout(r, 600)); await frames(2);
      const f1 = floorNow(), b1 = played(), ar = A.getBoundingClientRect(), hy = prj(b1.x, (b1.y || 0) + 1.1, b1.z);
      R.on = A.classList.contains('on');
      R.clear = ar.top >= f1 + 4 || Math.abs(ar.bottom - (hy - 2)) < 3;
      R.overHead = ar.bottom <= hy + 1;
      R._m = { yTry, floor: Math.round(f1), top: Math.round(ar.top), bottom: Math.round(ar.bottom), head: Math.round(hy) };
      st.fightEnd('restore'); await frames(2);
      /* (and the mode closed while the arrow is shown: it goes with the mode and forgets whose it was) */
      R.goneWithMode = !A.classList.contains('on') && !A.dataset.who;
      return R;`);
    /* (v28.0, R80/R81: a body's own height, the arrow's `by`: the played one's arrow stands at HIS height, never at `y`, and
       a HUD in the way brings it no lower than that same height) */
    K.tagArrowBy = await pCheck('arrowBy', `
      await frames(2);
      const R = {}, A = document.getElementById('tagArrow');
      const prj = (x, y, z) => { const v = new E.camera.position.constructor(x, y, z); E.camera.updateMatrixWorld(true); v.project(E.camera); return (-v.y * 0.5 + 0.5) * innerHeight; };
      const played = () => { const s0 = kit.tagState(); return s0.bodies.find(q => q.id === s0.played); };
      R.opened = st.fightOpen({ party: true, keys: { switch: 'Tab' }, arrow: { y: 1.6, by: { a: 1.05, b: 1.25 } } }) === true;
      await poll(() => kit.tagState().live, 20000); await frames(6); await new Promise(r => setTimeout(r, 900)); await frames(2);
      const b0 = played(), ar = A.getBoundingClientRect(), his = b0.id === 'a' ? 1.05 : 1.25;
      const want = prj(b0.x, (b0.y || 0) + his, b0.z), atY = prj(b0.x, (b0.y || 0) + 1.6, b0.z);
      R.on = A.classList.contains('on');
      R.atHis = Math.abs(ar.bottom - want) < 2.5;
      R.notAtY = Math.abs(ar.bottom - atY) > 5;
      R._m = { who: b0.id, bottom: Math.round(ar.bottom), want: Math.round(want), y: Math.round(atY) };
      st.fightEnd('restore'); await frames(2);
      return R;`);
    /* v28.0 · THE MODE'S CLOCK SLOWED (the seventy-sixth seam; Chad's R122: "half a second of slow motion" as each Prai is
       caught). Never asked, the rate is exactly 1 and nothing eases; asked for a quarter at once, the mode's clock steps a
       quarter of what it stepped a frame before (frame for frame, over the same kind of frames); eased toward a half, it is
       a half once its time has passed; asked back with null, it is 1 and lets go; closing the mode puts it back; refused
       with the mode off and for a value that is not a number */
    K.tagSlowSeam = await pCheck('slowSeam', `
      const R = {};
      R.opened = st.fightOpen() === true;
      await poll(() => kit.tagState().live, 20000); await frames(4);
      R.absentOne = kit.tagState().slow === 1 && E.tag().slow === 1;
      const rate = async (ms) => { const t0 = kit.tagState().t, w0 = performance.now(); let n = 0;
        while (performance.now() - w0 < ms) { await frames(1); n++; } return { dt: kit.tagState().t - t0, n }; };
      const r1 = await rate(2500);
      R.atOnce = kit.tagSlow(0.25, { secs: 0 }) === true && kit.tagState().slow === 0.25;
      const r2 = await rate(2500);
      const q = (r2.dt / r2.n) / (r1.dt / r1.n);
      R.quarter = q > 0.17 && q < 0.33;
      R.eases = kit.tagSlow(0.5, { secs: 0.4 }) === true;
      await new Promise(r => setTimeout(r, 900)); await frames(2);
      R.eased = kit.tagState().slow === 0.5;
      R.back = kit.tagSlow(null, { secs: 0 }) === true && kit.tagState().slow === 1;
      R.badRefused = kit.tagSlow('x') === false && kit.tagState().slow === 1;
      kit.tagSlow(0.4, { secs: 0 });
      st.fightEnd('restore'); await frames(2);
      R.offPutBack = kit.tagState().slow === 1 && kit.tagSlow(0.5) === false;
      R._m = { r1, r2, q: +q.toFixed(3) };
      return R;`);
    /* v28.0 · THE WORDS OVER A PLACE (the seventy-seventh seam; Chad's R122: "BOUND, CAUGHT, and a gold 4 of 9"). Absent, its
       layer is empty; a word over a point of the world stands where that point is drawn and rises; a word over the screen
       stands where it was put, in its tone and size; both are gone once their time has passed; nothing is asked of a word
       with no text or no place. THE CUT-IN (the seventy-eighth): absent, its layer is hidden and holds no picture; asked, it
       shows its two bands (each holding its picture, the upper over the screen's middle, the lower under it, both slanted),
       the word, and is gone after its time with nothing left in it; refused with nothing to show. And a film begun from play
       takes every word and the cut-in away on its first frame (v11.4) */
    K.popSeam = await pCheck('popSeam', `
      const R = {}, L = document.getElementById('popLayer');
      await frames(2);
      R.absentEmpty = !!L && L.children.length === 0;
      const V = E.camera.position.constructor; E.camera.updateMatrixWorld(true);
      const ahead = new V(0, 0, -4).applyMatrix4(E.camera.matrixWorld);
      /* (each word lives 20 s of the wall: on a loaded box two frames can take longer than 3, and build 90's run lost them so) */
      const id1 = kit.pop('Bound', { at: { x: ahead.x, y: ahead.y, z: ahead.z }, tone: 'violet', secs: 20 });
      const id2 = kit.pop('4 of 9', { screen: { sx: 0.5, sy: 0.3 }, tone: 'gold', big: true, secs: 20 });
      R.ids = typeof id1 === 'number' && typeof id2 === 'number' && id2 === id1 + 1;
      await new Promise(r => setTimeout(r, 350)); await frames(2);
      const w1 = L.querySelector('.popW.violet'), w2 = L.querySelector('.popW.gold.big');
      const p = ahead.clone().project(E.camera), sx = (p.x * 0.5 + 0.5) * innerWidth, sy = (-p.y * 0.5 + 0.5) * innerHeight;
      const c = (w) => { const r = w.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
      R.shown = !!w1 && !!w2 && w1.textContent === 'Bound' && w2.textContent === '4 of 9' && +w1.style.opacity > 0.5 && +w2.style.opacity > 0.5;
      const c1 = w1 && c(w1), c2 = w2 && c(w2);
      R.overPoint = !!c1 && Math.abs(c1[0] - sx) < 6 && c1[1] < sy + 2 && c1[1] > sy - 60;
      /* (build 91: a word at its point, or brought down to just under the HUD's top stack when its point is on it) */
      const hudTop = () => { let t = 0; const ob = document.getElementById('objective'), bx = ob && !ob.classList.contains('hide') ? ob.querySelector('.obox') : null;
        for (const el of [bx, document.getElementById('tagCount')]) { if (!el || getComputedStyle(el).display === 'none') continue; const q = el.getBoundingClientRect(); if (q.width > 0 && q.height > 0) t = Math.max(t, q.bottom); } return t; };
      const ht = hudTop();
      R.onScreen = !!c2 && Math.abs(c2[0] - innerWidth / 2) < 6 && ((c2[1] < innerHeight * 0.3 + 2 && c2[1] > innerHeight * 0.3 - 60) || (ht > 0 && w2.getBoundingClientRect().top >= ht - 1));
      R.big = !!w1 && !!w2 && parseFloat(getComputedStyle(w2).fontSize) > parseFloat(getComputedStyle(w1).fontSize);
      R.refused = kit.pop('', { screen: { sx: 0.5, sy: 0.5 } }) === false && kit.pop('Caught', {}) === false;
      await poll(() => L.children.length === 0, 40000);
      R.gone = L.children.length === 0;
      /* (build 91: a word asked over the objective's box comes down to just under it, its rise and all) */
      kit.objective('A word keeps clear of this order', { complete: false });
      await new Promise(r => setTimeout(r, 600)); await frames(2);
      kit.pop('Clear', { screen: { sx: 0.5, sy: 0.04 }, tone: 'white', secs: 20 });
      await new Promise(r => setTimeout(r, 350)); await frames(2);
      const w3 = [...L.querySelectorAll('.popW')].find(w => w.textContent === 'Clear'), bx3 = document.querySelector('#objective .obox');
      const r3 = w3 && w3.getBoundingClientRect(), rb3 = bx3 && bx3.getBoundingClientRect();
      R.clearOfHud = !!r3 && !!rb3 && rb3.height > 0 && +w3.style.opacity > 0.5 && r3.top >= rb3.bottom - 1;
      kit.objective(null, { complete: false });
      await poll(() => L.children.length === 0, 40000);
      /* (build 93: two words asked at one place never lie over each other (build 91's CAUGHT on its gold count), a word asked
         at the screen's very edge is drawn whole inside it (CAUGHT ran off the left), and a word with a key takes the place
         of the one before it (9 OF 9 was drawn on 8 OF 9)) */
      kit.pop('Over', { screen: { sx: 0.5, sy: 0.5 }, tone: 'white', secs: 20 });
      kit.pop('Under', { screen: { sx: 0.5, sy: 0.5 }, tone: 'white', secs: 20 });
      kit.pop('Edge', { screen: { sx: 0, sy: 0.62 }, tone: 'white', secs: 20 });
      const k4 = kit.pop('1 of 9', { screen: { sx: 0.5, sy: 0.8 }, tone: 'gold', big: true, secs: 20, key: 'count' });
      const k5 = kit.pop('2 of 9', { screen: { sx: 0.5, sy: 0.8 }, tone: 'gold', big: true, secs: 20, key: 'count' });
      await new Promise(r => setTimeout(r, 350)); await frames(2);
      const by = (t) => [...L.querySelectorAll('.popW')].find(w => w.textContent === t);
      const ro = by('Over') && by('Over').getBoundingClientRect(), ru = by('Under') && by('Under').getBoundingClientRect();
      R.apart = !!ro && !!ru && ro.height > 0 && (ru.top >= ro.bottom - 1 || ro.top >= ru.bottom - 1);
      const re = by('Edge') && by('Edge').getBoundingClientRect();
      R.inside = !!re && re.width > 0 && re.left >= 0 && re.right <= innerWidth;
      R.keyed = typeof k4 === 'number' && typeof k5 === 'number' && !by('1 of 9') && !!by('2 of 9');
      await poll(() => L.children.length === 0, 40000);
      R._m = { point: [Math.round(sx), Math.round(sy)], w1: c1 && c1.map(Math.round), w2: c2 && c2.map(Math.round), w3: r3 && [r3.top, r3.bottom].map(Math.round), box: rb3 && [rb3.top, rb3.bottom].map(Math.round),
               over: ro && [ro.top, ro.bottom].map(Math.round), under: ru && [ru.top, ru.bottom].map(Math.round), edge: re && [re.left, re.right].map(Math.round) };
      return R;`);
    /* v28.0 (R185, Chad, 26 Nov 2026: "The together moment on desktop, after clicking together, when the split portraits show
       up, it is broken on desktop. On mobile it is fine."): on a screen wide for its height each band is a stripe of its own
       thickness (18 % of the screen's height) with the phone's slant, the two the word's room apart at the middle, the picture
       drawn whole at twice the stripe in the band's middle; on the phone's 390 x 844 nothing of it is written and the numbers
       are the phone's as they always were. Asked with the chapter's own two pictures (asset keys: img, as the fight asks) */
    const ciLay = (tag, arg) => pCheck('cutInWide.' + tag, `
      const R = {}, C = document.getElementById('cutIn'); await frames(3);
      R.asked = kit.cutIn({ a: 'p5cutpho', b: 'p5cutzav', word: 'Together', secs: 1.6 }) === true;
      const an = () => C.getAnimations({ subtree: true }), at = () => { const A = an(); return A.length ? +A[0].currentTime : -1; };
      const imgs = () => [...C.querySelectorAll('.ciPic img')];
      R.loaded = await poll(() => imgs().length === 2 && imgs().every(i => i.naturalWidth > 0), 60000);
      R.held = await poll(() => at() >= 650, 120000); await frames(1);
      const cs = getComputedStyle(C), e = parseFloat(cs.getPropertyValue('--ciE')), wide = C.classList.contains('wide');
      const a = C.querySelector('.ciBand.a').getBoundingClientRect(), b = C.querySelector('.ciBand.b').getBoundingClientRect();
      const wp = parseFloat(getComputedStyle(C.querySelector('.ciWord')).fontSize), mid = innerHeight / 2;
      const thick = Math.min(a.height, b.height) - 2 * e, aBot = a.bottom - e, bTop = b.top + e;
      R._m = { wide, e, aH: a.height, bH: b.height, thick, aBot, bTop, wp, vw: innerWidth, vh: innerHeight };
      if (arg.wide) {
        R.wide = wide;
        R.thick = thick >= 0.16 * innerHeight;
        R.apart = aBot <= mid - 0.7 * wp && bTop >= mid + 0.7 * wp && bTop - aBot <= 1.7 * wp + 0.08 * innerHeight;
        R.onScreen = a.top + 2 * e * 0.9 >= 0 && b.bottom - 2 * e * 0.9 <= innerHeight;
        const pics = imgs().map(i => { const q = i.getBoundingClientRect(), B = i.closest('.ciBand').getBoundingClientRect();
          return { h: q.height, w: q.width, dx: (q.left + q.width / 2) - (B.left + B.width / 2), nat: i.naturalWidth / i.naturalHeight }; });
        R._pics = pics;
        R.picWhole = pics.every(q => Math.abs(q.h - 2 * thick) <= 3 && Math.abs(q.w / q.h - q.nat) < 0.02 && Math.abs(q.dx) <= 2);
      } else {
        R.notWide = !wide;
        R.phoneNumbers = cs.getPropertyValue('--ciH').trim() === Math.round(Math.max(120, Math.min(340, innerHeight * 0.24))) + 'px'
          && Math.abs(a.bottom - (mid - 7)) <= 1 && Math.abs(b.top - (mid + 7)) <= 1;
        R.covers = imgs().every(i => { const q = i.getBoundingClientRect(), B = i.closest('.ciPic').getBoundingClientRect();
          return Math.abs(q.width - B.width) <= 1 && Math.abs(q.height - B.height) <= 1; });
      }
      R.ended = await poll(() => !C.classList.contains('on'), 120000); await frames(2);
      R.gone = C.querySelectorAll('.ciPic').length === 0;
      return R;`, arg);
    await pp.setViewportSize({ width: 390, height: 844 });
    K.cutInWide = await ciLay('phone', { wide: false });
    await pp.setViewportSize({ width: 1280, height: 800 });
    K.cutInWide = await ciLay('desk', { wide: true }) && K.cutInWide;
    await pp.setViewportSize({ width: 1920, height: 1080 });
    K.cutInWide = await ciLay('wide', { wide: true }) && K.cutInWide;
    await pp.setViewportSize({ width: 390, height: 844 }); await pEval(`await frames(4); return true;`);
    K.cutInSeam = await pCheck('cutInSeam', `
      const R = {}, C = document.getElementById('cutIn');
      await frames(2);
      const pics = () => C.querySelectorAll('.ciPic').length;
      R.absentHidden = !!C && !C.classList.contains('on') && getComputedStyle(C).display === 'none' && pics() === 0;
      const pic = (col) => { const c = document.createElement('canvas'); c.width = 96; c.height = 64; const x = c.getContext('2d'); x.fillStyle = col; x.fillRect(0, 0, 96, 64); return c; };
      R.refused = kit.cutIn({}) === false;
      /* (build 93: an order is set first, so its box is there to step aside: build 91's proof read a box nobody had set,
         threw on it, and the bars' proof after it failed for want of this one's film) */
      kit.objective('The box steps aside under a cut-in', { complete: false });
      await poll(() => !!document.querySelector('#objective .obox'), 10000); await new Promise(r => setTimeout(r, 400)); await frames(2);
      const told = [], told2 = [];
      R.asked = kit.cutIn({ a: pic('#c08030'), b: pic('#7040c0'), word: 'Together', secs: 3, onDone: (o) => told.push(o) }) === true;
      /* (R128: it plays on a clock of its own, a tenth of a second a drawn frame at most: its animations held, and a page
         stalled for 1.2 s with no frame drawn moves it no more than the two frames after the stall, 0.2 s: on the wall it
         would have run 1.2 s on, most of a short cut-in, which is what a slow phone showed) */
      const an = C.getAnimations({ subtree: true });
      R.heldAnims = an.length >= 5 && an.every(a => a.playState === 'paused');
      const ct0 = an[0] ? +an[0].currentTime : NaN;
      { const s0 = performance.now(); while (performance.now() - s0 < 1200) { /* the page stalled: no frame drawn */ } }
      const w1 = performance.now(); await frames(2);
      const ct1 = an[0] ? +an[0].currentTime : NaN, since = performance.now() - w1;
      /* (24 Dec 2026: held against the wall's time SINCE the stall and one frame's tenth, not against two frames': a third or a fourth frame in the same wait was over the line, with nothing of the stall in it) */
      R.frameFloor = Number.isFinite(ct0) && Number.isFinite(ct1) && ct1 - ct0 <= since + 201 && ct1 > ct0;
      R._ci = { anims: an.length, ct0, ct1, since };
      await new Promise(r => setTimeout(r, 500)); await frames(2);
      const a = C.querySelector('.ciBand.a'), b = C.querySelector('.ciBand.b'), ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      R.shown = C.classList.contains('on') && getComputedStyle(C).display === 'block' && pics() === 2
        && !!a.querySelector('.ciPic canvas') && !!b.querySelector('.ciPic canvas');
      R.placed = ra.bottom <= innerHeight / 2 && rb.top >= innerHeight / 2 && ra.height > 100 && rb.height > 100;
      R.slanted = /polygon/.test(getComputedStyle(a.querySelector('.ciPic')).clipPath);
      R.word = C.querySelector('.ciWord').textContent === 'Together';
      /* (build 91: the objective's box steps aside while it stands, and is back after) */
      const obx = document.querySelector('#objective .obox');
      R.hudAside = document.body.classList.contains('cutin') && !!obx && getComputedStyle(obx).visibility === 'hidden';
      await poll(() => !C.classList.contains('on'), 180000); await frames(2);
      R.gone = getComputedStyle(C).display === 'none' && pics() === 0 && C.querySelector('.ciWord').textContent === '';
      R.toldEnd = told.length === 1 && !!told[0] && told[0].cut === false;
      R.hudBack = !document.body.classList.contains('cutin') && !!obx && getComputedStyle(obx).visibility !== 'hidden';
      kit.objective(null, { complete: false });
      /* (a film from play takes the words and the cut-in away on its first frame) */
      kit.pop('Caught', { screen: { sx: 0.5, sy: 0.5 }, secs: 30 });
      kit.cutIn({ a: pic('#c08030'), b: pic('#7040c0'), word: 'Together', secs: 4, onDone: (o) => told2.push(o) });
      await frames(2);
      R.bothUp = document.getElementById('popLayer').children.length === 1 && C.classList.contains('on');
      R.filmStarted = kit.film('flash') === true;
      R.cine = await poll(() => E.getState() === 'cine', 30000);
      R.filmTookThem = document.getElementById('popLayer').children.length === 0 && !C.classList.contains('on') && pics() === 0;
      R.toldCut = told2.length === 1 && !!told2[0] && told2[0].cut === true;
      R.refusedInFilm = kit.cutIn({ a: pic('#c08030') }) === false && kit.pop('X', { screen: { sx: 0.5, sy: 0.5 } }) === false;
      window.__ciFilm = true;
      return R;`);
    /* v28.0 · THE FILM'S BARS DRAWN IN (the seventy-ninth seam; Chad's R122, the Naga's summoning: "black bars top and
       bottom"). In the film the cut-in proof began: drawn in by a half, each bar is 3.5 % of the screen taller than it always
       is; given back, exactly as it always is; left drawn in when the film ends, the film's end gives them back; in play it is
       refused. Absent, a bar's height is 11 % of the screen as it always was */
    K.barsSeam = await pCheck('barsSeam', `
      const R = {}, T = document.getElementById('barTop'), B = document.getElementById('barBot');
      const vh = (el) => el.getBoundingClientRect().height / innerHeight * 100;
      /* (in the film the cut-in proof began, or in one begun here if that one has already ended on a fast box) */
      R.inFilm = window.__ciFilm === true && (E.getState() === 'cine' || (kit.film('flash') === true && await poll(() => E.getState() === 'cine', 30000)));
      R.absent11 = Math.abs(vh(T) - 11) < 0.2 && Math.abs(vh(B) - 11) < 0.2 && !T.style.getPropertyValue('--barX');
      R.drawn = kit.bars(0.5) === true; await frames(2);
      R.taller = Math.abs(vh(T) - 14.5) < 0.3 && Math.abs(vh(B) - 14.5) < 0.3;
      R.given = kit.bars(0) === true; await frames(2);
      R.back11 = Math.abs(vh(T) - 11) < 0.2 && !T.style.getPropertyValue('--barX');
      kit.bars(0.8); await frames(2);
      R.play = await poll(() => E.getState() === 'play', 180000);
      await frames(3);
      R.endGaveBack = !T.style.getPropertyValue('--barX') && !B.style.getPropertyValue('--barX');
      R.refusedInPlay = kit.bars(0.5) === false && !T.style.getPropertyValue('--barX');
      return R;`);
    K.tagPhoneRan = true;      // (answered both ways: until 2 Jan 2027 it was written only when it had failed)
  } catch (e) {
    console.log('tag phone threw', e && e.message);
    K.tagPhoneRan = false;
  }
  await pctx.close().catch(() => {});
}
await p.evaluate((parts) => { window.__tag = parts; }, tagParts).catch(() => {});
/* THE HUNDRED-AND-TWENTY-EIGHTH AND -NINTH SEAMS (v35.0, 29 Dec 2026): a chapter that says nothing has neither place, surface, cloud, shadow nor skin laid on it; a thing drawn by a better one stands in the very box, throws no dice of the chapter's, and the old one is still there, only not drawn */
{
  const qc = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true }), q = await qc.newPage(); q.on('pageerror', e => errs.push('place pageerror: ' + e.message)); K.placeAbsent = false; K.propsInTheirBox = false;
  try {
    await q.goto(PAGE + sep + 'ch=chtest', { waitUntil: 'domcontentloaded', timeout: 180000 }); await q.waitForFunction(() => window.__enc && window.__enc.stage && window.__enc.propsKit, null, { timeout: 180000 });
    const r = await q.evaluate(() => { const E = window.__enc, P = E.place(), H = E.hand(), out = { places: P.places === 0, paints: P.paints === 0, shadow: !P.who.drawn, hand: H.on === false && H.lit === false, things: E.props().things === 0 };
      const host = E.scene.children.find(o => o.isGroup || o.type === 'Group') || E.scene, real = Math.random; let n = 0; Math.random = () => { n++; return real(); }; let L; try { L = E.propsKit().put(host, [0.9, 2, 0.1], [[0, 1, -40]], 'leaf', { kind: 'panel' }); } finally { Math.random = real; }
      let lo = [9e9, 9e9, 9e9], hi = [-9e9, -9e9, -9e9]; for (const m of L) { const a = m.geometry.attributes.position; m.updateMatrix(); const e = m.matrix.elements; for (let i = 0; i < a.count; i++) { const p = [a.getX(i), a.getY(i), a.getZ(i)], w = [0, 1, 2].map(k => e[k] * p[0] + e[4 + k] * p[1] + e[8 + k] * p[2] + e[12 + k]); for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], w[k]); hi[k] = Math.max(hi[k], w[k]); } } }
      const box = { drawn: L.length > 0, dice: n === 0, wide: Math.abs(hi[0] - 0.45) < 0.02 && Math.abs(lo[0] + 0.45) < 0.02, high: Math.abs(hi[1] - 2) < 0.02 && Math.abs(lo[1]) < 0.02, deep: Math.abs((hi[2] + lo[2]) / 2 + 40) < 0.06 }; for (const m of L) m.parent.remove(m); return { out, box, lo, hi, n, P: { places: P.places, paints: P.paints, who: P.who }, H }; });
    K.placeAbsent = Object.values(r.out).every(v => v === true); K.propsInTheirBox = Object.values(r.box).every(v => v === true); if (!K.placeAbsent || !K.propsInTheirBox) console.log('place and props parts:', JSON.stringify(r));
  } catch (e) { console.log('place and props threw', e && e.message); }
  await qc.close().catch(() => {});
}
out.kit = K;

console.log(JSON.stringify(out, null, 1));
const MUST = ['bootedFixture', 'noChapterAssets', 'blockersFromChapter', 'cardShowsFixture',
              'reachesPlay', 'inReach', 'decisionOpens', 'fixtureWords', 'cutscenePlays',
              'reachesOutcome', 'fixtureTeaching', 'swapsBack', 'aliveAfterSwap'];
for (const k of MUST) if (out[k] !== true) errs.push(`ERR fixture promise broken: ${k}`);
if (out.conductOnCard !== true) errs.push('ERR fixture promise broken: conductOnCard');
for (const [k, v] of Object.entries(out.kit || {})) if (v !== true) errs.push(`ERR play kit promise broken: ${k}`);
/* (2 Jan 2027: A QUESTION THAT WAS NEVER ASKED IS A NO. A copy of this test that had lost a hundred and seventy of its lines, twenty questions with them, ran for two hours of one night and was believed; what it did say was wrong because of what it had lost. Whoever adds a question raises the number; one that stands in this text and got no answer is named) */
const ASKS = 605, TEXT = fs.readFileSync(new URL(import.meta.url), 'utf8'), WRITTEN = new Set([...TEXT.matchAll(/^\s*(K|out)\.(\w+) =/gm)].map(m => m[1] + '.' + m[2]));
if (WRITTEN.size < ASKS) errs.push(`ERR this copy of the test asks ${WRITTEN.size} questions, not ${ASKS}: it has lost some of its lines`);
for (const q of WRITTEN) { const [w, n] = q.split('.'); if (!((w === 'K' ? K : out)[n] !== undefined || (w === 'out' && INPAGE[n] !== undefined))) errs.push(`ERR never answered: ${q}`); }
console.log('errors:', errs.length ? errs : 'none');
await b.close();
if (errs.length) process.exit(1);
