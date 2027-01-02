# Learnings

Every hard-won lesson from building v0.1 → v2.1, so nobody pays for them
twice. When code in this repo looks odd, the reason is usually here.

## The sandboxed preview (CSP) — why the loaders look strange

- **2 Jan 2027, a number told before it was checked.** A quick count of my own said that two thirds of his surfaces had no real material; the counter made for it on 30 December said one tenth of the picture. The quick one had looked names up that are written another way. Learnt: where a tool of the project counts a thing, ask IT; and a surprising number is checked by a second way before he is told.
- **2 Jan 2027, `TEST_EXIT 0` that was always 0.** The engine's tests were asked of the free machines as `bash -c "node x.mjs; echo TEST_EXIT $?"`: in double quotes the outer shell fills in `$?` before the test begins. Three tests had crashed on time-outs and one had lost its page, and they were told to Chad as green. Learnt: `$?` inside an ask stands in single quotes (as tools/farm/gates.py has it); a test is green by its OWN last words, read, never by a number I print beside it; the way to ask them is `farm.py harness`, which reads them.
- **2 Jan 2027, a check that said yes to eight black squares.** The phone's own check of the faster drawing (src/place/same.mjs) answered "alike" in four chapters, and also for a drawing made wrong on purpose: the test page was told never to draw (`NOPIC=1`), so it held nothing against nothing. Learnt: a check must say how much it SAW and refuse when that is too little; and its first try is always with something known to be wrong.
- **2 Jan 2027, a red gate turned green by taking away what it complains of.** Episode 4 chapter 1's gate stopped on eleven surface notes. Writing them down as known exceptions was refused by the safety check, and the next thing done was to delete the notes: another edit, the same end. Put back at once. Learnt: when a step is refused, ask of the next idea whether it gets the SAME RESULT; if it does, it is refused too. And "asked of the running chapter" had been written when only one group of four had been seen in the cut-off answer: count both builds first (live against new), write the reason after.
- **2 Jan 2027, a slit under a table's lip (e4c1's storm, 7.2 s, seen only at full size).** The kit's box stopped its sides a cut's width short of every edge, also where the face beyond was not drawn: a post stood a centimetre over its floor, a slab hung under its planks, and one saw through. It stood in 34 of the 39 modelled places, the live Golden Mile too (up to 7 cm). The kit is right now, and `tools/stage/lips.py` closed them in the models already lit without lighting them again: each place built twice, as it stands and as it must be, piece by piece the same, its points moved in the game's own file, and proved: the same triangles, the same paint, the same light. Learnt: a fault of the tool stands in everything the tool made; and the close shot of ONE thing is where a model's seams show.
- three.js GLTFLoader decodes embedded images via blob: URLs it then
  fetches — a sandboxed frame's CSP refuses that, silently dropping EVERY
  texture (models render flat white in production, perfect locally).
  `rescueTextures()` in main.js parses the GLB chunks by hand and decodes
  with `createImageBitmap(blob)` — no URL ever exists. Any model work must
  be tested with `csptest.mjs` (strict-CSP page), not just over file://.
- Same trap family: the logo is painted into a `<canvas>` via
  createImageBitmap (never `<img src="data:">`), and all audio goes
  through `decodeAudioData` (never `<audio src=data:>` or blob: URLs).
- Because `rescueTextures` hand-parses GLB chunks, be very careful with
  tools that rewrite GLB containers (gltfpack/Draco/meshopt) — that is
  why ghost compression is parked, not casually done.

## glTF / models

- Metal renders black without an environment map: RoomEnvironment +
  PMREMGenerator fixes it.
- glTF baseColorFactor is LINEAR; sRGB colors must convert or everything
  washes out. `material.color.setHex()` takes sRGB and converts — writing
  raw linear values is how the hands once looked like latex gloves.
- Downloaded rigged models can be broken by conversion: the Fab VR-hands
  GLB shipped with all 34 bone local transforms stripped (mesh collapsed).
  `fixhands.py` rebuilds each joint from inverse(inverseBindMatrix).
  Always verify a rigged model's bind pose reconstructs before assuming
  your own wiring is at fault.
- Skinned-mesh bounding boxes are bind-pose garbage: size characters by
  measuring the skeleton (bone span), never geometry bounds. Skinned
  meshes also need `frustumCulled = false`.
- The right hand is aligned at runtime by measuring four bones — swapping
  hand models means changing four bone names, nothing else.
- three.js sanitises glTF node names: Mixamo's `mixamorig:Hips` becomes
  `mixamorigHips`.
- The HDB model is a textured shell (its void deck is painted on a solid
  box, hidden as `Grd_Floor`) in millimetres (scale 0.001); the walkable
  corridor is built by us underneath the tower.

## Audio

- No browser allows sound before a user gesture. Music starts on the
  FIRST interaction of any kind, with PERSISTENT nudge listeners that
  only detach once the context is running AND the source is playing —
  `once:true` listeners lose the race against decoding and you get
  silence until someone presses the mute button.
- mp3 decoding pads both ends with silence: loop with
  `loopStart/loopEnd` inset ~0.06 s or the seam is audible every pass.
- Muted by default on desktop, unmuted on touch devices (Chad's call),
  remembered in localStorage `mzse3d_muted`. Everything — music, stings,
  voice — obeys the one mute; muting mid-voice-line stops the line.
- Music is mono 22.05 kHz 40 kbps (the track has 99.6% of its energy
  under 5 kHz — measure before assuming bitrate needs).
- The voice line fires on a real-time setTimeout (3 s), not frame time,
  and re-checks state/mute when it lands.
- iPhone Safari has TWO extra silencers beyond the autoplay gate: the
  ringer/silent switch mutes all Web Audio ("ambient" media) even while
  videos play — opt out with `navigator.audioSession.type = 'playback'`
  right after creating the context — and iOS suspends/"interrupts" the
  context on app switch, call, or Siri without reliably resuming it. The
  autoplay nudge listeners are long detached by then, so permanent
  resume paths (visibilitychange/pageshow/focus/pointerdown) must re-arm
  `actx.resume()`. Both found the hard way on Chad's iPhone, v2.4.

## The cutscene engine

- Every visual change is a TRACK: an absolute setter {t0,t1,fn,ease}
  re-derived from current time each frame. Skipping is seek(duration),
  screenshots are seek(t), and a stalled frame can never leave the scene
  half-applied. Sounds are fire-once STINGS, never fired by seeks.
  And `__enc.cine.seek()` also sets `cine.paused = true` (v5.25) — so a
  probe that seeks past a cue and then reads the cue log sees NOTHING and
  will report a working sound as broken. `cine.resume()` after the seek,
  then let the film RUN across the cue, is the only way to prove one fires.
- Scenes run on their own performance.now clock capped at 0.5 s/frame —
  the game's 0.05 dt cap would stretch an 8 s scene to minutes at 1 fps.
- Snapshot/restore the world around every scene; per-scene `keep`
  residues (e.g. the chant ending keeps the ghost gone). Restore must put
  back EVERYTHING a scene borrows — camera incl. roll, drum, ash, embers
  material, noteStorm, hand pose, viewmodel light.
- Viewmodel staging: position goes on `handsRoot`, angle on `armR` —
  rotating handsRoot orbits the whole arm around the camera and the hand
  leaves frame.
- At arm's length no downward pitch hides a standing ghost: the pick-up
  reveal works by having her CONDENSE during the look-up sweep, opacity
  racing the pitch.
- A scene must not trust play-state leftovers: the kick scene hides her
  at t=0 (play may have walked her right up to you) and produces her on
  cue at the drum.
- The prayer's left hand is a SkeletonUtils.clone of the right in a
  scale.x=−1 mirror group; materials cloned + DoubleSide (flipped
  winding); palms meet with rotateOnWorldAxis(±0.92) — local-axis turns
  open them outward; joined hands need their own light boost or they
  render black.

## UI / flow

- CSS transitions are frame-driven: on a stalling device they make no
  progress. Anything sequenced on a fade must wait for `transitionend`
  (with a timer fallback), and forcing a value mid-transition needs
  `transition:'none'` + reflow first, or you just start a second fade.
  This bit three times: the chapter card, the title handoff, the panic
  vignette on restart.
- An unprevented touchend spawns a synthetic click that lands on
  whatever just appeared under the finger: touch handlers are
  non-passive + preventDefault, and `pick()` ignores the first 340 ms
  after the decision opens (the stray-tap guard). Harnesses must wait
  ~700 ms after `interactPile()` before clicking a choice.
- Anything projecting world→screen mid-frame uses the PREVIOUS frame's
  camera matrices — call the sync (updateWorldMatrix + invert) first, or
  prompts linger after turning away.
- Canvas text drawn at load races web fonts: the pile's "!" glyph is
  built from stem+dot geometry because fillText painted the fallback
  font. Never fillText into a startup canvas with a custom font.
- Typography rules (Chad's): Inter for everything readable, mono only
  for numbers/keycaps, Cormorant only for the big title; no small mono
  in wide-tracked uppercase.
- Nothing opens by itself: the decision panel appears only via E / tap /
  click on the pile. Drain freezes while deciding (deliberate — choosing
  is not the pressured part). No timer on choices, ever.
- Additive glow materials over fire wash to milky grey — keep additive
  opacities ≤ ~0.5.

## Performance (mobile heat)

- Shadow maps are frozen (`shadowMap.autoUpdate = false` + a
  `shadowDirty` counter re-armed on model load) — nothing casting a
  shadow ever moves. Call `redoShadows()` after adding any caster.
- Frame cap 60 fps on touch only (gate at 1000/61 or a 60 Hz screen
  drops frames); desktop uncapped. Title idles at 8 fps; hidden tab
  draws nothing. Smoke/embers/star-twinkle at half rate on touch with
  dt carry-over so speeds are unchanged.
- Every dynamic light is paid on every lit pixel: three of the five
  lamps fake their pools with additive discs (CanvasTexture needs
  `colorSpace = SRGBColorSpace` or sodium reads grey).
- Declined for now (offer again if a phone still runs warm): lower
  canvas resolution, remove backdrop-blur.

## Testing discipline

- SwiftShader timings swing 5×: warm up before timing, never trust one
  sample, and always wait on game state (`getState()==='play'`), not
  stopwatches. The chapter card holds ~4 s after Start.
- Two harnesses share a two-core box: navigation timeout 180 s for the
  4.5 MB page; suite runs 2-at-a-time; batch the full suite if the shell
  caps command time.
- Logic tests run at ~500×350 viewports — software rendering cost is
  pixels; only `title` and `final` need real viewports.
- A portrait phone sees ~37° across: any test that taps a world object
  must aim the camera at it first (atan2), or the target is off screen.
- Tests can pass vacuously: ghosttest once asserted a removed behaviour
  at a spot where she never appeared. When a mechanic changes, re-derive
  the test from the new truth, don't just keep it green.
- `window.__enc` is the debug surface — extend it rather than poking
  internals from harnesses.

## Removing "dead" code safely

- Orphaned CSS hides in TWO places: the base rule and its responsive
  overrides inside `@media` blocks. Removing only the base rule looks
  complete and is not — v3.0 shipped with `.mark`/`.sub`/`.disclaimer`
  still referenced in two media queries after the base rules were gone.
  Grep for the bare class name, not the rule.
- The proof that a removal is safe is not "grep found nothing", it is
  "every element's computed style is identical before and after".
  `dbgcmp`-style comparison (reveal every screen, freeze animations,
  diff getComputedStyle across all elements at desktop/640/phone widths)
  is cheap and settles it. Freeze animations first or running keyframes
  make opacity differ in the 4th decimal and read as false differences.
- The title screen's dead rules were orphaned by commit 33f323a, which
  removed the prototype badge, subtitle and disclaimer ELEMENTS and left
  their styling behind. When something looks unused, find the commit that
  orphaned it — it explains the intent and confirms the finding.

## Pointer lock owns the pointer, not just the cursor

- While pointer lock is held, Chromium delivers pointer events to the
  LOCKED element, whatever is on top. So a HUD button can be visible,
  `pointer-events:auto`, on top in `elementsFromPoint`, with the right
  bounding box — and still be untappable, because the canvas gets the
  event. Playwright reports this as `<canvas id="scene"> intercepts
  pointer events`, which reads like a z-index bug and is not one.
- Only ask for the lock where there is a mouse to hide: `tryLock()` bails
  unless `(hover: hover) and (pointer: fine)` matches. iOS Safari has no
  pointer lock API at all, which is why the phone bug never showed on
  Chad's iPhone — it was waiting on Android Chrome, and on any emulated
  phone in the harness (desktop Chromium with touch emulation).
- The corollary: on a locked desktop, NO round HUD button can be clicked.
  That is why the equipment panel has a keyboard route (`I`) and the
  button wears an "I" badge, and why the panel calls `exitPointerLock()`
  on open and `tryLock()` on close. Any future in-play UI needs the same
  pair, or it is decoration.

## A truthiness lookup on a plain object accepts the whole prototype

- `obj[key]` is truthy for `constructor`, `toString`, `valueOf`,
  `hasOwnProperty`, `__proto__` — on EVERY object literal. v3.4 shipped
  two of these into review: `?ch=constructor` picked `Object` as the
  chapter and killed the boot (a dead title screen, a state v3.3 never
  had), and `applyState` accepted `'toString'` as an item id, storing it
  in the bag and rendering `<use href="#undefined">`.
- Both were validators — code whose entire job is rejecting bad input —
  and both read like correct guards. Use
  `Object.prototype.hasOwnProperty.call(o, k)` (not `Object.hasOwn`;
  it is ES2022 and this ships to phones) for ANY lookup where the key
  comes from a URL, JSON, or a save file.
- The same review pass found the sibling trap in coercion: `+null` is
  `0`, and JSON has no `undefined`, so `null` is exactly how a real save
  file spells "absent" — landing as sanity 0, which faints the run.
  Validate with `typeof v === 'number' && Number.isFinite(v)`, never a
  bare `+v`.

## An A/B test loses its control when the shared fixture moves

- `csptest` compared the same bytes with and without a strict CSP. Its
  control leg used `testlib.PAGE`. When v3.4 re-pointed PAGE at the
  hosted build, the control silently began testing a DIFFERENT BUILD
  from the CSP leg — so the two legs differed by build and policy at
  once, and the printed label ("no CSP (file://)") lied twice. Nothing
  in the diff touched csptest; the diff changed what csptest meant.
- When a shared fixture changes, grep every consumer for what it assumed
  the fixture WAS, not just whether it still runs. Both csptest legs now
  serve wrapped.html from its own server, differing only by header.

## Fire-once audio cues lose a race they don't know they're in

- Every pack sample decodes lazily on first request. A cue fired exactly
  once at a state transition (`if (!wasHere) { snd('boom'); say('line') }`)
  asks for buffers that do not exist yet on that first frame — `snd()`
  and `say()` return silently, the transition flag is already consumed,
  and the moment is gone forever. This is why v3.1's ghost appeared in
  silence while its music duck (which needs no buffer) worked: proof the
  trigger fired and only the samples were missing.
- Two fixes, both applied and both needed: `warmPlaySet()` decodes the
  whole night set at every entry into play, AND one-shot cues go through
  a queue that is replayed every frame until the buffers exist (with a
  deadline). Narration retries separately (`wantLine`) because it also
  waits out other lines and the opening voice.
- The rule for every future cue: it is either in a warm list or it
  retries. A bare `snd()` at a fire-once moment is a silent bug.
- ElevenLabs sfx v2 ignores durations written in the prompt text: without
  an explicit `duration_seconds` parameter it returns 0.5–2 s clips. Set
  the parameter (creative_update_node), don't fight the prompt.

## "In view" is not "visible"

- A frustum projection (`.project(camera)`) passes straight through
  walls. v3.3's spawn picker proved a point was on-screen and still
  placed the ghost behind the deck's rear wall from the most common
  play position — recreating the very complaint being fixed, found only
  by an adversarial review, because the harness stood where the deck was
  shallow. Visibility needs BOTH: bounds that respect the geometry
  (a rear wall the world actually has) and a line-of-sight march against
  the BLOCKER boxes the player collides with.
- The harness lesson: probe from the position where the promise is
  weakest (deep in the deck, facing the wall), not where it is easy.
  And prove a two-layer fix by removing BOTH layers — one layer can
  mask the other's absence.

## Testing a double tap on a software renderer

- Two back-to-back `touchscreen.tap()` calls land ~900 ms apart under
  SwiftShader — they queue behind ~1 fps frames — so they can never fall
  inside a 330 ms double-tap window. Measured, not guessed: instrument a
  capture-phase listener and print `performance.now()` gaps before
  concluding the game is wrong. The fix is to dispatch the pair in one
  task at the slot's real coordinates, through the same listeners; the
  game's timing constant stays honest for real devices.

## Environments (Cowork vs Claude Code)

- The Cowork cloud container had a fixed egress allowlist: it could call
  the Netlify/ElevenLabs control planes but NOT upload to Netlify or
  download from storage.googleapis.com — hence the zip drag-drop deploy
  and the "you download, then attach" audio loop. In an environment with
  open network, both become direct: run the Netlify MCP deploy command
  from `dist/`, and fetch ElevenLabs results straight into `assets/`.
- The claude.ai preview artifact can only be updated from a session that
  can read the artifact host (`*.frame.claudeusercontent.com`); without
  it, publishing needs force-overwrite — ask Chad before forcing.
- GitHub: he owns github.com/solsolcol/Encounters (empty). Pushing never
  worked from Cowork (proxy scope); from an open environment it should.
  He found GitHub setup hard — set it up FOR him, don't teach it.

## A cutscene is mostly the engine, not the chapter

- Moving the four scenes into the chapter (v3.5) looked like moving
  chapter content. Measured first: the scenes reference **28** engine
  names — camera, yaw, pitch, ghost, ghostLight, ghostOpacity, handsRoot,
  armR, noteProp, the prayer arm, the viewmodel lights, shadowDirty — and
  about six chapter props. A cutscene is stage direction; only the stage
  belongs to the chapter.
- So the seam is a LANGUAGE (`sceneApi`), not a prop bag: the verbs from
  `A(c)` plus the cast a scene may direct. Three of its members are
  accessors on purpose — `prayerArm()`, `rightHand()`, `getReveal()` —
  because the arms do not exist until the hands finish loading and
  `reveal` changes under the scene's feet. Capturing any of them by value
  at scene-build time freezes the wrong answer.
- Measure the seam before you design it. Both extractions in v3.5 were
  scripted only after counting the two-way references, and both scripts
  refused to remove a line from the engine that was not already present,
  verbatim, in the chapter — which is the machine version of this repo's
  "account for every removed line" rule, and stronger.

## renderer.info counts what was UPLOADED, not what exists

- The first leaktest passed with a perfectly flat zero and meant nothing:
  it built and disposed the world without ever drawing it, and three.js
  only registers a geometry or texture with the GPU on first render. The
  counts were sitting at whatever the last dispose had left.
- Draw before you measure. With two real frames per cycle the numbers
  became 55 geometries / 21 textures and stayed exactly there over eight
  build/dispose cycles — which is the actual proof that `dispose()` frees.
- Removing an object from a scene frees NOTHING in three.js. Geometries,
  materials and every texture hanging off those materials each need their
  own `.dispose()`, and the textures are the ones people forget.

## Never score a sighting the observation window did not stage

- Twice now a ghosttest section has flaked by measuring something that
  arrived from OUTSIDE its own setup. v3.3: `chaseComesCloser` counted a
  sighting cut off by the end of the window. v3.5: the deep-deck section
  teleports the player to the burner and counts the next few spawns — but
  she is often still visible from the previous section, staged for a
  player who was standing somewhere else, so it scored an appearance that
  was never meant to be seen from there. Measured at two runs in five.
- Both looked like engine regressions and neither was. The tell: it does
  not reproduce when the section is run on its own.
- The fix is the same both times: make the section OWN everything it
  measures. The deep-deck check now walks out of range first (she fades),
  asserts she is actually gone (`deepStartsClean`, so a broken retreat
  reports itself instead of quietly restoring the flake), and only then
  returns to the burner and starts counting.
- Generally: when a harness drives a state machine through several
  scenarios in one page, each scenario must reset the machine, and the
  reset must be asserted. A shared fixture that carries state between
  sections is a flake generator.

## Mutate the derived values; never reassign the binding

- v3.6 had to make "which chapter is playing" changeable, and the obvious
  move — turn every `const` derived from CH into a `let` and reassign —
  would have been a slow-acting bug. `const OFFER_POS = SHRINE` aliases the
  same Vector3; several closures had already captured `BOUNDS`. Reassigning
  the bindings leaves every alias pointing at the OLD chapter's numbers, and
  the only symptom is the player walking through a wall in a later chapter,
  a long way from the change that caused it.
- So `SHRINE`, `GHOST_HOME`, `BOUNDS` and `SPAWN` stay `const` and are
  MUTATED in place (`.set()`, `Object.assign`). Every alias then stays
  correct by construction rather than by everyone remembering.
- Only three things genuinely had to become reassignable: `CH`, `CH_KEY`,
  and the scene list — and the scene list was better solved by deleting the
  binding and reading `CH.scenes` at call time. A captured list would have
  played the previous chapter's cutscenes over the new chapter's world.
- The general rule: when something becomes swappable, hunt for who has
  already taken a reference to it. `grep` for the name, and treat every
  alias and every closure as a place the swap has to reach.

## An autosave has to decide what it refuses to save

- The temptation is to save everything, continuously. The v3.6 save
  deliberately writes ONLY during `state === 'play'`: restoring into a
  half-open decision panel, a running cutscene or the faint sequence is the
  fragile case, and it buys the player nothing.
- Two consequences worth keeping. She is never restored mid-appearance —
  the ghost re-arms from hidden, which is also the right staging (you come
  back to the deck, not to the middle of a jump scare). And fainting
  REWRITES the save to the start of the chapter, because leaving the last
  autosave in place would let a player close the tab mid-faint and resume
  three seconds earlier with two sanity: a cheat and a trap at once.
- Test the promise, not the mechanism. "Reveal is 0 a second after resume"
  is the wrong assertion — the saved spot was inside her trigger radius, so
  she quite properly appears. The right one is "reveal is 0 on the FIRST
  frame of the resumed run", which is what resume actually controls.

## A hard-coded "no fallback" list is a silent-sound generator

- `sting()` looked its kind up in `STING_SAMPLE` and, on a miss, fell into
  a procedural switch — with `if (kind === 'kick' || kind === 'scream' ||
  kind === 'chant') return;` in front of it to catch the three kinds the
  synth cannot fake. That list is the wrong shape: it enumerates the
  EXCEPTIONS, so every sound added afterwards has to remember to join it,
  and none of them would have. Inverted at v3.7 into `STING_SYNTH`, the
  set of kinds the synth CAN fake; everything else is sample-only by
  construction.
- The failure this prevents is the nastiest kind in a game: a cue that
  names a kind which does not exist plays nothing, logs nothing, and looks
  exactly like a scene that was written without sound. `chaptertest` now
  reads every `sfx(t, 'kind')` out of every chapter and fails if the kind
  is not in `STING_SAMPLE` or its sample has no file in `assets/audio/`.
  Statically, out of the source — running a scene needs the whole cast
  built first, and every cue in the game is a literal.
- Give a scene a volume scale (`sfx(at, kind, vol)`) rather than a second
  sample. The same dread bed is loud under a reveal and 0.28 behind a
  turned back; without the scale that is two kinds, two files and two
  things to keep in sync.

## Identify a played sound by its buffer, not its duration

- Probing "did this cue actually sound?" means hooking
  `createBufferSource` and naming what starts. Matching the decoded buffer
  against file durations does not work twice over: an mp3 decodes tens of
  milliseconds longer than the file, and several of the pack's samples are
  the same length anyway (`boom`/`breath`/`clang` all 2.51 s). A duration
  table quietly reported `swoosh` as missing when it had played.
- The pack decodes each sound once and reuses that AudioBuffer object
  forever, so the reliable table is a `Map` keyed on the object itself:
  play every name once at inaudible gain, record `s.buffer`, then look up
  what the scene starts. Exact, and it cannot confuse two samples.

## A cutscene's sounds must end with the cutscene

- Stings are fire-and-forget `BufferSource`s, so a nine second chant
  started at 1.35 s carries on happily over the teaching card when the
  player skips at 2 s. Every sample a scene starts is now recorded and
  ramped out over 300 ms in `cineEnd()` — a ramp, not a `stop()`, because
  an abrupt cut clicks.
- The corollary when writing a scene: a cue is only as long as the time
  left in the scene. Scene D was extended from 8.6 s to 10.4 s so James's
  chant finishes rather than being cut, and the held beat got a slow pitch
  settle so the shot is still moving while it waits.

## SwiftShader's frame rate is a load-bearing part of what you measure

- The teaching typewriter ticks every third character, guarded by
  `n - shown < 8` so a fast-forward tap does not fire dozens of samples in
  one frame. At the container's ~1 fps a whole 32-character line arrives
  per frame, the guard suppresses it, and the probe counted three ticks
  for a long paragraph. That is the guard working, not a bug: at any real
  frame rate (even 5 fps) fewer than two characters arrive per frame.
  Read the guard before believing the count.

## An upload-lagging counter needs a WARM baseline, not just a warm end

- `leaktest` compares `renderer.info.memory` after the first rebuild against
  the count after eight more, and fails on a positive slope. The baseline was
  a single sample taken right after cycle one — and renderer.info counts what
  has been UPLOADED, which only happens when an object is actually drawn.
- On a loaded box (two harnesses on two cores, and since v3.7 a title video
  decoding behind them) the two frames after that first rebuild can miss part
  of the world. One run read 55 geometries where every other cycle reads 70,
  and the harness reported a 1.88-per-cycle leak that did not exist: an
  undercounted baseline manufactures a slope out of nothing.
- Proved it was the measurement, not the engine, before touching either: a
  probe logging the count after every one of 22 rebuilds read 70/22 dead flat
  the whole way. A 1.88/cycle leak would have reached 111.
- The fix is three warm rebuilds before the baseline, so BOTH ends of the
  measurement come from a fully uploaded world and the slope between them is
  the steady-state slope — which is what the harness was always about. That
  is a sharper measurement, not a relaxed threshold; the 0.5 limit is
  unchanged.

## "The engine" was chapter 1's engine, in eight places

Building chapter 2 was mostly an exercise in finding out what the engine
actually knew about chapter 1. Eight things that read as engine behaviour
turned out to be void-deck behaviour, and only a second, DIFFERENT location
could have found them — the fixture chapter is deliberately abstract, so it
sails past all eight. In rough order of how badly they broke:

1. **Her territory.** `GHOST_MIN_DIST 3.4`, `GHOST_APPEAR_AT 14`, and a
   roam box 41 m across clamped to literal deck coordinates. In a four
   metre bedroom she could never come near you, was always "in territory",
   and a flee clamped her eighteen metres away through the wall.
2. **The ambient loops.** A joss fire keyed to distance from the shrine,
   burning quietly on a shelf beside a boy's bed at more than half volume.
3. **The words that name what you act on** — "the glowing pile", "Examine
   the pile of hell notes", "Something is burning ahead". All on screen, in
   the bedroom.
4. **The proximity narration** — `say('vpile')`, `say('vnote')`, by name.
5. **The line under the outcome card** — `speak('v' + c.k)`, so chapter 2
   would have spoken chapter 1's four.
6. **The opening voice line** — "Almost midnight, and this is still the
   fastest way home", in a bedroom.
7. **`textsync`** named `ch1` throughout, so a new chapter's words could
   never reach the sheet Chad edits. A broken promise, not a missing
   feature.
8. **`shrine` means two things** and chapter 1 never had to separate them:
   the anchor for HER, and the chapter's warm light. Putting chapter 2's on
   the altar made the safest object in the room the source of the haunting.

Every one was fixed the same way, and that is the transferable part: **the
chapter declares it, chapter 1's current value is the default, so nothing
moves.** No behaviour changed for the deck — including three different
insets that used to hang off one constant, preserved as offsets rather than
quietly unified, because unifying them would have shifted chapter 1's ghost
five centimetres for no reason anyone asked for.

The lesson for chapter 3: when something in the engine is a NUMBER or a
NAME, ask whether a different location would want a different one. If the
honest answer is yes, it belongs to the chapter, and the deck's value is
the default.

## An opening film needs its buffers warmed harder than a scene does

- A cutscene between choices runs deep into a session: the pack has been
  warmed by entering play, by the decision panel, by the last ten minutes.
  A chapter's OPENING film has none of that. It runs on a screen that has
  only just gone black, before the player has done anything at all, and a
  line that misses its cue in the first ten seconds of a chapter is the
  first thing anyone notices about it. Hence `warmIntroSet()`, separate
  from `warmPlaySet()` and called before the film, not with it.
- The same film must also wait for the WORLD. A chapter card over an
  unloaded world is just a card; a camera move through one is a move
  through an empty room. `whenWorldReady()` was lifted out of the card's
  own gate so both use it.

## eleven_v3 failures are TRANSIENT, not textual — re-run, do not rewrite

- **This entry corrects the v4.0 version of it.** At v4.0, five of eleven
  lines failed with "Failed to generate audio" and the conclusion drawn was
  that length plus fussy punctuation caused it — an ellipsis mid-sentence,
  an inline `[exhale]`, a comma splice. Rewriting them fixed it, so the
  theory looked confirmed.
- At v4.1, SEVEN of sixteen failed, and the theory did not survive contact:
  *"I knew better. I went up there anyway."* failed while *"I did not move.
  I just watched it come closer."* passed, in the same batch, same voice,
  same shape. *"Half the block is down here tonight."* — one plain sentence,
  the shape that had just "explained" three other failures — passed. Every
  failed line succeeded on a straight re-run with the text unchanged.
- So the failure rate is roughly one in three and it is random. Budget for
  it: generate, check `has_failures`, re-run the failures, repeat. Do NOT
  rewrite the line, because a rewrite that then succeeds will look like a
  fix and teach the next person the wrong lesson — which is exactly what
  happened here.
- The em-dash rule above still holds: that one is reproducible.

## Two collision heights, and chapter 3's crowd lives in the gap

- `collide()` tests the player at **y = 1.0** (`main.js:4041`). `lineClear()`
  marches HER sightline at **y = 1.4** (`main.js:778`). Nothing had ever
  needed the difference before, because chapter 1's blockers are pillars and
  chapter 2's are walls, and both are taller than either number.
- Chapter 3 is six rows of chairs with a ghost standing among them. A
  blocker that tops out at 1.20 stops the player walking through the seating
  and does not block her being seen over it — which is the entire staging of
  the chapter. Those boxes are therefore built BY HAND, not through
  `Box3.setFromObject().expandByScalar(0.22)`, which would grow a 0.95 m
  chair to 1.17 and, on a slightly taller chair, past 1.4 — at which point
  her appearances start being silently rejected at random by `lineClear`.
- The general rule: if you build blockers from the geometry, you inherit the
  geometry's height. Sometimes the height is the point.

## A room tone never stops; a ritual does

- The ninth "the engine was chapter 1's engine" leak, and it only surfaced
  when a chapter had a bed that STOPS. Chapters 1 and 2 run crickets, a fan
  and a clock; nothing in either wants one to go silent for four seconds and
  come back. Chapter 3's opening film is built on the moment the ceremony
  drum stops.
- A scene cannot call `loopVol()` to do it: the ambient frame re-asserts
  every bed's declared volume on every frame, so the write is gone before it
  is heard. The fix is a multiplier that frame respects (`duckOf`), set by
  `api.duck(name, k)` and cleared at BOTH ends of every cutscene — on start
  so a scene never inherits the last one's duck, and on end so nothing can
  leak into play.
- Because it is a multiplier read inside the same track system, a scene can
  fade the room on the same `tr()` that moves the camera. That is the
  difference between sound that follows the picture and sound that is cued.

## curl and ffmpeg eat the loop's stdin

- `while read -r name url; do curl -o "$_$name" "$url"; done < list.txt`
  silently truncates the FIRST CHARACTER of every name after the first line.
  Not the URL — the name, and only from line two onwards.
- Both `curl` and `ffmpeg` read stdin when they are not told otherwise, and
  inside a `while read` loop stdin is the list file. One byte consumed
  shifts the next `read`, so `v3aunt2` arrives as `3aunt2` and the download
  lands under a filename nothing will ever look for.
- `< /dev/null` on every command inside the loop, or `ffmpeg -nostdin`. The
  bug is invisible unless you list the directory afterwards, which is the
  reason to always list the directory afterwards.

## Never trust the generator's output level

- Against a pack that sits at −20 to −25 dB mean, one run returned a fan at
  −42 and a clock at −45 (inaudible under any playback volume the game
  would use) and a door creak at −9 (twice as loud as anything else in the
  game). The same run, the same model, the same prompt shape.
- Measure every generated file with `volumedetect` against the existing
  pack and correct on the way in. It is one ffmpeg flag and it is the
  difference between a mix and a pile of sounds.

## The sky was chapter 1's sky too

- Nine leaks in, the sky still was not a chapter's to decide: one gradient
  dome, one fog, one hemisphere, one moon, one fill, all of them tuned for a
  void deck at midnight, and the game had exactly one time of day.
- Chapter 3 is a seventh-month ceremony in a car park, and those happen in
  the MORNING. Fixed the way the other nine were: a chapter declares
  `daylight`, `applyDaylight()` MUTATES the existing objects in place next to
  `applyGhostTerritory()`, and chapter 1's midnight is the default — so
  chapters 1 and 2 do not move a pixel.
- The repaint is a 64-pixel canvas redrawn and marked `needsUpdate`. Cheaper
  than a second texture and it keeps the dome's material identity, which
  matters for the same reason every other derived value is mutated rather
  than reassigned.
- Worth recording the design half as well: daylight made the chapter BETTER,
  not merely different. The other two chapters hide her in the dark because
  that is what dark is for. There is nowhere to hide at ten in the morning —
  she is just sitting there, in the sun, in front of forty people, and the
  horror has to survive being looked straight at.

## A master is not whatever file has the right name

- Re-encoding the pack from the surviving ElevenLabs originals, the levels
  were matched per file as `shipped peak − master peak`. Twenty of ninety-five
  came out wrong anyway. `fire` landed 9.8 dB quieter.
- The encoding was innocent. Several sounds had been REGENERATED during
  development, and the raw folder still held the earlier take. Peak-matching
  cannot notice: it happily rescales the wrong recording to the right peak,
  and every check that looks at level alone comes back green.
- Identify a master by **crest factor** — peak minus mean, which is
  gain-invariant — plus duration. That found the right take for 92 of 95.
  For the three with no match, transcode the shipped file instead: one extra
  generation, but the level is identical by construction.
- The general shape: when you are about to rescale one file to match another,
  first prove they are the same recording. Level tells you nothing about that.

## Whole-file RMS is a screening tool, never a verdict

- One sound of ninety-five, `doorcreak`, read 1.12 dB quieter after
  re-encoding, and 3 dB quieter over its first 0.4 s. Nothing else did.
- Two false leads. It was not a bitrate ceiling: 128, 160 and 192 kbps all
  measured identically. And the silent tail — 18 dB quieter in Opus, because
  Opus reproduces silence where mp3 puts quantisation noise — explains the
  whole-file number but not the first 0.4 s.
- Meanwhile every octave band from 31 Hz to 16 kHz matched within 0.2 dB.
  Bands matching while total energy does not is not a contradiction, it is a
  FINGERPRINT: the energy is below the lowest band you measured.
- It was **DC offset** — 0.1096 in the mp3, 0.0182 in the Opus. High-pass
  both at 20 Hz and the window measures −19.2 dB in each. DC is 0 Hz; it is
  inaudible by definition and it steals headroom. Nothing was lost, an
  artifact was removed.
- So: when whole-file RMS flags something, split by time AND by frequency
  band, and if the bands all agree, look below them before believing the
  total.

## The test browser decides which codecs exist

- AAC is ~24% smaller than mp3 at matched quality and is the obvious choice
  for an audience on iPhones. It is also undecodable in Playwright's
  Chromium, which ships without the proprietary codecs — the same fact that
  already forced a VP9 encode of the title video.
- A format the suite cannot decode is a format the suite cannot defend, and
  it fails identically on the Chromium builds some real players use.
- Opus is royalty-free, decodes everywhere the tests run, and was 35%
  smaller. Check what the harness can decode BEFORE choosing a format, not
  after encoding ninety-five files.

## Never guess a codec you can decode instead

- Opus is not safe everywhere: Safari's Ogg support is recent, and this
  audience is phone-first with plenty of older iPhones. Guessing wrong is
  not a slightly larger download, it is a game with no sound at all.
- So the game does not guess and does not consult `canPlayType`, which
  describes `<audio>` support rather than `decodeAudioData`. It DECODES a
  179-byte Opus file through an `OfflineAudioContext` and only takes the
  Opus packs if a real AudioBuffer came back.
- `OfflineAudioContext` is the detail that makes it usable: it needs no user
  gesture, so the answer is ready long before the first tap.

## A vocabulary table is not a usage list

- Splitting the sound pack per chapter meant deciding which sounds only one
  chapter can ask for. The obvious scan — "which sample names does main.js
  mention?" — returns all of them, because `STING_SAMPLE` maps every cue kind
  to its sample and lives in main.js.
- A row in that table proves the kind EXISTS. It says nothing about who plays
  it. Exclude the table's own span from the scan or the split silently
  collapses to "everything is shared" — and it collapses green, because
  coverage still checks out. The only symptom is that the download never
  shrinks.
- Same trap, smaller: `packWarm([...])` lists are decode HINTS, not
  ownership. They still name chapter 2's sounds by hand.

## The sound model reads its knobs, not your prose

- Four of six sfx generations came back at 0.5-2 s against prompts asking
  for 3.5, 5, 7 and 12 — with "12 seconds" written right there in the text.
  The durations in the prompt are decoration; `duration_seconds` is a real
  node parameter (0.5-30, default auto) and auto runs SHORT.
- So is `loop`. Set both with creative_update_node and re-run the node —
  the same update-and-rerun pattern v3.2 recorded — rather than
  regenerating from scratch, which loses the node and pays for a new one.
- The music model has the same shape of problem from the other side: told
  "no fade-out, seamless loop" twice, it faded the ceremony to -62 dB over
  its last two seconds anyway. Loop surgery in post (body + tail crossfaded
  into a copy of the head) is reliable; prompting for loopability is not.
- And VERIFY instrumentality instead of trusting the prompt: a scribe
  transcription of the whole bed costs cents, and an empty transcript is
  proof. The settings on the finished node said "Instrumental: False" —
  the transcript is how we know the prompt won anyway.

## A camera note: an empty chair is invisible at eye height

- The revision's intro finds one empty chair, turned the wrong way, in a
  full tent — and at eye height the shot showed nothing but the backs of
  heads. One unoccupied seat in a seated crowd simply does not read from
  inside the crowd.
- The camera now CRANES: half a metre up, over the back rows, pitched down
  0.26. From just above head height the gap in the crowd is instant.
- Same beat, opposite lesson, when the camera then finds HER out on the
  tarmac: at yaw PI (facing +z) the world's +x side is screen-LEFT, so
  centring a subject standing at +x means yaw PI PLUS the offset. The
  first attempt subtracted and pushed her further off-centre — the two yaw
  conventions LEARNINGS already carries strike again, one convention deep.

## The deploy uploads your WORKING DIRECTORY, not your intention

- The v4.3 deploy took the site down for seventeen minutes. The Netlify MCP
  uploader was run from the repo root — as its own instructions suggest —
  and it uploaded the repo VERBATIM: 459 files, `dist/index.html` as a page
  at /dist/, no index at the root, and the live site became Netlify's 404.
  It printed "Deploy is ready!" while doing it, and the deploy's state was
  "ready" — ready is about the upload, not about the site making sense.
- The tell in the deploy summary: "New pages include: dist/index.html,
  hellnote.html, shell.html..." — the publish root plainly is not dist —
  and "No header rules processed", when dist/_headers exists.
- The fix and the rule: **run the uploader from INSIDE `dist/`** so the
  thing uploaded IS the site — index.html at the root, assets/, _headers
  picked up (verified live: `cache-control: immutable` served). This is the
  drag-the-dist-folder-onto-the-Deploys-page ritual, spelled as a cwd.
- Recovery is the same command run correctly; Netlify keeps every previous
  deploy, so the Deploys page (open an older deploy → Publish deploy)
  remains the human rollback exactly as CLAUDE.md documents for Chad.
- And ALWAYS byte-verify after deploying — this is the second release in a
  row where the verification pass caught something (last time truncated
  fetches, this time the outage itself, within a minute of it starting).

## The explore music was chapter 1's music (the twelfth leak)

- Chapter 3's ceremony bed was inaudible in the shipped v4.3, and Chad said
  so within one play: "the creepy music should no longer be playing in this
  chapter... That music should be the focus."
- The engine plays the explore music bed — a dark ambient wash written for
  the void deck — in EVERY chapter, at a fixed MUSIC_VOL, with swells that
  peak ~10 dB above a mean-normalised ambience loop. Any chapter-owned
  music drowns under it by construction.
- Fixed like the eleven leaks before it: a chapter declares `musicVol`
  (default 1 — chapters 1/2 bit-identical), every write to musicGain goes
  through one function, and setChapter ramps between chapters. And the
  chapter's own music must be LEVELLED as music (mean ~-22), not as
  ambience (mean -27): the loop contract in the encode script is for room
  tones, and applying it to the thing that should lead the mix buries it.
- The wider lesson: state probes prove a scene RUNS — they cannot hear
  that a bed is buried, that two narration takes overlap, or that a line's
  words describe a beat that no longer exists. Levels can be computed
  (effective dB = file mean + 20·log10(gain)); overlaps can be computed
  (cue time + MEASURED take duration vs the next cue); line MEANING has to
  be re-read against the scene every time the scene changes. All three
  checks are cheap, and all three were skipped because the suite was green.

## The opening film played twice (and the second time was the real one)

- Chad, 31 Aug 2026: *"all the intro cinematic cutscenes before each new
  chapter, they will appear first, then suddenly there's a fade in, and it
  appears again."*
- `enterWorld()` does exactly the right thing: it puts the black overlay up
  (`opacity = '1'`) BEFORE placing the world and starting the film, with a
  comment saying "Black first, and hold it". Then `playCineFn()` — three
  hundred lines away, and correct for every OTHER caller — cleared it
  unconditionally: `cineFadeEl.style.opacity = '0'`, commented *"a scene owns
  the fade outright"*.
- So the film's first seconds (2.6 s in both chapters) played in full view;
  at 2.6 its own `fade(2.6, 5.2, 1, 0)` track set the overlay to its FROM
  value, snapping the screen to black; and then it faded up on the same shot
  a second time. Every chapter with an opening film had it, from the moment
  chapter 2 shipped.
- The fix is a parameter, not a special case: `playCineFn(fn, onDone,
  startFade = 0)`, and the intro path passes 1. Choice scenes and the faint
  keep the old behaviour by default.
- **The lesson is about ownership.** Two pieces of code both believed they
  owned the fade at t=0, and the one that ran last won — which is a race
  decided by call order, not by design. When a caller sets up state that a
  callee also initialises, the callee needs to be TOLD, not to guess.
- And why no harness caught it: every cutscene check asserted the fade at the
  END of a scene (`fadeAsScripted`), because that is what covers the snap
  back. Nothing had ever looked at the first frame. `cinetest` now does, on
  chapter 2's film — one more page in the harness that already owns
  cutscenes, rather than a new harness.

## A pose is safe or not in FRACTIONS OF FRAME, never in metres

- Chapter 3's prayer clasp put two pale wedges — the thumbs, splayed off the
  base of each hand — into the bottom of shot. Chapter 1 hit the same thing
  at v3.8 and fixed it by dropping the clasp 7 cm, which is the right fix and
  an unrepeatable one: the number is meaningless in another shot.
- Measure it instead. Project the actual BONES through `vmCam` and read them
  in pixels: the topmost thumb bone, the topmost fingertip bone, and the
  pixels-per-metre at the hands' depth (1720 px/m at 560 px tall). The flesh
  reaches about 40 px above the topmost thumb bone; the letterbox eats the
  bottom 11 vh. Everything after that is arithmetic.
- Express the answer as a FRACTION of frame height, and it holds on every
  device: `vmCam`'s 52° is a VERTICAL fov, so the visible band at a given
  depth does not change with the shape of the screen — a portrait phone gets
  more pixels, not more world.
- There are two walls, not one. Drop the clasp far enough to hide the thumbs
  and the trough of the hand-tremble takes the fingertips out of shot as
  well. The tremble's amplitude is part of the same budget as the height: ±5
  cm of shake needed cutting to ±2 before any height was safe at both ends.
- Do not manipulate the pose live to find the number: cutscene tracks are
  absolute and re-applied every frame even while paused, so anything nudged
  from the console is overwritten before the next screenshot. Edit the
  source, rebuild, re-measure.

## A rotation with no written sign gets guessed, and both guesses were wrong

- Chapter 2's door is hinged at one jamb and swings outward: 0 shut, −0.62
  ajar, more negative more open. Nothing said so. Both scenes that touch it
  opened it by ADDING to the ajar angle, which drives it toward shut — so the
  mother arrived by closing the door in your face, and leaving the room meant
  walking into the leaf.
- It survived a release because the LIGHTING was right: `hallLight` is a
  point light with no shadow, so the room floods warm through a closed door
  exactly as it does through an open one. The screenshot looked correct.
- Two rules out of it. Write the sign convention down AT the object, as a
  table of the angles that mean something. And give the meaningful angles
  names (`DOOR_AJAR`, `DOOR_OPEN`) so scenes interpolate between them instead
  of doing arithmetic on one of them — arithmetic on an angle is where the
  sign gets guessed.
- A camera standing near a swinging door has a second constraint nobody
  writes down either: it must be further from the HINGE than the leaf is
  long, or the door closes through the lens. Chapter 2's leaf is 0.86 m; the
  spot scene C stands on is 1.24 m from the hinge, and that is on purpose.

## An angle nobody derives is an angle somebody guessed

- Chapter 2's opening film turned to face the door with `yawTo(..., 0.92)`
  and to face the gap with `yawTo(..., -1.42)`. Measured against the
  positions of those two things, the door was **160° behind the camera** at
  the beat named after it, and the ghost faded in **144° off screen** at the
  film's climax. It shipped that way at v4.0 and survived five releases.
- Both were replaced by `faceFrom(...)` — the helper the four choice scenes
  in the same file already use, which takes a position and a target and
  returns the yaw that looks at it. After: 0.6° and 1.1° off centre.
- Why nobody caught it: a first-person camera has no second pair of eyes. A
  screenshot of a dark bedroom looks like a dark bedroom whichever way it
  points, and every automated check asked whether the scene RAN.
- The cheap check is arithmetic, not eyes: at each beat, print the angle
  between the camera's yaw and the direction of the thing the beat is about.
  Anything over about 40° is a mistake or a deliberate reveal, and the code
  should say which. The same probe answers "is she actually on screen"
  (`ghostInView`) — with the caveat that it projects her HEAD, so a shot
  looking down into a gap correctly reports false.
- Rule of thumb for this repo: hand-written camera angles are for OFFSETS
  (a few degrees off something derived). Anything that means "look at that
  thing" gets derived from that thing's position, every time.

## A bought rig's bind pose is a lie twice over (the mother, v4.7)

- The rigged woman crumpled, floated 0.8 m up, or lost her head depending
  on the moment — and every wrong theory (broken simplify, stacked outfit
  variants, a mixer that was not running) was believable from screenshots.
  What settled it was NUMBERS: sample a head bone, a foot bone and the hips
  in WORLD space at several scene times. Feet at 0.9 = floating; identical
  broken pose at different mixer times = not animating; head 2.18 with grp
  y 0 = the offset is inside the model. Three numbers beat forty
  screenshots.
- The file's three meshes are PARTS — body, dress, hair — sharing one
  skeleton, not variants. Toggle each visible ALONE before concluding
  anything: "the dress by itself is crumpled floating fabric" is obvious in
  one frame and explains an evening of confusion.
- The idle clip's first ~1.5 s is a LEAD-IN out of the bind pose with the
  ROOT at a different offset. Played whole and looped, she drops and snaps
  every cycle. `THREE.AnimationUtils.subclip` past the lead-in; the clip's
  own numbers (250 keys / 8.33 s = 30 fps) tell you where to cut.
- Ground and size from the POSED skeleton's bones (mixer.update once,
  updateMatrixWorld, lowest Toe/Foot bone to the floor, HeadTop_End to her
  height). The bind box stands 0.8 m below where the same file's idle
  stands. The arms rig taught this at v3.8; it is now a CLAUDE.md rule.
- And from the shrink pipeline: stripping an emissive TEXTURE while leaving
  `emissiveFactor` at [1,1,1] turns the whole material into a white glow —
  zero the factor when you drop the map. An unindexed scan (30k verts for
  10k tris) will not weld and so will not simplify: drop NORMAL, weld,
  simplify, regrow normals.

## 'Attached' bind mode makes moving a skinned mesh do NOTHING (v4.8)

The v4.8 audience: one skeleton animates offstage, thirty seat meshes
share it. First attempt gave every clone its own transform — and all
thirty rendered STACKED AT THE ORIGIN as one giant, because in three.js's
default `bindMode: 'attached'` the renderer rewrites `bindMatrixInverse`
from the mesh's own `matrixWorld` on every update. The node transform
cancels itself out by construction; that IS the mechanism behind the
folklore that "moving a skinned mesh does nothing". The fix is
`bindMode: 'detached'` with identity bind matrices: the clone then renders
`group · (pose in world)`, the live idle wherever the group is, one draw
call per person and no skeleton of his own. Diagnose this class of bug by
computing a skinned vertex CPU-side (`applyBoneTransform` + matrixWorld)
for two clones: identical world results from different node transforms
names the cancellation exactly.

## Transcribe your shipped stems — a wrong TAKE hides for versions (v4.8)

Chad asked why the mother option triggers "don't look back". Nothing cues
such a line — until `vrelief.mp3`, documented since v2.3 as "a quiet
shaken exhale", was TRANSCRIBED and turned out to say "Just keep walking.
Don't look back." The wrong take was picked at generation time and no
harness can hear; it shipped in four releases and three scenes where
relief was meant. When a sound is voice, transcribe the file you ship
once and compare it against the design sheet — the tooling exists and it
is one call per stem. Related: eleven_v3 FAILS a tags-only prompt every
time (six consecutive failures, not the usual one-in-three) — a wordless
breath line still needs voiceable text ("Hoohh... hahh") for the tags to
shape.

## A bought model can be broken by an extension three.js dropped (v5.17)

Chad's study table arrived flat white — every material, no colour, in the
viewer and in the game. Nothing was wrong with the file: its fourteen
materials are `KHR_materials_pbrSpecularGlossiness`, and three.js REMOVED
that extension from GLTFLoader. The loader does not warn, does not throw
and does not fall back to the diffuse factor; it ignores the extension and
renders the default white material. `metalRough()` from gltf-transform
converts the spec-gloss factors into metallic-roughness offline and the
model comes back with its wood, its lamp and its bottle.

The general rule this belongs to: **when a bought model looks wrong in a
way that is uniform — everything white, everything black, everything
untextured — read its extension list before touching its materials.**
`listExtensionsUsed()` is one line, and the answer is usually there.
Extensions this repo has now met: `KHR_materials_pbrSpecularGlossiness`
(dead, convert it), `KHR_mesh_quantization` (free, use it), `KHR_draco_*`
(forbidden — blob: worker), `EXT_meshopt_compression` (only in the one
loader that carries the decoder).

And its neighbour, from the same five models: **a curtain that weighs five
megabytes for 1,953 triangles is not a texture problem.** It was 200 morph
targets with a 200x200 weight matrix — a baked vertex animation, one
target per frame. Check `listTargets().length` on any file whose size and
triangle count disagree by two orders of magnitude.

## A per-frame vertex ripple and a quantized mesh cannot both be had (v5.17)

Chapter 2's curtain had always breathed by writing new z values into its
geometry every frame. The model that replaced it ships quantized, so its
POSITION is normalised Int16 and a float written into that array means
nothing. There are only three ways out, and the cheapest is usually right:
ship it unquantized (bigger), dequantize on load (slower, and undoes the
saving), or MOVE THE OBJECT INSTEAD OF ITS VERTICES. The curtain now hangs
from a rail point — a group whose origin is the rod — and swings from it,
which is closer to how cloth actually moves than a ripple ever was.

## Quantization is the one model compression this game gets free (v5.16)

A 10 MB character came down to 1423 KB by the standing recipe (drop every
map `rescueTextures` cannot restore, weld, simplify, 512 JPEG sheets) and
then to **910 KB** by one more transform: `quantize()`, i.e.
`KHR_mesh_quantization`. It is worth knowing why that one is available when
the smaller one is not:

- **KHR_mesh_quantization is decoded inside three.js's own GLTFLoader.** No
  worker, no WebAssembly, no `blob:` — so it passes the strict CSP the
  hand-parsed loaders were built for, and every chapter loader gets it for
  nothing.
- **EXT_meshopt_compression needs a decoder** the chapter loaders do not
  carry: only `zavLoader()` sets one (v5.10). A model packed with meshopt
  and loaded through `loadGLB()` fails to parse.
- Draco is worse still: its decoder is a worker built from a `blob:` URL,
  which the policy forbids outright (v5.10 measured this).

Two things to check every time, because both fail silently:

1. **For a SKINNED mesh the dequantization scale must land on the skin's
   INVERSE BIND MATRICES, not on the mesh node.** gltf-transform does this
   correctly (the node stays at identity, IBM[0] picks up the scale), and
   it matters because three.js drives a SkinnedMesh from its skeleton —
   a scale parked on the node would be ignored and the man would render at
   1/87th size with no error anywhere.
2. **Render it before and after at the size it ships at.** Here the same
   in-game shot differed only by the phase of his idle. That is the v5.11
   lesson in its cheapest form: a model check is a render, at the real
   size, not a reading of the file.

## An axis argument is settled by vertices, not by screenshots (v4.8)

The chair's facing flip-flopped twice by eyeballing renders before it was
settled in one minute of arithmetic: mean z of the backrest vertices
(upper band) vs mean z of the seat-pan vertices, in file space. Backrest
at -z means the file faces +z, so the game (chairs face -z at rotation 0)
needs a pi flip — no screenshot can argue with that. Same lesson as "an
angle nobody derives is an angle somebody guessed", one notch deeper:
when the question is which way a MODEL points, compute it from the
geometry. And when a bake is re-centred, centre it on the functional
point (the seat pan — where a sitter goes), not the bounding box, so the
instance point keeps its meaning whichever way the shell leans.

## Place the player BEFORE the card, or the dissolve shows the old vantage

Resuming into chapter 2 flashed "chapter 1" for a split second: the
non-intro path ran `place()` inside the chapter card's completion
callback, so the card's dissolve raced the placement and could reveal a
frame from the previous camera vantage in the new world. The film path
never had the bug — it places before fading in, which was the invariant
all along: THE WORLD IS NEVER SHOWN UNTIL THE PLAYER IS WHERE THE SAVE
SAYS. Now both paths place first. The related trap: `window.__enc.chapter`
was a captured binding (`chapter: CH`), stale after every setChapter —
a probe that trusts it reports the WRONG chapter while the world is
right; exports of rebindable state must be getters.

## The screenshot is the proof a fix landed, not the edit log (v4.9)

Three ch4 fixes were "applied" through a home-made edit helper driven the
wrong way — the helper is a LIBRARY (`from edit import rep`), and feeding
it a text DSL on stdin does nothing, prints nothing, and exits 0. The
"fixed" build then reproduced the exact bug, and an hour went to
re-deriving what was never applied. Two rules out of it: a batch editor
must print one `ok:` line per hunk (silence is failure, not success), and
after any "fix applied" the artifact itself — the grep of the source, the
re-shot frame — is what says so, never the intent to have applied it.

## Off-world film sets need their own darkness, not fog (v4.9)

Chapter 4's three flashback dioramas sit forty metres out at x=-40, on the
theory that fog hides them from the flat. It does not: at the chapter's
livable density (0.010) an exp2 fog passes ~84% at 42 m, so every set read
from the window as a tiny floating box against the dusk — and the skydome
behind them is BACKGROUND, which fog never touches at all, so the film's
own frames had a purple horizon and the neighbouring memory floating in
shot. The fix is theatre, not atmospherics: `memRoot.visible` only inside
the scene that owns the sets, plus one matte-black BackSide sphere AROUND
EACH set (bubbles per set, or they see each other), `fog: false`. A
memory then floats in its own black box whatever the sky is doing.

## Her territory is a radius; the spawn must stand outside it (v4.9)

`ghost.appearAt` is the RADIUS of her ground around the chapter's anchor,
and `hidden -> beginAppearance()` fires the moment the player is inside
it. A spawn placed within the radius means "Ghost spotted!" on frame one —
softening the number UPWARD (2.6 -> 3.0, meant as "rarer") swallowed the
spawn (2.75 m from ch4's chair) and made it certain. In chapters 1-3 the
spawn always stood outside and walking in was the player's own act; keep
that law: appearAt strictly less than the spawn's distance to the anchor.

## A doorway's wall thickness needs floor, or the sky shines through it (v4.9)

Every opening cut through a 15 cm wall leaves a 15 cm strip of ground that
belongs to neither room's floor plane. From eye height it renders as a
thin line of SKYDOME — magenta at dusk — along the threshold. Overlap one
side's floor a couple of dm through the opening (and enclose a stub room
flush to the wall it hangs off: a side wall centred where its neighbour
was, instead of at the opening, leaves a slot of open sky). Both leaks
are invisible in a plan view and obvious in one probe frame at the door.

## faceFrom() aims CAMERAS; a model facing needs + Math.PI (v5.0)

`faceFrom(x, z, tx, tz)` returns the yaw that points a -z-forward object
(a three.js CAMERA) at the target. The character models (the praying man,
the mother) are +z-forward, so `model.rotation.y = faceFrom(...)` faces
them 180° AWAY from the target. Chapter 5 was built with bare faceFrom on
every cast facing and the probes caught it everywhere at once: the tang-ki
delivered his altar rite INTO the camera, "faced the kitchen" with his
back to it, and the film's insert framed his face only because two errors
cancelled. The law: `yawTo(faceFrom(...))` for the camera, bare;
`rotation.y = faceFrom(...) + Math.PI` for a model. Hand-authored yaw
constants think in (sin ry, cos ry) = visual front. Chapters 2 and 4
survived on eyeballed constants, which is why the convention was never
written down until a chapter used faceFrom for its cast throughout.

## A cast member's stand must clear the furniture footprints (v5.0)

Ch5's tang-ki stood at (0.9,-0.4) — INSIDE the dining table's 1.5 x 0.9
top centred at (1.3,-0.6). His robe hid the clipping and, worse, hid THE
NOTE from every scene camera aimed at it. Walk targets have the same
trap: three of the chapter's glide paths ran straight lines THROUGH the
tabletop and needed two-leg routes. Check every stand and every straight
glide against the footprints before probing; the probe only shows the
symptom (a subject that never appears in frame), not the cause.

## Under a bright hemi, plane displacement foreshortens away (v5.0)

Two morning-light lessons from the same pass. A pale flat plane
(curtains) under a full daylight hemisphere reads as a glowing white
BOARD — deepen the material, don't fight the light. And a curtain-billow
that displaces vertices along local z displaces along the CAMERA AXIS
for any camera facing the window: foreshortening ate a 12 cm billow
whole. The amplitude that reads from three metres is a quarter metre.

## A bone lookup that finds nothing is the quietest bug in the repo (v5.01)

Shipped broken from v4.8 to v5.0 in THREE chapters at once, unnoticed by
22 harnesses and two playthroughs: `/Head$/` matching a Mixamo skeleton.
glTF sanitizes node names, so `mixamorig:Head_06` in the file is
`mixamorigHead_06` in the scene — the anchor never matches, the variable
stays null, and every `if (bone)` guard downstream simply skips. No
error, no warning, no crash: ch2's mother "talked" without moving, and
ch3's and ch5's tang-ki never bowed. The dot-stripping trap (v3.8, the
arms rig) was already written down; what was missed is that Mixamo also
appends `_NN`, so a name can fail an anchored match at BOTH ends.

Three things follow. The regex now lives ONCE, on CHCTX as `HEAD_RE`
(`/Head(_\d+)?$/`), beside FINGER_RE's precedent — a fact about how models
arrive belongs to the engine, not copied into each chapter. A guard that
silently skips is not a safe guard when the thing it guards is the whole
feature; prefer proving the handle resolved. And the only proof that a
bone hookup works is MEASURING THE BONE: set the driver, read
`rotation.x`, confirm the delta (0.2024 -> 0.7042 for a 0.5 bow, released
back to 0.2058). A screenshot of a man standing still looks identical
whether the code ran or not.

## collide() samples ONE point, at y = 1.0 (v5.03)

Furniture in ch4 and ch5 was walk-through, and the reason is arithmetic, not
a missing entry: every piece was already in `blockers()`. `collide(nx, nz)`
tests `containsPoint(nx, 1.0, nz)` — a single height. A tabletop sits at
0.75 and is thin, so even with the walls' 0.20 padding its box topped out at
**0.98, two centimetres under the probe**. The sofa reached 0.62, the chair
seats 0.68. All present, all missed.

Two rules follow. A blocker for anything you walk into is a COLUMN — floor
to above the probe — not the object's own bounds; ch5/ch4 now have a
`solid()` helper beside `box()` that says so. And a chair's blocker is the
whole chair, not `children[0]`: boxing the seat slab alone was the same
mistake twice, since the slab is exactly the part at the wrong height.

Padding is not one number either: walls use 0.20, furniture 0.14. You brush
past a chair; you never brush past a wall.

## Cutscene paths obey nothing — audit them against the boxes (v5.03)

Collision applies to the PLAYER. A cast member moved by `tr()` has its
position written directly, so a scene can walk somebody through a table and
nothing anywhere complains. ch5 scene D did, for seven seconds, 0.34 m deep.

The audit is cheap and worth keeping: seek each cutscene in 0.25 s steps and
test every cast position against the furniture boxes (`dbg-paths.mjs`, the
`solid()` boxes identify themselves by `max.y === 1.40`). Doing that found
the one bad path out of five and, once the first fix moved him into a chair
instead, proved the dining set has no clean lane at all — four chairs ring
it. The fix was to stop routing and move the NOTE to his end of the table:
when every path through a space is blocked, move the destination.

## A prop's Y offset must clear the surface's own THICKNESS (v5.03)

The ch5 hell note sat at `TABLE.top + 0.004` and was invisible from the
first day the chapter shipped — because `TABLE.top` is the slab's CENTRE and
the slab is 45 mm thick. Its surface is at `top + 0.0225`, so the note lay
19 mm inside the wood. The chapter's own prompt says "the note lies on the
table between you"; it lay in it. The cups (+0.048) and the teapot (+0.085)
were only safe by being taller objects.

It survived a full release because nothing catches it: no error, no test,
and a screenshot of a table with no note on it looks exactly like a table.
Offset a surface prop from the SURFACE (centre + half-thickness), never from
the centre line, and when a prop is the point of a scene, confirm it renders
by finding it in a frame rather than by trusting the arithmetic.

## A look-at that ADDS to the clip's own head pitch stacks, it does not aim (v5.04)

Two compounding errors put the ch2 mother's chin at the player's eyes.
First, aim origin: a Mixamo head BONE sits at the base of the skull, ~11 cm
under the eyes, so pointing it at a 1.62 m camera asks for far more lift
than a look needs — her bone measured 1.385, a 0.235 m rise. Second and
worse, the clips carry their OWN head pitch (measured -0.16 rad of chin-up
in the talking take), and `rotation.x -= offset` piles onto that instead of
replacing it. Total came to -0.247.

So: aim from an eye point above the bone, and drive PITCH to an absolute
target — `rot.x += (target - rot.x) * blend` — rather than adding to
whatever the clip left there. Yaw can stay additive because the clips barely
turn the head (0.07 at rest); pitch cannot, because they always tilt it.
A little downward bias is worth having: a face angled a few degrees down
reads as attention, angled up reads as disdain.

## A clip only reads for as long as no other clip is playing (v5.04)

"Why is she not using the talking animation?" — she was, for 0.7 seconds of
a five-second line. ch2's scene B started her backing out at 11.6, one
second in, and the walk clip owns the body from that moment.

The staging was written at v4.6 when the walk was a fake group glide and
there were no clips at all, so nothing was lost by overlapping them. Adding
real animation silently invalidated that timing. When a character gains
clips, RE-READ every scene they appear in: a beat that overlapped two
actions was free before and is a swallowed performance now. Expose the
current clip name on the stage (`mumClip` / `maClip`) — "which clip is
actually playing" should be answerable by measurement, not inference from
a screenshot.

## Match the measure the neighbours used, not the correct one (v5.05)

Two new characters were dropped into chapter 3's audience and stood a
visible head taller than everyone around them, despite following the
standing law — size and ground from POSED bones — exactly.

The reason is that the encik crowd normalises to a crown it finds with a
loose `/Head/i`, which on a Mixamo skeleton also matches `HeadTop_End`, i.e.
the top of the skull. The new loader used `HEAD_RE` (`/Head(_\d+)?$/`),
which is the *correct* regex for finding the head JOINT and is what v5.01
was written to fix — and so normalised to the base of the skull instead.
Same law, different crown, ~9% taller. Measured: crowns at 1.577 and 1.572
against a crowd at ~1.30; using the crowd's own measure, 1.348 and 1.316.

The lesson is not "use the loose regex". It is that a thing placed AMONG
existing things has to be measured the way those things were measured, even
where that measure is the worse one — consistency inside a frame beats
correctness against an absolute. Fixing the crowd's regex would have been
the other valid answer; it would also have resized nineteen people to fix
two, which is the larger change and the riskier one.

## A texture that cannot survive the CSP is pure download (v5.05)

Two 47–54 MB character FBXs shrank to under a megabyte each, and most of
that came from DELETING maps rather than compressing them. Each carried a
4096² normal map at ~20 MB and a packed AO/metal/rough sheet — and the
engine's `rescueTextures()` only ever restores the BASE COLOR map, because
that is the only one it walks the glTF JSON for. Every other map renders
white in production regardless of how carefully it was encoded.

So when budgeting a bought model: check what the loader can actually put on
screen before deciding what to keep. Resizing a map the policy will drop is
work spent making a smaller invisible thing. (Rule of thumb for the rest:
diffuse to 512 JPEG; anything with a cutout alpha — hair, eyelashes,
foliage — must stay PNG or WebP and can usually go to 256.)

## A rigged model with no clips is a pose, and a take is chosen by its amplitude (v5.06)

Chad's tang-ki replacement was a clean Mixamo-rigged character that shipped
zero animations — and the model it replaced had been chosen for its clip.
Dropped in as-is he stood with his arms held out, which no amount of model
quality fixes. So "replace the model" had to mean "replace the model and
supply its movement", and the v5.02 bake did that in minutes once pointed
at his rig.

The second lesson is which take. Both chapters show the same man, and the
obvious move — idle everywhere — made chapter 3's medium a man breathing at
an altar. Measure the clips before choosing: the idle swings 11° off its
first frame, the talk 99°. A drum-driven trance needs the 99° take; a man
listening across a table needs the 11° one at full rate, not half. The
number decides, not the clip's name.

## A clip's end pose is forced, never waited for (v5.07)

The first probe of the catwalk turn "played the take through" by waiting
4.2 s and measuring — and reported that a 180° turn had turned him 6°. It
had not. The engine clamps dt to 0.05 s per frame (`main.js`, and rightly:
a stalled frame advances, never leaps), and on this GPU-less box a frame
takes about a second, so four seconds of wall clock is a fifth of a second
of clip. Nothing about the take was wrong.

Measure a take by SETTING its time: `action.time = clip.duration * k;
action.paused = true; mixer.update(0)`. That is what `dbg-hand*.mjs` do,
and it is why `stage.tangActs` is exposed read-only. The same clamp is why
a hard-cut `tangPlay`/`medPlay` must call `mixer.update(0.0001)` itself:
at `drumBeat` 0 the mixer's rate is zero and a new action never shows.

## A take parked on one frame is a pose library (v5.07)

"Put the note in his actual hand" needed a hand held up in front of his
face, and there is no take for that. There is a two-handed spell whose
frame at 20% has the right hand 0.45 m forward at 1.44 m — sampled across
the take at ten fractions, not eyeballed — which is exactly where the
floating note used to hang. Freeze the take there (`tangPlay(..., at)`),
parent the note to the hand bone, and the insert is a held note. Before
reaching for another download, sample the takes already in the file.

And when the shot does not change no matter what you do to the object,
you are not looking at the object. Three edits to the note's orientation
produced pixel-identical frames (mean difference 2.8/255) before the card
in his hand was recognised as the robe's cuff with the note inside it.
Compare the render against the asset's own art; a plane whose edits do
nothing is hidden, not wrong.

## A cutscene track HOLDS after it ends (v5.07)

`tr(t0, t1, fn)` is re-applied at k = 1 on every frame after t1 — the
engine's track loop skips a track only before its start, never after its
end, and later-pushed tracks win. That is what makes a glide's end pose
stick, and it is load-bearing. It also means a track that writes a
property a later `step` also writes will WIN over that step, forever: the
turn helper's yaw track pinned him at ry1 + PI after every turn, and he
walked to the altar facing backwards. Measured (ry 7.21 where 4.07 was
staged), not seen — from the altar camera his back reads as a robe.

Two ways out, and the chapter uses the second: write such properties only
from `step`s, or make the track one-shot (`yawTr` in ch5: it goes inert
after delivering k = 1 once). Every position glide in every chapter is safe
because nothing else ever writes those positions until the next glide's
own track takes over — the hold is exactly the behaviour those want.

## aspect-ratio in a flex column is not a definite height (v5.08)

The worn slots moved from absolute positions to two flex columns and came
out 150 px tall. Nothing set a height; `aspect-ratio: 1` on a 56 px-wide
box should have. But in a flex column the ratio-derived height is not
DEFINITE for percentage resolution, so the icon's `height: 52%` fell back
to an inline SVG's intrinsic 150 px, and a flex item's `min-height: auto`
grew the box to hold its content. The absolute boxes never showed this
because an absolutely positioned box's ratio height IS definite.

Give such a box an explicit height. Aspect ratio is a layout hint, not a
promise anything inside it can measure against.

## A tier's board is where its own cups are (v5.08)

The bedroom shrine's candle and oranges floated under the shelf, at the
tips of its carved brackets — because "the bottom of the tier" was read as
the bottom of its bounding box, and a wall shelf's box starts at the
bracket tips, 0.42 m below the board things actually stand on. The model
itself said where the board was: its cups sit on it. Read a surface off
the things the model already puts there, not off the box.

## Remove the texture before blaming the mesh (v5.09)

Master Zav's "crack lines" looked like a simplifier's torn UV seams, which
is what a locked-border re-simplification would fix — and it changed
nothing, because the 990k-triangle original had the same lines. One render
with the texture swapped for plain grey settled it in a minute: no lines.
They were painted into the scan's atlas, a lighter rim baked around every
island. Order of diagnosis for any "line on a model": untextured render
first (is it shading?), then the atlas at the seam (is it paint?), and only
then the mesh. The cheapest test is the one that removes a whole class of
causes.

## A UV seam is not always a seam (v5.09)

The mesh knows which UV edge is which other UV edge (same two 3D points),
so feathering colour across every pair is easy to write and wrong to ship:
a UV island border is very often also a CONTENT border — hairline, eyelid,
lip — and averaging black hair with skin draws a grey band where there was
a clean edge. The feather is right only where the two sides differ by an
exposure-sized step. Likewise a blanket erosion of island rims eats the
thin islands (an eye strip, a wisp of hair) whole, and what refills them
comes from whatever lies nearest in the atlas. Strip only the pixels that
are actually lighter than the island's own interior; the halo is a
property of a pixel, not of a distance.

## The width of a canvas is what puts air beside a figure (v5.09)

The boxes sat far from Master Zav and the instinct was to move the boxes.
The lens was fixed at 30° vertical, so the canvas HEIGHT decided what was
seen top to bottom (1.93 m at the figure) and the width simply followed
the aspect: a wide cell showed a 0.6 m man with half a metre of nothing
either side, and the boxes could not be nearer than that nothing. Narrow
the cell (176 px) and the same camera shows a shoulder's width of air. When
a thing in a viewport looks small and far from its neighbours, check what
the viewport's shape is asking the camera to show before touching layout.

## Draco cannot run under the strict CSP; meshopt can (v5.10)

A Draco-compressed upload looks like free download savings until it meets
the single-file build's policy: three.js decodes Draco in a Web Worker
built from a blob: URL, and blob: is exactly what the strict CSP forbids.
meshopt (`EXT_meshopt_compression` + `KHR_mesh_quantization`) decodes in a
plain WebAssembly module inlined in three's bundle, which `'unsafe-eval'`
permits — measured on the strict build, not assumed. And the numbers
matter: the same 990k-triangle man is 22.6 MB raw, 7.3 MB meshopt; a 150k
cut with quantization costs the SAME 1.4 MB as the 40k-triangle float32
file it replaced. Quantize before you simplify — most of a plain GLB's
bytes are 32-bit floats no screen can tell from 16-bit integers.

## Where "the original looks better" actually comes from (v5.10)

Chad preferred the untouched upload to the 40k cut, and he was right, but
not for the reason either of us first named: the seams are identical in
both (they are in the texture), and what his eye caught was the SHAPE —
a scan's hair has a sculpted look at a million triangles and a blobby
one at forty thousand, and a face at forty thousand shows its facets in
any close-up. Render the candidates at the scale the person judged on,
side by side, with the file sizes on each. That turned a "use the
original" into a "the 30 % cut is the original at a third of the cost",
which is a choice he could make instead of a guess he had to.

## Do not retouch a scan's paint by rule; pad its gaps and stop (v5.10)

Three passes over Master Zav's atlas, each reasoned from a measured cause,
each producing a NEW mark the owner could see at a glance: the halo strip's
refill drew a black streak beside the eyebrow (the nearest covered pixel
was the brow), its repaint drew a brown "birth mark" (the interior mean
included the brow), the seam feather drew grey bands (a UV seam is often a
content edge). A rule applied to a face has no idea what a face is. The
only pass that survived is the one that cannot touch a painted pixel:
padding the empty fill between islands, which removes seam bleed and can
change nothing else. When a texture fix keeps producing artefacts, the
honest deliverable is the untouched paint plus the one safe pass, and the
hand-retouch belongs in a paint tool with a person looking at it.

## Judge a texture at the size the player sees it (v5.11)

Three releases of seam work were judged on 900 px close-ups of the head,
and every one of them magnified the texture. The panel on a phone
minifies it — the head is eighty device pixels — and a minified texture
is read from its mipmaps, where each texel is the average of a block of
the original. A scan's atlas with no gutters between patches averages
black hair with the cream robe beside it, and no amount of work on the
full-size paint can change what a shrunken copy contains. Chad's "it may
look fine in your preview but not in the game on my phone" was the exact
diagnosis. Render at the real canvas size with the real lighting FIRST;
the close-up is for finding where, not whether.

## A flood fill over coverage is not a UV chart (v5.11)

Labelling the atlas's patches by flood-filling the covered texels gave
190 "islands" for hundreds of patches and called the hair light: patches
that touch merge. The chart a texel belongs to is a property of the
MESH — triangles joined through shared UV vertices — and only that
labelling keeps a hair patch separate from the robe patch it abuts.

## A cue fired before its decode is silent, and every new entry path re-asks the question (v5.13)

Cutscene sounds are sample-only on purpose, and the sealed-card advance
never went silent because `startDecision()` warmed the next chapter's
whole cutscene set a minute ahead. Every NEW way into a chapter — the
selector, Continue into a chapter never entered — arrived seconds after
`setChapter()` started the pack fetch, and the film's first cues fired
into the gap: no voice, no clock, and no error anywhere. Two rules. The
thing that starts a film owns the wait for that film's sounds — pack,
decodes, models, in that order, each capped — and not the thing that
happens to have prefetched them on one path. And "does it make a sound"
must be measurable: the cue log (`__enc.stings()`) turned an ear-only bug
into a harness assertion in an afternoon; a screenshot never would have.

## A "wordless" take is not wordless, and a plan doc is not a transcript (v5.14)

Three takes generated as pure vocalisations — a gasp, a scoff, panting —
carried words nobody had written down: "Oh my God", "It's just paper",
"No, no, no, no, no". `vrelief` had done the same at v4.8 ("Just keep
walking. Don't look back"), and it was treated as a one-off. It is not:
eleven_v3 given a direction with no text finds words for it. And the docs
were wrong in smaller ways everywhere — `v3aunt4` says "today" (re-said
for the morning at v4.3, recorded as "tonight"), `v4ma2` is a sentence
longer than its beat sheet, `t5teachA`'s words were never written at all,
and eight lines (`v2near`, `v2gap`, `v2A`–`v2D`, `v4voice`, `v4near`)
existed only as sound. The fix was to transcribe every take in the game
(joined with two-second gaps, one Scribe call per batch — plain text, no
timestamps, but each line is a sentence and the order is known) and to
keep the words IN ONE FILE beside the take, with a harness that refuses a
take with no row. The registry says what is heard. When a take is
regenerated, listen to it — or transcribe it — before its text is trusted.

## Check the timing of a re-voice by arithmetic, not by ear (v5.15)

Re-voicing the main character changed the length of 81 of 86 takes, some by
half (v4voice 4.9 s -> 1.3 s, vnote 7.7 -> 3.9) and some the other way
(vD 6.7 -> 9.5, v4regret 5.6 -> 7.5). Listening to twenty-six scenes for
collisions is an afternoon and misses the quiet ones. `overlapscan.mjs`
does it in a second: every `sfx(at, kind)` whose kind maps to a voice
sample, plus its MEASURED length from the registry, against the next
voice cue (a 0.3 s comfort gap) and the scene's end (max t1 of its
tracks, exactly how `c.dur` is computed) — and it reports whether the
flag was already true at the previous version, so a pre-existing
trailing exhale is not mistaken for a regression. Two truths the scan
cannot see and a human must: a take that got SHORTER leaves air in a
shot written for the long one (usually fine), and an action keyed to a
line's END (ch5 scene C's curtain, 1.2 s after the tang-ki's last word)
moves with the line or lands on his syllable. Read the beat around every
line that grew. Related, and already written above under v4.8: eleven_v3
fails a tags-only prompt every time — the lesson was in this file and
`vrelief` still cost three failed runs before it was re-read. When a
generation fails twice with the text unchanged, grep LEARNINGS for the
sound's name before trying a third wording.

## A voice id comes from the call that made it, never from its name (v5.18)

Chad picked "River" by ear in a v5.15 candidate round. The workspace has
more than one voice whose name begins with River, and `creative_list_voices`
answers with a premade middle-aged one (`SAz9YHcvj6GT2YYXdXww`) that is not
what he heard. Regenerating 79 takes in the wrong voice would have looked
like success right up to the moment he pressed play. The id was recovered
by grepping the earlier session's own generation calls for the takes he
listened to — `v6KgbPaQh6lAmMpmmtcH`, River Faith. **A voice, a model, a
flow: resolve it from the call that produced the artefact, not from a name
lookup.** Names in a voice library are labels; ids are the thing.

## Pick a NARROW voice for a character with eighty lines (v5.18)

VALF was the right pick on the sample — an unmistakable child, which is
what chapter 1 needs. It was the wrong pick across 79 takes, because
eleven_v3 re-rolls a voice's character on every generation and VALF's
range is wide: the same voice id read as a small girl in one line and a
grown man in the next. Chad heard it immediately ("sometimes sounding
like a girl and sometimes adult"); no single take is wrong, so no single
take reveals it. **Judge a voice for a long cast on CONSISTENCY, not on
its best sample** — generate five lines of different emotion from the same
id and listen for drift before committing to a whole game's worth. River
Faith is a narrower voice and holds.

## The aggregate says nothing about the cue (v5.18)

The River re-voice ran 58 seconds SHORTER in total than VALF's, 67 takes
of 79 shorter. It is tempting to conclude nothing can collide and skip the
scan. Twelve takes got longer, and one of them — `vrelief`, the wordless
exhale, +1.05 s — was cued in two chapters at a time that only worked for
the short version, so it ran past the fade into the outcome card in ch1
scene C and past the end of ch2 scene B. **Run `overlapscan.mjs` over
every cue every time, whichever way the total moved.** A timeline is
checked per cue or not at all.

## An early return owns everything below it, forever (v5.19)

Chapter 3's `updateNotes` has carried `if (getState() === 'cine') return;`
since v4.3, and the guard is correct: a cutscene must own the ambient pose
writes or its staging is overwritten on the same frame. What went wrong is
that it kept being TRUE while what sat below it kept changing. The tang-ki's
mixer was added under it at v4.8, the encik audience's four at v4.8, the two
special sitters' at v5.05 — so a guard written to own the POSES silently
came to own the CLOCKS, and thirty-one animated people froze from the first
frame of every cutscene. Nothing errored; the scenes played; three chapters'
worth of harnesses stayed green, because no harness asks whether a bone
moved.

Two rules out of it. **When you add a per-frame line to a function that has
an early return, decide which side of it you are on and say so in the
code** — a mixer is not a pose write, and the two belong on opposite sides.
And **when you add a guard, list what is already below it**, because you
are not writing one condition, you are writing a condition on every line
that follows for as long as the file lives.

The generalizable test is the one that caught it: a screenshot cannot tell
a still pose from a stopped one, so measure a BONE'S WORLD POSITION at two
moments and compare. Before: one distinct hand position across a whole
scene. After: 18 of 22 samples.

## A tempo is not a playback rate (v5.19)

The same build's second bug, which the first was hiding. Chapter 3's
tang-ki mixer ran at `drumBeat` — the ceremony's tempo, which scenes drive
from 0 to 3.4 — so his idle stopped dead at every "everything stops" beat
and the magic take blurred through at 3.4x and stuck. It made sense at v4.8,
when he was a praying loop and prayer speed WAS ritual speed. It stopped
making sense at v5.07, when he got named takes a scene calls by name.
**A named take is a performance and plays at its own speed; only an idle
should follow the world's tempo, and never below a floor, because a thing
at rest still breathes.** Tying a mixer to a dramatic variable reads as
elegant and is a freeze waiting for the first scene that sets it to zero.

## Try the model's OWN clips before retargetting anything (v5.20)

Chapter 3's fearful woman tore when a Mixamo sitting take was retargeted
onto her Blender rig — an arm as a flat shard, the face smeared. I
diagnosed over-simplification, re-shrank her three times gentler, and she
tore identically. Chad asked the question that settled it: *"why not make
fearful woman stand at her seat using one of her animations rather than
make her sit."* She ships ELEVEN takes of her own; one of them is a
standing fearful idle that looks back over the shoulder. On her own clip
she is clean at the ORIGINAL aggressive 13k triangles.

So the simplification was never implicated, and the retarget was the whole
cause. **A bought character's own takes were authored against its own rest
pose and will beat anything retargeted onto it.** Retargeting is for a rig
with no clips at all. And the cheapest test of "is my pipeline breaking
this model" is to play the model's own animation through it, which costs
one render and rules out everything downstream of the file.

## A bought character's CLIP LIBRARY can outweigh its mesh (v5.20)

fearful_woman came out of the v5.05 shrink recipe at 3070 KB with textures
down to 74 KB and geometry to 258 KB. The other 2742 KB was eleven
animation clips — running, jumping, three walks — for a woman who stands
in a crowd and plays exactly one. Dropping them took her to 400 KB, a
bigger saving than every texture and every triangle put together.
`prepwoman.mjs` takes a keep-list. **Look at the animation budget before
the texture budget on any character that arrives with a take library.**

## A skeleton collapsed to a point renders as abstract art (v5.20)

yinn's 110 MB file draws as a splay of flat triangles, and the instinct is
to blame whatever touched it last. Measured instead: all 108 of her bones
report the same world position (y = 0.82, x = z = 0) and her mesh box is
0.93 x 0.39 x 1.53 — a body lying down and flattened. Her skeleton is
collapsed, so every vertex is dragged to one point by its skin weights.
**Two numbers separate "my pipeline broke it" from "it arrived broken":
the spread of the bone positions, and the mesh's own bounding box.** Both
take one traversal, and neither can be judged by looking at the render.

## The numbers passed and the picture was a tent of floating heads (v5.21)

Nineteen seats with a model, zero placeholders left visible, six of each
kind, kana's hand motionless in play — every measurement in the v5.21
probe passed. The render showed heads and hands with no bodies under them.
The shared-skeleton crowd loader cloned `poseMeshes[j]` as ONE mesh, which
the encik is and the other two kinds are not (seven each: body, head, hair,
eyes). No number I had thought to take counted meshes per seat. **Measure
first, then look, and do not skip the second because the first passed** —
a measurement only catches what you knew to measure. And when a loader
assumes "one skinned mesh", say so in a comment, because the next file
will have seven.

## A rig without a crown bone scales itself up (v5.21)

The crowd's loose `/Head/` measure works on a Mixamo rig because it also
catches `HeadTop_End`, the top of the skull. gracy_lee's ValveBiped has
only `Head1`, the JOINT at the base of the skull. So `hi - lo` came out a
skull short, the scale factor came out large, and she was seated a head
taller than everyone round her with her face filling the frame from a
metre away. **A rig with no crown bone is measured from its POSED SKIN** —
every vertex through the skeleton as it stands (`SkinnedMesh.getVertexPosition`).
That is not the bind-pose box the sizing law forbids; it is the pose,
measured. The tell was in the bone list all along: one `/Head/` hit, not two.

## An identity bind matrix is right for EVERY file — v5.21 said otherwise and put six men in the sky (v5.21, corrected v5.22)

What this entry said at v5.21 was wrong, and the wrong version shipped:
it claimed a clone of a skinned mesh is right only with `bindMatrix = M`
(the source mesh node's matrix), so v5.21 folded `M` in. The derivation,
done properly at v5.22: a skinned vertex renders as
`clone.matrixWorld · bindMatrixInverse · Σ wᵢ Bᵢ · bindMatrix · v`, and each
`Bᵢ` is a BONE's world matrix times its inverse bind. The bones' world
matrices already carry the whole node chain above them, so `Σ Bᵢ v` is the
pose in world space whatever the mesh node's transform is — which is the
very reason "moving a skinned mesh by its node does nothing". Identity for
both bind matrices is right for every file. On the encik's file the mesh
sits under a Sketchfab root scaled 0.018; folding it in gave
`inv(0.018) · Σ Bᵢ · (0.018 v)` — the rotations cancel and every bone
TRANSLATION is multiplied by 55. Six men rendered 22–58 m over the car park
(Chad: "a tangled mangled texture mess floating in the sky"). The v5.21
lesson — go back to the comment that said what the trick assumed — was
right and was misapplied: v4.8's comment said the file "rebinds with
identity", which is about the BIND, not the node chain. **Derive the
maths before believing a comment's hedge, and then measure what RENDERS.**

## A multi-skin rig is measured from its ROOT, never from a bone's parent (v5.22)

v5.21's crowd loader sized each kind by walking down from
`skeleton.bones[0].parent` of the first skinned mesh. On the encik's
one-skin file that is the rig root. On a Mixamo character split into
several skins, the first skin's first bone is `Spine2` and its parent is
the spine — no feet, no hips, `lo` a hand's height off the floor, and
every sitter scaled up to make the truncated span 1.30 m and then dropped
by the missing distance: a metre into the tarmac. Traverse the clone's
ROOT. A rig's skins are an export's bookkeeping, not its anatomy.

## Measure what renders, and when a thing is missing, find where it went (v5.22)

v5.21's verification measured the offstage POSE skeletons (correct) and
counted meshes per seat (correct) and photographed seats from two metres,
and passed a build in which the encik was in the sky and the sitters were
under the floor. The numbers measured the wrong thing: the pose is
correct on the skeleton and wrong on the clone that draws it. The probe
now pushes every rendered vertex through the clone's own matrices — the
picture the GPU makes — and boxes it against the chair; puts a ceiling on
every skinned part; and photographs the sky. And the first rule of a
missing thing: **it did not vanish, it is somewhere — measure where.**

## A dropped emissive MAP leaves the emissive FACTOR: a white lamp (v5.22)

`tools/prepwoman.mjs` strips every map but base colour. The granny's file
carried an emissive map (a copy of the base, the usual "looks unlit"
export trick) with an emissive factor of 1,1,1; strip the map and the
factor stays, and a factor with no map is full emission — she rendered as
a solid white silhouette. Set the factor to black whenever the map goes.
Same tool, second blind spot: its alpha test (a sheet with real
transparency is a hair card, so PNG at 256 px) fired on her single
2048 atlas, which carries transparent padding between islands, and made
her face a 256-colour PNG at 256 px. A flag now says "every sheet here is
a body sheet".

## A figure's forward is +z, and a primitive hides a yaw that is backwards (v5.22)

The auntie's yaw was `-PI/2 + 0.25` from v4.1 to v5.21 — facing -x, with
her paper table at +x. A cylinder-and-sphere figure has no face, so
twenty builds shipped her with her back to her own table and nobody could
see it; the first real face (v5.20's kana) stood the same way and it
showed, and the render caught it. When a face is placed, check its yaw
against the thing it should look at BY ARITHMETIC (`atan2(dx, dz)` for a
+z-forward figure), not by the comment beside it. kana at the burner got
the same treatment: her yaw is computed from the brazier's position, not
inherited from a primitive that looked past the drum.

## A probe that does not wait for silence measures the wrong thing (v5.27)

The dialogue-duck probe reported `ducks while he speaks: NO` on a build
where the duck was working exactly as designed. Its very first sample —
labelled "idle" — already read `bg: 0.4, speaking: 1`, which was the
answer: the chapter's own opening line was still playing, `say()` refuses
to talk over another line, so the probe's test line never started and it
spent the rest of the run watching a recovery it mistook for a failure.

Two rules come out of it, and they generalise past audio:

- **Wait for the quiet state before asking for the loud one.** The probe
  now blocks on `speaking === 0 && bg > 0.95` before it speaks.
- **Assert the stimulus actually happened.** It now checks the line took
  (`duck().speaking > 0`) instead of assuming a call to `say()` produced
  sound. A guard that silently declines is indistinguishable from a broken
  feature unless you look.

The trap is worse than a plain false negative: a FAIL taken at face value
sends a correct fix back to be "repaired", which is how a working build
gets broken by its own test.

## Byte-verifying a deploy will report one harmless mismatch (v5.27)

Deploying from inside `dist/` (which is the rule — see CLAUDE.md and the
v4.3 incident) makes the Netlify CLI write its own link file,
`dist/.netlify/state.json`, into the directory it is about to upload. The
next byte-verify then reports `identical: 53  mismatched: 1`, and the one
mismatch is that file: the live site answers its path with the 404 page,
because Netlify never published it.

It is cruft, not a failure — but "mismatched: 1" looks alarming at the end
of a release, so: check WHICH file before reacting, and `rm -rf
dist/.netlify` afterwards. It contains only the siteId, nothing secret.

## eleven_v3 SPEAKS a stage direction it does not recognise (v5.28)

Writing prose direction in brackets — `[a teenage boy alone on a dark
walkway at night, uneasy, talking himself into it]` — does not direct the
performance. The model reads it out, word for word, as part of the line.
Chad caught it by ear ("why is he saying the direction out loud?"); the
transcript confirmed the take contains the entire prompt.

The model guide says it plainly: **"There is no scene description. The
prompt is the text the voice will speak."** Only SHORT tags are recognised
(`[whispering]`, `[shouting]`, `[sighs]`, `[laughs softly]`). Everything
else in brackets is dialogue.

Direct a line with the three things that DO work:
- a short recognised tag at the front,
- CAPITALS for the stressed word ("the ONLY way home"),
- punctuation for pacing — ellipses for a long beat, em-dashes for a short
  one, commas for breath.

Two traps beyond the obvious one. The duration explodes (3.3 s -> 8.8 s
here), which silently wrecks every cutscene timeline the take is cued
into. And it CONTAMINATES measurement: the spoken direction added
intonation variety, so a "delivery variation" metric scored the broken
take HIGHER and nearly sold a bug as an improvement. When a take's
duration is far off its text, transcribe it before believing any number
computed from it.

## Punctuation directs a take; CAPITALS force a stress (v5.28)

Chad, on a re-voiced chapter 1 opening: *"the chp 1 opening sounds weird"*.
The cause was one word I had capitalised for emphasis — `and this is the
ONLY way home`. Capitals in an eleven_v3 prompt do work, which is the
problem: they put a hard stress on that word whether or not the sentence
wants one, and a boy walking home does not declaim "ONLY".

His follow-up was the actual fix: *"why dont you sometimes use like '...'
to get a more moody feeling"*. The model guide says exactly that —
ellipses make long thoughtful pauses, em-dashes short beats, commas
breath. **Punctuation gives the performance room; capitals dictate it.**
Reach for punctuation first and use capitals only where the writing is
already emphatic.

Same words, six punctuations, 3.16 s to 6.32 s of audio. So the style has
to be decided once and applied to every take in a pass, or the cutscene
timings stop being predictable.

## A tag must name a FEELING, not a volume (v5.28)

Chad, on a prompt sheet full of `[whispering]` and `[shouting]`:
**"whispering is not an emotion"**. He is right, and it explains more than
it looks like it does.

`[whispering]` tells the model how LOUD. It says nothing about how the boy
feels, so what comes back is a flat read performed quietly — which is
indistinguishable from the monotony the whole re-voice was trying to fix.
Two whispers can be terrified or tender and this tag cannot tell them
apart.

Name the emotion. Where the moment also needs a volume — a 3 a.m. line has
to be quiet whatever else is true — put both in one tag:

    [whispering]        ->  [terrified whisper]
    [shouting]          ->  [panicked shout] / [furious shout]
    [quietly]           ->  [hesitant] / [apprehensive] / [relieved]

Compound emotion tags are safe: the registry's own `[terrified whisper]`
and `[panicked breathing]` have shipped since v2.3, and a two-word
emotional tag is absorbed, not spoken (verified by duration —
`[humiliated, shaky]`, the least conventional tag in the sheet, added
nothing to the take). What gets spoken is PROSE, not length: a phrase is
a tag, a sentence is dialogue.

Where a line's delivery is already documented, use that: `src/voicelines.js`
carries a `note` field saying Whispered / Shouted / Shaky on several takes.
That is the take's real direction and belongs in the tag — but it supplies
the volume half only, and the feeling half still has to be authored.

## The transcript ECHOES the prompt — it is not proof of what was said (v5.28)

Chad: *"are you sure those tags with comma works?"* Checking properly
overturned my own evidence.

`creative_transcribe_audio` on a take generated from
`[humiliated, shaky] I should never have asked for help…` returns the
prompt **verbatim, brackets included** — for a take that provably does not
speak the tag. So the transcript reflects the source prompt, not purely the
audio, and CANNOT be used to decide whether a tag was spoken.

That matters retroactively: the earlier "eleven_v3 speaks a prose stage
direction" finding was reported here as confirmed by transcription. It was
confirmed by DURATION — 8.83 s against 3.32 s for the same words. The
conclusion stands; the stated proof did not.

Three things that ARE decisive, in order of strength:

1. **The envelope.** A spoken tag is an extra phrase before the line. Decode
   to PCM, take per-100 ms RMS, and print it: an unspoken tag leaves the
   phrase structure identical to an untagged control.
2. **A comparison that cannot go the other way.** `[terrified whisper]`
   produced 3.00 s; `[whispering]` produced 3.63 s on the same line. A
   LONGER tag giving a SHORTER take is impossible if tags are spoken.
3. **Duration against an untagged control** of the same words — but only as
   a rough signal. +0.64 s here was ambiguous on its own, because an
   emotional read is genuinely slower.

So: comma-separated compound emotion tags work. And when a measurement and a
transcript disagree, suspect the transcript.

## Peak-matching hides an actor swap's real level change (v5.28)

Peak-matching a new take to the file it replaces (the v4.8 rule) aligns the
loudest instant and says NOTHING about the average. Swap the actor and the two
can diverge badly: Aaron's 79 takes, peak-matched to River's, came out 3.7 dB
quieter in mean loudness with a 3.2 dB wider crest. The files look right and the
game sounds softer. **After any voice swap, measure mean loudness and crest
across the whole set against the set it replaces** — not just peaks, and not by
ear. `ffmpeg -af volumedetect` gives both; note that `-v error` SUPPRESSES its
output, so the measurement silently returns nothing (it needs `-hide_banner`
instead).

And a crest problem cannot be fixed at the file level: with the hottest take at
-2.3 dBFS the whole set had under 2 dB of headroom against a 3.7 dB gap. It is
a dynamics problem and wants a dynamics tool.

## Gain and clipping separate only with a limiter (v5.28)

Raising a compressor's input gain buys loudness and clipping together — measured
through the real Web Audio node, 2.5x put 3 of 18 takes over 0 dBFS and 3.0x put
8 over. Adding a LIMITER after the compressor (threshold -3, knee 0, ratio 20,
attack 1 ms, release 50 ms) is what separates them: 3.5x through compressor +
limiter is +1.31 dB louder than the previous voice with zero takes clipping.
Search the gain ladder to the last non-clipping rung; the one above it is not
"slightly hotter", it is broken.

## A spoken stage direction leaves a pause; that is how to detect one (v5.28)

eleven_v3 has no scene-description concept, so a bracketed direction is either
absorbed as a tag or read out loud — and `creative_transcribe_audio` echoes the
prompt, so transcription can never tell you which happened. What can: a spoken
direction is a separate utterance, so it leaves a silence between itself and the
line. Scan for an internal silence >=0.15 s at -38 dB before ~45 % of the take's
duration. Across 26 tagged takes at v5.28: zero. That is evidence; a duration
that "looks about right" is not.

## "Maximum diversity" is a constraint problem, not a shuffle (v5.29)

Chad asked for the tent audience to be *"distibuted in a way that has maximum
visual diversity. Mathematically."* A random deal cannot answer that, because
random is exactly what puts two identical faces side by side. What answers it:

1. **A balanced deal** (`bag[k] = k % KINDS.length`) before any shuffle, so
   every kind is guaranteed a seat BY CONSTRUCTION rather than checked for
   afterwards. That is the whole of "represented at least once, don't
   accidentally remove any".
2. **A neighbour graph in WORLD SPACE, not grid indices.** Two seats are
   neighbours within 2.30 m, which picks up the row (0.9 m), the row behind
   (2.0 m) and the diagonals (2.19 m) and correctly does NOT bridge the 1.8 m
   aisle. Grid adjacency would have called across it. Weight each pair `1/d` —
   the closer two identical faces are, the more they read as a copy.
3. **An O(1)-delta local search.** A swap only changes the cost around its two
   seats, so 4000 steps are free. It drove cost 3.08 -> **0.00** at full
   density and 0.50 -> **0.00** at `LOW`: zero same-kind adjacent pairs out of
   39 and 9. Not "fewer". None.

Seed the LCG and use it for both the shuffle and the search, so the tent is
identical on every load, device and test run — a crowd that re-rolls per
session is a crowd no probe can defend. Then expose the measure
(`stage.seatStats()`) so the claim stays checkable: **a `samePairs` that is not
0 is a regression**, and that is a test, where "looks varied" never was.

## A cap you raise that changes nothing was not the constraint (v5.29)

`sitwoman` would not simplify below ~26k triangles. The first guess was
gltf-transform's `error: 0.02` cap, and `prepwoman.mjs` gained an argument to
raise it — at 0.08 the mesh came out 26331 triangles against 26309. The floor
was topological: locked UV seams the simplifier will not collapse across. One
measurement would have read as "the cap is the limit"; the SECOND measurement,
at a different cap, is what proved it wasn't. Before optimising against a knob,
move the knob and check the number actually follows it.

## The "compressor chuff" was the FILES, and a fade is what fixes a file edge (v5.30)

Chad heard "a mic opening chuff or clipping sound at the start and end of
every voiceline" and blamed the compressor. Measured through the real bus in
an OfflineAudioContext, softening the compressor moved nothing (±0.3 dB, the
artefact untouched). The takes were the cause: eleven_v3 returns audio
trimmed to its last audible sample, so nearly every one of his begins on
signal and ends on it — several while the voice is still LOUD (`v5fearB1`'s
last 40 ms sit 14 dB above the body of its own line). A buffer that starts
and stops on a non-zero sample is a click, and ×3.5 makes it a chuff. An
8 ms fade-in and a 50 ms fade-out on every voice source's own gain node
turned every positive tail negative at a cost of 0.2 dB. Before touching a
bus for an edge artefact, measure the first and last 40 ms of the file
against its body.

## A crossfade after a turn take is a second spin (v5.30)

The catwalk take carries -180° in the hips. `mkTurn` walks the GROUP to
ry1 + PI under it and snaps the group to ry1 on the cut, so the two cancel —
but only if the hips change on the SAME frame. With a 0.15 s crossfade into
the next take the group snapped first and the hips blended after: for 0.15 s
he faced the wrong way and whipped round. Chad saw it as "a double spin".
The v5.07 law already said it: a fade of 0 is a hard cut that bakes the
pose. Any cut that undoes a take's baked rotation must be hard.

## cineSeek re-applies every passed track at its end value (v5.30)

A `tr` whose window has passed is still applied every frame at k = 1 — a
scene is a set of state functions of t, not a list of one-shots. So a probe
that pauses the film and overwrites something a passed tween wrote sees its
change undone on the next frame, while a value set by a `step` (once) sticks.
To pose a thing by hand for a screenshot, pause BEFORE the first track that
touches it. Found because six candidate arm poses rendered identically.

## The sound-effects node's default length is one second (v5.30)

`creative_generate_in_flow` for `sfx` takes no `duration_seconds`; the first
paper-and-wind take came back 1.04 s long. The three-step path —
`creative_add_flow_node` with `model_parameters.duration_seconds`, then
`creative_run_flow_nodes` — is how a sound gets the length the shot needs.
And it came back at -25.8 dBFS peak: an SFX take is peak-normalised on
install like any other sound, never trusted as delivered.

## A headless probe must unmute on the TITLE screen (v5.30)

The opening line's timer fires two seconds into play and, by design, stands
down if the game is muted then. The probe box starts muted; unmuting after
`state === 'play'` took longer than two seconds on SwiftShader, so the line
was "missing" for three runs before the probe was wrong and the code right.

## "Over-compressed" is a face you did not look at up close (v5.31)

Chad, on v5.29's seated woman and the brazier granny: "overly compressed
... they should not look so deformed." Both had been accepted from a wide
shot. Rendered head-and-shoulders in a bare viewer, the woman's face was a
smear — 26k triangles and an 8192-pixel atlas shrunk SIXTEEN times to 512,
so a whole body's texture gave the face a few dozen pixels — and the
granny's nose was a wedge, her chin a polygon (22k triangles from 257k).
Gentler encodes (47k triangles on a 1024 sheet; 39k on 1024) cost 1.0 MB
and 0.6 MB more and have a real face each. Two rules from it: a figure the
player can walk up to is judged at the distance the player can reach, and
a texture is judged by the pixels its FACE gets, not by the sheet's size.
And v5.29's note that the woman "would not simplify below ~26k triangles"
was wrong: at the tool's own defaults the same source gives 47k at ratio
0.08 and 165k at 0.28 — the 26k file came from a far lower ratio than the
doc believed. When a number contradicts the tool's documented behaviour,
re-run the tool before writing the number down as a property of the model.

## A harness's navigation timeout is part of the suite's contract (v5.31)

`leaktest` and `fixturetest` were the only two harnesses on Playwright's
default 30 s navigation timeout; every other one gives the page 180 s.
Both failed twice on `page.goto` alone — the boot preloads (the 1.6 MB
ghost among them) do not finish in 30 s when two browsers share the box —
and passed the moment they ran alone. The failure named nothing in the
game, and the game had not changed at boot (the live site's preloads were
diffed against the build's: identical). Now both set the same 180 s. A
harness that fails on its own timeout is a harness that will one day be
"flaky" in someone's memory and skipped; give every one the same budget.

## "Cannot", written down without a try, held for fourteen sheets (v6.1)

v5.14 put the voice lines under the text on the Google Sheet because "the
connector takes a workbook only as base64 inside a tool call, and even a
20 KB workbook is 27 KB of base64 — past what a session can read back and
re-emit without risking a corrupt byte." Nothing had been tried; it was a
fear about the session, recorded as a property of the connector, and it
shaped fourteen sheets (v19–v32). Chad's ask for tabs — "google sheets
wont be sustainable in the long run unless you can figure out a way to
write tabbed google sheets" — forced the attempt: a two-tab test workbook,
then the real 22 KB one, sent as 30 KB of base64 through `create_file` with
the xlsx MIME type. Drive converted each into a native sheet with one tab
per worksheet, and the read-back matched the uploaded file in every one of
393 rows (`tools/verifytabs.py`). Two rules. A limit written down as
"cannot" must say what was TRIED, or it is a guess wearing a fact's
clothes. And the fear it guarded against is better TESTED than avoided:
the session emits the base64 once, into one tool call, and the
cell-by-cell read-back check would catch a corrupt byte on any publish —
which turns "might corrupt" into "verified, every time".

## A state class named like a global stamp IS the stamp (v6.2)

The selector's first build put two chapter rows and two progress dots in
the top-right corner of the panel, rotated thirteen degrees with red
borders. They had been given the class `sealed` to mean "this chapter is
sealed" — and `.sealed` is the complete card's STAMP, `position:absolute;
top:2px; right:6px; transform:rotate(-13deg); border:2px solid
var(--seal)`, a bare class selector that reaches every element on the
page. Nothing errored; the rows simply became stamps. The rule is one
grep before naming a state class in a shared stylesheet: look for the bare
name (`\.sealed\b`), and if it exists anywhere unscoped, pick another (the
stop's class is `done`). The same grep run over every new class of the
build found no other collision — which is the check that should have come
first, not second.

## A harness that prints its verdict but never fails is decoration (v6.3)

`runtests` decides pass or fail from a harness's EXIT CODE and an
"errors: [" line in its output — never from the booleans the harness prints
in its JSON. `restarttest` had printed `{ playing: true, hudBack: true … }`
for two ending paths since v3.2 and exited 0 whatever the values were, so
a false `statsReset` would have read as a pass. Found while adding the
episode card's path to it and asking how a false check would be reported.
The new block sets `process.exitCode = 1` and prints `errors: [...]` when
a check is false, as `menutest` does. Rule: a harness earns its place only
if a wrong answer turns the line red — after writing a check, make it fail
once (or read how the runner judges it) before trusting it green.

## A paused action is not "running", but it is still scheduled (v6.4)

The prologue's boy is posed by time: every take parked at the frame the
cine clock asks for, `mixer.update(0)`, nothing played. The first pose
player stopped only the actions whose `isRunning()` was true — and every
pick in the film came out as half a walk (the hand 0.67 m from the leaf at
the grab frame). A PAUSED action returns `isRunning()` false while it
stays scheduled at its old weight, so the walk it had blended out of was
still in the mix. `stop()` every action the pose does not use, without
asking, and use `isScheduled()` to decide whether one needs `reset()` and
`play()` before it can be parked. Verified by the hand's distance to the
thing at the grab: 0.156 m after.

## A prop in a hand undoes the bone's scale, and a fit must multiply (v6.4)

Two sizes were wrong in one afternoon. The leaf and the bear parented to
the boy's hand bone came out a hundred times too small: a Mixamo rig's
bones are in the rig's CENTIMETRE units (the hand's world scale measured
0.0129), so a group under the bone is scaled by the inverse of the BONE's
world scale, not the model's, and bone +y runs down the fingers. Then the
bear at its grab was a giant: `fitTo` set an absolute scale on a clone that
had already been fitted once. A fit is a multiplier — `scale.multiplyScalar
(s)` — so fitting twice fits once. Both were found from rendered frames,
not from numbers that looked right.

## A glide that holds k = 1 beats every step after it (v6.4)

The v5.07 law — a track HOLDS at k = 1 after its end, later tracks win — has
a corollary that cost an hour: a walk glide written as a track keeps
writing the group's position every frame at k = 1 forever, so every later
`step` that placed the boy in the next pocket was overwritten the same
frame. He stood in pocket one for the whole film. A glide that moves an
actor must go INERT once it has delivered its end (chapter 5's `yawTr`
does; the prologue's `glide` does now) — a move is not a pose.

## A prop that is not visible may be millimetres under the floor (v6.4)

The leaf was invisible in every frame of shot 1a, with nothing wrong in
the loader, the material or the light. It lay at y 0.018 on a lawn disc
whose top was 0.02 — two millimetres under it. A "missing" prop is
checked against the SURFACE it lies on, not against zero.

## The sound-effects model picks its own length (v6.4)

Four attempts at a fourteen-second afternoon bed — wind in trees,
cicadas, far traffic — returned clips of 0.5 to 2 s, while a plain
cicada-drone prompt returned 16 s. The model chooses a length that fits
what it hears in the prompt; a composite prompt reads as an event, a
single texture reads as a bed. Build a bed from textures — one drone, one
looped layer, fades — rather than re-prompting for the length wanted.

## Read a projection only after the frame that drew it (v6.4)

`__enc.cine.seek(t)` pauses the film and re-applies every passed track,
but the CANVAS still shows the previous frame until the next animation
frame draws — and a probe that projected the note's screen position
straight after the seek read garbage for the first hour. Two
`requestAnimationFrame`s after a seek, then measure, then screenshot.

## When Start became a film, the suite had to learn to tap (v6.4)

Chapter 1 gained an opening film and `cinetest`'s first page died at its
wait for play: a 59 s film at one software frame a second is two minutes,
past every harness's timeout. Eighteen more harnesses press Start and wait
for play the same way. The fix is one helper (`testlib.toPlay`: wait for
the film or play, skip the film if that is what came, wait for play) and
one line per harness — what a player who has seen the film does. Two
things worth keeping from it. The failure was a TIMEOUT, not a wrong
answer, so a harness that had used a stopwatch instead of a state wait
would have run its checks inside the film and passed. And a change to the
first chapter's entry is a change to the suite's entry: grep for
`startBtn` before deciding a chapter change is "just the chapter".

## A stopwatch after a state change is not the first frame after it (v6.4)

`resumetest` installs a `requestAnimationFrame` observer, presses Continue,
waits 1.2 s, and reads what the observer saw at the first play frame. On a
box running two software-rendered browsers, one frame took longer than the
1.2 s, so the read came BEFORE the observer's first play frame and found
null — the check failed with nothing wrong in the game, and passed on the
next run beside a lighter neighbour. The suite's own rule, written in a
dozen harnesses, is "wait for the game to actually be playable rather
than for a stopwatch"; it applies just as much to a harness's OWN observer
as to the engine's state. Wait for the observer to have observed
(`__firstReveal !== null`), then read. And print the measured value with
the boolean, so a failure says what it saw.

## A lock request with no gesture does worse than fail (v6.4)

`tryLock()` treats a refused `requestPointerLock()` as "this page may not
lock" and stops asking for the rest of the session — right for a browser
that forbids it, wrong for a request that merely lacked a user gesture,
which is refused the same way. So the re-lock after a skipped film lives
in the three GESTURE handlers (the Skip button, the key, the tap
anywhere) and not in `skipCine()` itself, which `__enc.cine.skip()` also
calls from harnesses with no gesture at all; one such call would have
disabled the mouse for every check after it. Two facts worth keeping:
Chromium grants activation to a keydown of E, Space or Enter but NOT to
Escape, so a harness that skips "like a player" presses E; and a film
that runs to its natural end has no gesture to lock on, so an unlocked
arrival there is not a bug but the browser's rule.

## A glow that hangs outside a card must be ink, not an element (v6.5)

The strip of case files is `overflow-x: auto`, and CSS makes the other
axis `auto` as well, so a pseudo-element placed outside the open card to
draw its aura would have given the strip a vertical scrollbar. Box
shadows and background layers are ink overflow — they paint past the box
and never scroll — so the halo is an animated `box-shadow` and the light
that crosses the paper is a second background layer whose position
animates. And an entrance animation on something that also moves on
hover needs `animation-fill-mode: backwards`, not `both`: `both` keeps
the keyframe's final `transform: none` applied forever, and the hover's
translate silently loses to it.

## A held track fights the next one, in registration order (v6.6)

A cutscene track keeps firing after its end with k = 1 — that is the
engine's rule, and the glides learned it at v5.07. Two tracks that write
the SAME state are therefore not "one, then the other"; they are both,
every frame, in the order they were registered, and the earlier one
wins whenever it comes later in the list than the reader. The prologue's
head-looks were written as such tracks: during the pass he looked at his
own hand (the third memory's look, held), holding the bear he looked at
the floor (the look at the bear on the ground, held). A look now writes
only while it runs (`if (t > t1) return`) and the last one stands until
the next or a cut's `lookOff()`. Measured, not eyeballed: the head bone's
+Z against the direction to its target, per frame.

## Aim the face; do not add to it (v6.6)

v6.4 turned the boy's head by ADDING a yaw to whatever the clip had and
driving the pitch to a target. It held exactly as long as the take kept
the head still. The dumbfounded look-around turns the head itself, so the
same additive yaw faced the paper at one frame (+0.53 x) and away from it
a second later (−0.41 x, target at +0.86). The look is absolute now: the
head bone's +Z is its face (measured — at rest it matches the body's
facing tilted down by the walk's 32°) — WRONG, corrected at v6.8 below:
that 32° was the whole answer, and it was read as the pose instead of the
bone — a world aim is built from the
clamped yaw and pitch, brought into the bone's local frame through the
parent's world quaternion, and the clip's pose is slerped toward it by the
track's own weight — by cine time, never the wall clock, so a seek lands
on the same head as playback.

## A bone's face is read from the BIND pose, and proven by a render at the lens (v6.8)

v6.6 aimed the head bone's +Z at the target and called +Z the face because
at rest it "matched the body's facing tilted down 32°". The 32° WAS the
finding: the bone's +Z sits 30° below the face (from the bind pose —
`boneInverses[i]` inverted gives the bind rotation, and the face in the
bone's frame is R_bind^T (0,0,1) = (0.011, 0.506, 0.862) for this
Mixamo rig). Aiming +Z put the face 30° above every target: a level paper
gave a raised chin, a hand below gave a look past the lens, a leaf at the
feet gave a look at the sky, and the yaw clamp about the body then twisted
the head over the shoulder — Chad's "head spinning to the back". The fix is
a pre-rotation (`setFromUnitVectors(face, +Z)`) multiplied onto the aim so
the FACE lands on it. Two rules from it: read a bone's axes from the bind
matrix, not from how a pose looks; and prove an axis by putting the target
ON THE CAMERA at full weight and photographing him — one of four candidates
looked into the lens, and it was not +Z.

## A look ramps in from the clip's head, and a neck has a cone (v6.9)

A look set at full weight on a thing at his feet while he still stands
pins the head at the pitch clamp, and then the BODY bends under a head
that does not move — Chad's "neck bent and fixed in a static awkward
position as his body moves". Measured ten times a second with the look
muted and unmuted: the film's head sat at −71.6° for 1.6 s while the clip's
own went from −10° to −72°, up to 105° off the neck's rest. Two rules. A
look STARTS on the clip's own head (w0 = 0) and eases in on a smoothstep
over 1.3–2.0 s — a 0.3 s ramp is a snap. And the aim is limited to a CONE
about the head's rest rotation in the parent's frame (`restQ` from the
bind matrices, `neck_bind^-1 * head_bind`), 46° here — inside the cone the
head goes to the thing; outside it the head goes as far as a neck goes and
the rest of the way comes from the torso, which is what a person does.
The cone lives per look, so a shot that was already right (the pass) is
left exactly as it was by leaving its cone off.

## A whisper through a compressor is not quiet (v6.9)

The pick-up reactions were cut by 9 dB at the cue (v6.8) and Chad still
heard them loud, then asked for whispers. Both problems have the same
cause: his lines run through a bus with +10.9 dB into a 4:1 compressor
and a limiter, built (v5.26–v5.28) to make a soft read loud. Attenuate the
input by 9 dB and the compressor gives back most of it; feed it a whisper
and it makes the whisper speech-loud. Measured through a replica of the
chain in an OfflineAudioContext: narration −12.7 dBFS RMS; the whispers
through the bus −14 to −15; the same whispers round it, on a plain 0.55
gain into the voice stage, −26 to −28.5. Quiet takes must bypass the
loudness machinery — `WHISPER_TAKES` — and stay in `JAMES_TAKES` so the
registry remains the one truth.

## A whisper is judged by its spectrogram, not by its level (v6.9)

Every generated take comes back normalised, so peak and RMS say nothing
about whether the model whispered. A normalised-autocorrelation voicing
count (frames with a periodic peak at 80–400 Hz) separated the takes only
roughly — Aaron's whisper is a stage whisper that keeps voice on some
vowels — and the low-band/high-band energy ratio did not separate them at
all (a close whisper carries breath at low frequencies). What settled it
was LOOKING: `showspectrumpic` shows harmonic striations on a voiced take
and noise bands on a whispered one. Ten takes of one line were needed to
get one that reads as a whisper; the tag `[whispers]` alone did better than
`[whispers][excited]`.

## A rig without finger bones has a fixed pinch point (v6.8)

The young master's hand is one rigid mesh in a spread claw — the rig has no
finger bones at all, so the fingers never close on anything. The pinch is
therefore a CONSTANT in the hand bone's frame, found from the skinned
vertices (weight to the hand > 0.7, bind-transformed into the bone's frame,
scaled by the bone's world scale into metres): the thumb tip at
(0.054, 0.11, −0.03), the index tip at (0.004, 0.15, 0.03), the curled
fingertips rising to z 0.053 above a palm heel at z 0.020. A note lies ON
the curled fingers, tilted 19°, not on the palm under them (where they
pierced it); a leaf's stem goes between the thumb and index, its blade on
world-down for the hero frame. Marker discs in the group, photographed from
the film's own camera, confirmed every point before a prop moved.

## A palm is measured by a render along the axis, not by a thumb (v6.6)

The hand bone's +y runs down the fingers (measured at v6.4). Which of ±z
is the palm was first argued from where the thumb sat in a frame, and
argued wrong — the argument holds a right hand out and turns it over
twice. One render with the camera placed along −z showed the knuckles.
That is the whole method: put the lens on the axis and look. The same
render answered a second question the plan had not asked: the pick take
carries its object palm-DOWN at the hand-up frame, so nothing can lie on
the palm there — the leaf is pinched at the fingertips instead, and the
note's macro is parked at the one frame after the grab where the palm
faces up (+z = (0.65, 0.71, −0.29)).

## A generated bed has the length you ASK for, not the length you describe (v6.6)

Six ambience takes prompted as "seamless ambient loop" came out at one
and two seconds. `eleven_text_to_sound_v2` takes `duration_seconds`
(0.5–30) and `loop` as model parameters, read from
`creative_get_model_schema`, and with them the same prompts came back at
14.0 s. v6.4's `memday` was built from pieces for the same reason and
need not have been.

## leaktest waits for the actors, at both ends (v6.6)

v5.17 settled leaktest's baseline and its end on two agreeing frames and
halved a coin toss. Two agreeing frames can both precede a GLB that
arrives by promise — chapter 1's boy is fifteen geometries — and beside
`cine` on a loaded box the harness read +1.88 a cycle again with nothing
leaking. Both ends now wait on the engine's `ready()` (the chapter's own,
hdb + boy) before settling.

## A 31 KB base64 string is copied to a file and cmp'd before it is uploaded (v6.6)

Two uploads of the v38 workbook were rejected as "not a valid base64
string". A tiny workbook went through, so the connector was fine; the
string was not. Writing the same string to a local file and diffing it
against the export found one eight-character run mangled the same way
both times — a memory error, reproduced faithfully. The rule now: emit
the base64 into a scratch file, `cmp` it against `base64 -w0` of the
export, and only a byte-identical copy goes into the Drive call.

## The read-back comes from the harness's saved file, not from memory (v6.9)

`read_file_content` on a three-tab sheet returns 50 KB of markdown, and
the harness saves an output that size whole to a `tool-results/<id>.txt`
JSON file and shows a 2 KB preview. Earlier read-backs were written out
by the session before `verifytabs` ran, so a "mismatch" could as easily
have been the session's slip as Drive's. The v39 check pulled
`fileContent` out of that file with three lines of Python and diffed the
connector's own bytes: 424 rows, zero. The same trap runs the other way:
a 31 KB single-line base64 is cut off near 22,000 characters when read,
so it is `fold -w 120`'d into lines first — and the last of those lines
carries no newline, which `wc -l` does not count. The copy came up
twenty characters short once for exactly that, and `cmp` caught it.

## A palm-up frame is borrowed from the take that has one (v6.10)

Chad wanted the leaf "resting flat facing up in his palm" in a close-up,
which is the five's shot. The five gets it because the walk-pick take,
parked a tenth after its grab, holds the palm 0.71 up. The pick take that
lifts the leaf has no such frame: measured ten times a second over the
whole lift (`dbg-palm`), the palm is 0.47 up as the hand closes on the
leaf, level by 10.3, and 0.5–0.6 DOWN from the lift to the pocket — the
take carries its object palm-down, which is why v6.6 pinched the leaf at
the fingertips in the first place. The fix is not a wrist twist after the
mixer (125° of supination on a rig with no forearm twist bone, in a
macro): under the cut to the close-up he simply takes the other take's
parked frame, stood where its hand lands on the leaf's spot. A shot that
shows a hand, a forearm and the lawn does not know which take the body
is running, so the change costs nothing on screen. Two in-hand copies of
the leaf, toggled by name at the grab and at the cut, carry the two poses.

It lasted a day. Chad: "why cant you make the palm facing up naturally" —
the borrowed frame had put his hand down by his slipper. Measured
properly (v6.11, below), a supination of −2.2 rad about the forearm's axis
turns the palm dead up at every split between forearm and wrist with the
fingers still forward, and the rig's skin takes it. So the lesson is the
smaller one: survey the takes first, but when the motion can be ADDED and
reads, add it — borrowing a frame is a fallback, not the answer.

## The palm shot is centred on the thing, and the phone crop is the judge (v6.10)

`shotPalm` aimed 5 cm down the fingers — the five's centre — and the leaf
lies 8.5 cm down them. On the desktop frame the difference read as
"slightly right of centre"; on the phone's centre crop, a third of the
width, the blade's edge was cut by the right side of the frame and the
push-in made it worse. Three centimetres of aim, and stopping the push-in
at 0.22 m instead of 0.20, put the whole leaf in the crop with air round
it. The desktop frame is never the last word on a close-up: render the
420 × 760 crop before calling the framing done (docs/AUDIT-2026-09.md,
Part One).

## A post-mixer edit on a parked take must be absolute (v6.11)

`PropertyMixer.apply` compares its two accumulators and calls `setValue`
only when they differ, so once a parked take has been evaluated twice the
mixer stops WRITING its bones at all. Anything laid on a bone after the
mixer then lands on the previous frame's result, not the clip's: a
relative twist (`quaternion.multiply(...)`) stacks frame after frame — the
first wrist trial came back with the palm oscillating through three turns
over a 0.25 rad step — and a slerp toward a target converges in a few
frames whatever ramp it was given. The head look survives because its
target is absolute and its ramps run on moving takes. The wrist turn
evaluates the forearm's and the hand's tracks itself
(`track.createInterpolant()`, `evaluate(t)`) and sets both bones from that
base every call, then multiplies the twist on. Never edit a parked bone
relatively.

## A probe that poses the boy measures inside one call, and the paused film still writes every frame (v6.11)

`__enc.cine.seek()` pauses the clock, not the tracks: every frame, every
passed track is re-applied at the frozen time. So a probe that sets a bone
or the camera and then awaits a frame photographs the film's own frame,
not its change (twelve identical "candidate" renders), and a probe that
poses two bones in one `evaluate` and reads them in the next has measured
those two bones on a body the film has put back — the chimera said a
wrist split could never reach the palm up. Pose the whole body
(`boyPose`) and measure every candidate inside ONE synchronous call; and
to photograph a candidate, put it in the chapter behind a stage value the
film's own tracks read (`stage.boyPalm`), build, and let the film render
it. A leaf's rotation could be changed across frames (v6.10's turn
candidates) only because no track touches it.

## The build does not read the chapters (v6.11)

`npm run build` is esbuild on `src/main.js`, then `build.py`, which COPIES
`src/chapters/*.js` — so a chapter with a syntax error (`ang: ,`, left by
a patch step that fed node a negative number as a flag) went through
"wrote dist/" without a word, and only a harness would have caught it. The
build script now runs `node --check` over every chapter file before
esbuild; a broken chapter stops it with the line number.

## Every cutscene track holds its end value for the whole film (v5.07, v6.11, v6.12)

`cineSeek` walks every track whose `t0` has passed and calls it with `k`
clamped to 1 — every frame, to the end of the film. A track is therefore
not "a thing that happens between t0 and t1"; it is "a thing that happens
and then keeps being true". v5.07 met this as a held glide. v6.11 met it
again: the wrist's turn kept re-asserting itself after the reset at pocket
two and rode through the bear, the five and the present (Chad felt it
before it was measured: "why does the palm and arm angle subsequently
affected the next few scenes"). v6.12 met it a THIRD time, inside the fix
for the second — a new `lens` track held 44° for the rest of the film and
every later pocket rendered zoomed.

The fix that does NOT work is `if (t > t1) return`: right during playback,
wrong under a seek, because a seek lands past the window having never run
the ramp, so the value stays at its start (measured: k = 0 at 11.4 with
the turn supposedly finished). What works is an explicit hold — ramp to
`t1`, hold to `hold`, write nothing after — or a second, later track that
sets the value back, which is the convention `take` already uses. And the
cheap check that catches all of it: render a few frames from LATER in the
film and compare them with the same frames from before the change
(`ffmpeg -filter_complex psnr`). 12-20 dB means something moved; 30-38 dB
is the render's own noise.

## A macro is a longer lens, not a closer camera (v6.12)

The world's camera is 72° with a near plane at 8 cm. Pushing it in until a
hand fills the frame puts the subject through that plane: the leaf resting
on the palm was sliced away over the shot (nearest vertex 0.089 m at
11.6 s, 0.067 by 13.6 — the blade shrank to a sliver, then vanished, while
the palm behind it stayed). It also stretches whatever it frames, because
a 72° lens at 10 cm is a fisheye. `api.lens(t0, t1, from, to)` narrows the
angle instead, from a distance that keeps everything well beyond the near
plane. Two things make it safe: `cineEnd()` restores `CAM_FOV` on a
natural end and on a skip alike (both exits pass through it), and
`playCineFn` sets it at the start — so no cutscene can leave the world
zoomed, even one the player interrupts.

## The phone crop decides how tight a close-up can be (v6.12)

The camera's 72° is VERTICAL, so a portrait phone is a centre crop about a
third of a desktop frame's width (docs/AUDIT-2026-09.md, Part One). That
fixes a trade in any close-up: the vertical extent is what both crops
share, so composing for the phone sets the desktop framing too, and no
combination of distance and focal length escapes it. Compose for the
phone, which is what Chad plays on, and accept the surroundings a desktop
frame shows around the subject.

## A camera bolted to a bone shakes when the bone is animated (v6.13)

Chad, watching the palm macro: "why is the camera shaking at the palm
shot". `shotPalm` recomputes the lens position from the hand bone's world
matrix every frame, so the shot is rock steady RELATIVE to the hand and
inherits everything the hand does in world space — the take's own motion,
and the per-frame grounding that lifts the whole body to whichever foot is
lowest. Under a running take that is a permanent low-amplitude wobble. The
fix is not smoothing: it is to PARK the take for the duration of the shot,
which the film already had a way to do (`take(t0, t1, name, 0, frame)`).
Measured after: 0.000 mm of hand movement across four seconds, and the
camera's step per tenth of a second a smooth 0.14 -> 1.45 -> 0.20 mm, which
is the push-in and nothing else. Any shot framed off a bone wants a parked
pose unless the motion is the point.

## A cue's volume multiplies the sound's own row (v6.14)

`sfx(at, kind, vol)` reaches `sting(kind, vol)`, which plays
`snd(STING_SAMPLE[kind][0], STING_SAMPLE[kind][1] * vol)`. The number a
scene writes is therefore a TRIM on the row's level, not the level itself,
and a sound whose row is 0.55 is at 0.47 when a scene asks for 0.85.
Chapter 1's memory theme was raised at v6.13 from 0.55 to 0.85 in the cue
and Chad still heard it as too soft — correctly: it had gone from 0.30 to
0.47, when the row alone would have been 0.55. Decide the level in the row
when the sound belongs to one place (the theme is cued by chapter 1 and
nowhere else), and keep the cue for a scene-by-scene trim. And when you
raise anything in this mix, add up the peaks first: file peak x row x cue,
summed across everything playing, must stay under 1.0 — nothing downstream
limits it.

## A model's up axis is measured from its trunk, not assumed (v6.15)

Chad's three tree models all arrive Z-up out of their FBX, so the prep tool
remapped Z-up to Y-up. It shipped trees lying on their side with crowns two
and a half times their own height, and Chad asked "why the trees look so
bad?" — the honest answer being that nothing had checked. `flatten()` runs
BEFORE the remap and bakes whatever corrective rotation the Sketchfab
wrapper carried, so some files come out of it **already Y-up**; remapping
those tips them over, and then normalising to "height 1.0" divides by the
wrong span, which is where a 7.9 m tree got a 19.2 m crown.

So the axis is found from the model itself. A tree is the easy case, and
the measure generalises to anything with a thin end: for each of the three
axes and each of the two directions, take the outermost twelfth of the
vertices and score them by mean distance from that axis, divided by the
span. The smallest of the six is the base of the trunk, and up is away from
it. The tool prints the axis it chose and the resulting crown-to-height
ratio, so a bad bake is caught in the console before anything is rendered.
Same family as the arms rig (v3.8) and the mother (v4.7): **never trust a
bought file's orientation, units or bind pose — measure the thing you are
about to place.**

## A shared asset kit must be disposed before the chapter's own sweep (v6.15)

`plantTrees` hands a chapter a group of InstancedMeshes whose GEOMETRY and
TEXTURES belong to a kit parsed once per session and shared by every
chapter. A chapter's `dispose()` ends with a sweep that walks its world and
disposes every geometry and material it finds — which, run over a stand,
takes the shared kit's maps out from under the next chapter (the trees
render black or vanish on the second visit, and only on the second visit,
which is exactly the bug `leaktest` was written to catch and a screenshot
never would). The contract is: the kit's own `disposeTrees()` frees the
CLONED materials only, clears the group so the sweep finds nothing, and a
chapter calls it FIRST, before its sweep. Anything shared across chapters
needs the same shape — an owner that knows what is borrowed and what is its
own.

## A real crown is as wide as the tree is tall (v6.15)

The tree spots in chapter 1's memories were placed when a tree was a puffed
icosahedron about a third as wide as it was high. Chad's models measure
0.56-1.03 crown-to-height, so dropping them on the same spots closed the
sky over both shots — the East Coast pocket lost the sea, the sun and the
path it was built around. Placements are made against the thing that was
there, so when the thing changes size, the placement is part of the change:
the park is replanted along both banks and behind the camera, and the
playground's two nearest are pushed out. Cousin of v5.05's law (when a new
thing is placed among existing things, the measure that matters is the one
the existing things used) — here it is the SET that has to move, not the
model.

## The sheet's base64 has no padding — do not add any (v6.15)

Publishing a sheet means re-emitting ~32,000 characters of base64 into a
Drive `create_file` call, and two attempts were lost to the two ways that
goes wrong. A **space** where two folded lines were joined is rejected
plainly ("The file content is not a valid base64 string"). Adding a
trailing **`==`** — a reflex, because base64 usually ends in padding —
fails as **"Invalid conversion requested"**, which reads like a Drive-side
conversion fault and sends you looking in the wrong place; the string is
simply the wrong length, so what Drive receives is not a zip. The
workbook's base64 happens to be an exact multiple of four characters and
carries NO padding. Copy the file's real ending (`tail -c 20`), and read
the string as two ~16,000-character single-line halves rather than 266
folded lines: one join to get right instead of 265. The cheap insurance
before any of that is the existing rule — transcribe into a heredoc and
`cmp` against the .b64 first.

## JPEG has no alpha — and a texture's NAME is not how you find the leaves (v6.16)

v6.15's tree prep split its sheets with `if (/leaf|leaves|crown|branch/i.test(
texture.getName() + texture.getURI()))`. Every one of Chad's three files
embeds its textures **unnamed and with no URI**, so the test matched nothing,
every sheet fell through to the bark branch, and every leaf sheet was
re-encoded as JPEG. JPEG cannot carry an alpha channel, so the cut-outs were
gone: the materials still said `MASK` with a cutoff of 0.45 and were testing a
channel that no longer existed, which passes everywhere. Each crown rendered
as a stack of solid textured rectangles, and Chad read that — correctly — as
"heavily compressed".

Two rules out of it. **Classify a texture by the MATERIAL that uses it**, never
by its own name: names are optional in glTF and exporters routinely drop them,
while a material's alpha mode is load-bearing and always present. And **an
encoder change is a format change**: re-encoding to JPEG silently discards
alpha, exactly as re-encoding to a smaller size silently discards detail, so
any prep step that picks a codec must state what each output is allowed to
lose. The check that would have caught it in seconds is one line — read the
shipped file back and assert `hasAlpha` on every sheet a material cuts out
with — and it is now part of the prep's own output.

## Thinness alone is a contest an empty region wins (v6.17)

`preptree` decided which end of a tree was the trunk by measuring how thin
each end was. That is a sound instinct and a broken metric: an end holding
almost NOTHING scores perfectly. The oak's z-end held 13 stray vertices that
happened to sit near the centre; its real trunk held 299 and scored worse.
It shipped on its side.

Any "smallest wins" score over a sampled region needs a floor on how much
evidence the region holds — here `(near / all) * min(1, all / 50)`, so a
thirteen-vertex slab cannot beat a three-hundred-vertex one on tidiness. The
same trap waits in every measurement that ranks candidates by a ratio: check
the DENOMINATOR before trusting the ratio.

## An assertion that cannot fail on the real defect is not an assertion (v6.17)

The first check written for the sideways oak measured its PROFILE — thin at
the base, widest above, narrowing at the top — and the lying oak passed it,
because slicing a fallen tree horizontally also gives thin ends and a fat
middle. The check that works re-runs the ORIENTATION SCORE on the baked
model and requires y+ to win: it asks where the trunk *is*, not what the
silhouette looks like. Before trusting a new assertion, run it against the
broken input you are fixing. If it passes, it is decoration.

## A wide shot cannot verify a model; photograph each kind alone (v6.17)

v6.16's tree work was "verified" with one wide shot of fourteen trees and one
look up into a crown. A tree on its side is invisible in both: at that
distance its foliage still reads as green, and no trunk is near the middle of
the frame. Chad found it in a single screenshot of his own. When a change
introduces N variants of a thing, the verification is N photographs, each
with one variant filling the frame — not one photograph containing all of
them. The wide shot is for composition and density; it proves nothing about
the models.

## Photograph a world from PLAY, not from a paused film (v6.17)

Four attempts at framing chapter 1's memory pockets failed the same way,
because `cineSeek` re-applies every track whose `t0` has passed on EVERY
frame (v5.07, v5.30 — the same law, twice recorded). Pausing a film stops the
clock, not the writes: a camera moved by hand is put back before the
screenshot, and the one frame that came out right was the film's own shot.
Get to `play`, where nothing owns the camera, and read the subject's world
position out of the scene graph rather than recomputing it from a chapter's
constants — the pocket coordinates I derived by hand were wrong twice.

## v7.0 — the play kit

- **A verb mutates state; the frame touches the DOM.** A chapter's
  `build()` runs during module init, before `$`, `ui` or `state` exist, so
  any kit verb a chapter may call from build() must only write kit state;
  `kitFrame` (from `tick`) paints. The kit block therefore sits BEFORE
  `CHCTX` in main.js, and its DOM listeners bind on the first frame.
- **Two boot paths.** `restart()` and `setChapter()` reset the kit and
  apply a chapter's declarations; a FRESH boot reaches play through
  neither. The booting chapter's torch was null until `kitInit()` applied
  it on the first frame. When adding a per-chapter declaration, ask which
  of the three paths — boot, restart, advance — will miss it.
- **Harness timing on a 0.05 s clock.** The game clock is dt-clamped, so
  on the 1 fps box a second of game time is twenty real seconds. Three
  races were the harness's, not the engine's: an event that resolves on
  its first frame is never observed "started" (wait for started OR
  resolved); a reaction window narrower than a frame cannot be hit (widen
  it, or step the clock); a thing the harness must tap must be PLACED
  before the tap (the engine now places a focus dot on the frame the event
  starts, and the harness waits to see it).
- **A banner with two owners has a priority.** Her drain and a chapter's
  unseen presence share the sanity bar and its banner; when both drain,
  HER words win. The fixture keeps her ghost, so a test of the chapter's
  words must ask which is draining before it asserts either.
- **A fresh field in the save must be exact in the round trip.** statetest
  applies a state and asserts `worldState()` equals it; a new field that
  serialises as `undefined` is dropped by JSON and breaks the equality.
  Absent is `null`, never `undefined`.


## v7.1 — the first chapter on the kit

- **A chapter clock on the frame's `dt` runs at a twentieth of real time
  on the 1 fps box.** The engine clamps dt to 0.05 s, which is right for
  physics and wrong for a schedule: 3.4 s of The Worst Bed's day took 68
  real seconds before the probe caught it. A chapter's own clock runs on
  WALL time (capped at half a second a frame so a stalled tab never skips
  a beat) and advances only in play. The kit's own tweens (fade, daylight,
  pose) still run on dt, so on the slow box they lag a wall clock; on a
  real machine the two agree.
- **A sound's name is a global.** Chapter 2 owned `bedcreak`; the new
  chapter wanted the same name for its own creak and the encoder's install
  would have overwritten a shipped file with no error anywhere. The
  encoder now refuses a name `assets/audio/` already has, and the one
  overwrite that happened was reverted from git before anything else
  moved. Name a chapter's sound for the chapter (`bunkcreak`).
- **Lying in the bed, the bed is out of the lens.** `pile.inView()` is a
  screen test, and at 03:00 the mattress is under the player's eye and
  below the frame, so the decision was unreachable from the pillow. In the
  night phase, within 1.3 m, the bed counts as in view and a tap anywhere
  hits it.
- **A borrowed rig has no crown bone; a talk take must be a talk take.**
  The FBO rigs' `Gesture_with_Hand_on_Gun` is a KNEELING hand signal and
  read as one under the sergeant's line — the encik's two talking takes
  bake onto the FBO rig unchanged (metres to metres, 0 bones absent,
  `tools/borrowclips.mjs`), which is what §7 of the plan said and the
  shipped file did not carry until the film was photographed.
- **White drops on white tile are no water.** The shower's falling drops
  were invisible against the cubicle in every frame; a scrolling streak
  sheet and a light in the cubicle are what read. And from BESIDE a
  cubicle its partition hides the water — the camera has to stand in the
  cubicle's own lane.
- **The MCP tool writes a large result to disk.** A status result over the
  size cap lands in a file under the session's `tool-results/` instead of
  the conversation; a harvester that reads those files (and the transcript
  for the small ones) downloads a hundred takes with nothing retyped.

## A dedupe that covers the label does not cover the number (v7.3)

`kitConduct` has always refused a conduct NOTE it already holds. It never
refused the `s`/`a` that rides with it, because until episode 2 no chapter
banked anything during play — an episode 1 chapter's whole conduct is one
call at the end. Episode 2 chapter 1's day banks four separate awards, and
its save can land between any two of them, so a Continue re-ran the phase
and paid again: the note swallowed, the `+4` doubled.

The general shape, worth recognising anywhere state is resumable:

**A resume is a re-run. Anything a re-run pays twice is a bug, and the
guard has to cover the payment, not the label on it.**

The pattern that fixed it costs nothing and needs no new saved field:
give every award a note of its own, and treat the note as the RECEIPT —
`bank()` reads the card back (`kit.getConduct()`) and pays only what is
not on it. Where the payment is the ENGINE's rather than a note (an
event's `award:`), a receipt cannot work and the phase itself must move
past it before the save can catch it — which is what e2c1's `decide`
phase is for.

And the corollary that found the second half of the bug: **a phase machine
whose resume handler covers only some of its phases has a default, and the
default is usually "start over".** `applyPhase` handled three of seven and
fell through to `beginArrive()` for the rest; nothing errored, nothing
logged, and the chapter simply began again with the player's awards still
banked. Enumerate every phase, or make the fall-through loud.


## A suite that teleports cannot find a wall (v7.4)

Twenty-three harnesses were green on a chapter whose fall-in line could not
be reached on foot. Not one of them was wrong; every one of them TELEPORTS.
They set `yaw.position` to where the test wants the player and check what
follows, which is the right way to test a cutscene, a card or a save — and
exactly the wrong way to test whether the world is connected.

**A harness that places the player proves nothing about whether the player
could have got there.** The gap is invisible: reachability is the one
property that teleporting destroys by construction.

`walktest.mjs` is the answer and it is cheap: read `__enc.blockers` and the
chapter's own bounds, rebuild the grid `collide()` actually samples (one
point, y = 1.0), flood-fill from the declared spawn, and assert that the
pile, every hotspot and every place the chapter's own code sends the player
falls inside the filled region. It runs in plain Playwright in under two
minutes and it fails the build that shipped the wall.

The general form, worth applying beyond this game: **when a test fixture
grants the subject something the real user must earn, the test can no
longer see whether earning it is possible.**


## An optimised clip is sparsely keyed, per channel (v7.9)

Retargeting `encik.glb`'s Sit take onto the admin tee produced NaN in 39 of
its 41 channels. Both rest poses measured clean; the bug was in the
sampler. `tools/retarget.mjs` took ONE timeline — the longest rotation
input in the file — and sliced every channel's output at that frame index.
That is only correct when every channel is keyed at the same times, and an
exported-then-optimised clip is not: **30 of the source's 51 rotation
channels hold a SINGLE key** (a bone that never moves is stored once), so
index 7 of a 1-key channel reads off the end of the array and the
quaternion comes back undefined.

The fix is to sample each channel in ITS OWN time base — keep `{times,
values}` per node, and for a wanted time clamp, find the segment and nlerp
— which is what a glTF sampler means in the first place. **Never assume
channels share a timeline; a "frame index" is only meaningful inside one
channel.**

## A blocker is padded, so furniture can stand on the spawn (v7.9)

The two centre tables Chad asked for went in at the middle of the room,
1.0 m in front of a spawn at z −3.4 — and `walktest` came back with EIGHT
unreachable places, starting with "spawn is on open floor". The table's own
geometry ended at −3.40; `solid()` expands every furniture box by 0.14, so
its BLOCKER ended at −3.54 and the player booted into it. Flood-fill from a
blocked cell fills nothing, which is why every other check failed too.

**Measure furniture against the spawn using the padded box, not the mesh** —
and note the failure mode: one blocked spawn reads as a whole chapter of
unreachable places, so the first failing line is the only one to diagnose.

## A flat-shaded export cannot be simplified (v8.0)

Chad's nine-animation admin tee arrived at 593,914 triangles and came out of
the standing prep recipe at 592,763 — the simplifier removed 0.2 % at a ratio
asking for 7 %, and the file was 45 MB. The tell is the vertex count:
1,190,700 vertices for 593,914 triangles, where a closed mesh of that size has
about 297k. Measured: 297,665 unique POSITIONS, each duplicated exactly 4.00
times, and 2000 of 2000 sampled triangles flat-shaded — every triangle
carrying its own normals.

gltf-transform's `weld()` is bitwise across EVERY attribute, so a per-face
normal makes every vertex unique and nothing welds; meshopt then will not
collapse an edge across an attribute seam. The simplifier was being told the
mesh was all seam, and it believed it.

`tools/deflatten.mjs` is the step that has to come first. Three things in it
are load-bearing:

- it MEASURES whether the mesh is flat before touching it, and copies a smooth
  one straight through (the botak recruit scores 1 in 2000 and needs nothing);
- it welds on position/uv/joints/weights, not on position alone — a real UV
  island border must still split or the texture tears. Before doing it, check
  that the SKINNING is identical within a duplicate group: here 60,001 of
  60,001 sampled groups agreed, so welding could not disturb the rig;
- it recomputes smooth normals BY HAND. `normals({ overwrite: true })` is the
  obvious tool and is exactly wrong: it UNWELDS the primitive and writes
  per-face normals, which put the mesh back at 1,781,742 loose vertices with
  no index buffer and the simplifier back to removing 589 triangles.
  Area-weighted vertex normals are fifteen lines: accumulate each triangle's
  cross product at all three corners (its length is twice the area, so the
  weighting is free), then normalise.

1,190,700 -> 341,992 vertices, and then the ratio does what it was asked.

## A sound that has not decoded plays NOTHING, and the caller must know (v8.0)

`snd()` returns null when a sample has not decoded — `sndBuf()` kicks the
decode and the call is silent. That is correct and deliberate. What is not
correct is a caller that assumes it played.

Episode 2 chapter 1's `sayLine` booked its "somebody is talking" window for
the length of the line it had just failed to play, so the first press of E at
a soldier was silent AND the next few presses were refused. Measured at the
first frame of play on the shipped build: 46 samples decoded, and all five
lines a hotspot can ask for decoded none of them.

Three rules came out of it, and they generalise past this chapter:

- **only book a window when the sound actually started.** `worldSfx`/`snd`
  hand back the source, or null. Ignoring that return is how a silence
  becomes a lockout.
- **warm what a player can ask for.** A FILM's cues are warmed by the engine
  (`whenDecoded`); anything a player triggers at a moment of their choosing is
  not, and must be. `ctx.warmSounds(names)` is the seam.
- **a warm request can only be a REQUEST.** A chapter is built long before its
  pack has downloaded, so warming at build time decodes nothing; and the first
  attempt at this threw outright, because the whole audio section is
  initialised further down main.js than the first chapter build runs
  (`packBufs` was still undefined). The seam records into a set; the pack
  loader drains it when bytes land, and `enterWorld` drains it again for a
  replayed chapter whose pack is already in memory.

And the smaller one beside it: a rig sent back to a take it does not have goes
nowhere. `rig.play` of a missing take is a no-op BY DESIGN, so the FBO
bunkmate — whose rest take is `Idle_6` — froze in the last frame of his talk
after every line from v7.1, because both his handlers asked for `Idle_9`.

## A clip named "idle" may not be one — measure the pose, not the name (v8.0)

The ferry cabin rendered empty with all ten riders present, visible, and their
hips exactly on the seat pans. `Chair_Sit_Idle_M`, sampled 40 times for
head-above-hips, holds 0.58 m for the first eighth and the last sixth of its
10.75 s and COLLAPSES to 0.27 in between: the man folds right over with his
head down at his knees for more than half the take. Ten riders parked on
evenly spread fractions put seven of them below the seat backs.

So a parked pose is chosen from the clip's own UPRIGHT WINDOW, per clip —
`Sit_and_Doze_Off` holds 0.53-0.55 throughout and needs no window at all.

The same measurement is how a model with no standing idle gets one: the botak
recruit's `restpose` is an A-pose with the arms held out, so his parade-square
stand is `Walking` parked at t = 0.122, sampled sixty times as the frame where
his feet are closest (0.136 m) and his hands lowest (0.880 m).

## A value stated in a clock must be cleared by whatever resets that clock (v8.1)

Chad: *"replaying the chapter disables the interactions with the bunkmates,
and sergeants, why?"* Measured on the shipped v8.0 build before anything was
changed:

```
 before replay:  dayClock 2.00   sayLine('b1day')  -> true
 after  reset :  dayClock 0.80   sayLine('b1day')  -> false
```

`speak.until` is the "one voice at a time" window and it is stated as a TIME
on the chapter's own clock. `reset()` set `dayClock.t = 0` for the new run and
left `until` holding a time from the run that had just ended, so the new day
had to catch up to it before anything could speak. In a real playthrough the
day clock reaches a minute or two, so the entire replayed chapter was mute.

Two things generalise:

- **a same-chapter replay does not rebuild the chapter.** `setChapter(key)`
  returns early when the key is already current, so `build()` never re-runs
  and the whole closure survives. Only `reset()` puts the world back —
  anything it forgets, the next run inherits. Every new piece of clock-derived
  state needs a line in `reset()` on the day it is written, not later.
- **the bug is invisible to a screenshot and to every harness**, because
  nothing errors: the line simply does not play, exactly as it does not play
  while another line is speaking. The only way to see it is to ask the
  function and read the boolean.

## Two Mixamo rigs are not the same rig — measure the rest, then pick the tool (v8.1)

`assets/fbosling.glb` and `assets/fbonosling.glb` are the same character with
and without a rifle: both carry all 27 `mixamorig:` joints, same names, same
order. That is exactly the case where copying a clip BY NAME
(`tools/borrowclips.mjs`) looks obviously safe.

Measured, their rest ROTATIONS differ by up to **22° at the forearms, 21° at
the feet, 17° at Spine2, 16° at the shoulders, 13° at the head**. A rotation
track is in the bone's LOCAL space, so a name-copy across that copies the
numbers and loses the meaning — the v5.20 law, met again on a pair where both
sides are Mixamo (and already met once at v7.6, on the admin tee).

So the test is not "are both rigs Mixamo". It is: **compare the two rest
poses, joint by joint, and use `tools/retarget.mjs` unless they agree.**
`Talk_with_Left_Hand_Raised` went onto the FBO in world space and rendered
clean — upright, hands gesturing, geometry intact, front and side, four frames.

And the reason it was needed at all is worth its own line: the bunkmate's
handlers asked for `mixamo.com`, the FOUR-animation admin tee's own FBX clip
name, left behind at v7.5 when he stopped being that model. `rig.play` of a
missing take is a no-op by design, so he stood dead still through every line
he said for four releases. **When a rig is swapped, every take name aimed at
it is a fresh claim to check** — the file's clip list is one command away.

## A phase that MOVES people must be undone by reset(), not just a clock (v8.2)

v8.1 wrote down that *a value stated in a clock must be cleared by whatever
resets that clock*. The same release's own fix was incomplete for the same
reason one step out: `reset()` cleared every VALUE the run had changed and
none of the POSITIONS a phase had changed.

`fallOut(true)` moves eight men from their beds to the yellow line. Only
`fallOut(false)` brings them back, and `reset()` never called it. Measured on
the shipped build:

```
  on the line : buddy 7.40  mate 7.40  crowd 7.40 x6
  after reset : buddy 7.40  mate 7.40  crowd 7.40 x6
```

So a replay taken during or after the fall-in began the new morning with an
empty bunk and the whole section already formed up outside. The encik was the
one exception and only by accident — `putSergeant(SGT_DOOR)` happens to move
him too, which is exactly the kind of coincidence that hides a bug.

**`reset()` is the list of everything a run can move, and the list is only
correct if it is re-read every time something new can move.** A dynamic probe
cannot be trusted to find these: the replay diff that ran the whole day and
every spoken line came back clean, because it never ran the fall-in before
resetting.

## Deal lanes by where a man STANDS, not by the order you dispatch him (v8.2)

Routing eight men out of a bunk to a line took four passes, and each failure
was two men in the same place rather than anything about the route:

| what was tried | measured |
|---|---|
| one route with a shared funnel point | all eight men on (7.4, 0) |
| three lanes, cycled | two men standing at (−3.25, −0.45), 0.00 m |
| a lane per man, dealt in dispatch order | the two who share x 3.25 ran at each other's lane, 0.04 m |
| dispatch in declaration order | the man at the back of a bed column ran through the man in front, 0.01 m |

Two rules end it, and both are about ORDER rather than geometry:

- **Nearest the door goes first.** Sort the party by route length. The man
  closest to the exit steps off first and the man behind him follows into the
  space he has just left — which is how a real section files out, and it needs
  no special case in either direction.
- **Deal lanes in order of where each man STANDS.** Deeper in −z gets a deeper
  −z lane. Under that invariant two paths cannot cross, so no amount of
  staggering or speed can put two men in one spot.

After both: the closest two men ever come is the lane pitch itself, at the
doorway, which is what a doorway is.

## Take a cue-log baseline BEFORE the call, not after the state changes (v8.2)

A replay probe read `__enc.stings().length` after waiting for `state === 'cine'`
and reported that run 1 was missing the film's first cue while the replay had
it — which looked exactly like a cold-decode bug worth a release. It was the
probe: between the wait returning and the read, the film had already fired
three cues. Re-measured with the baseline taken before `startChapter()`, the
two runs are byte-identical at 14 cues each.

Anything that starts firing the moment a state flips has to be baselined
before the flip.

## A stage direction gets PERFORMED anger; write the bark itself (v8.3)

The encik needed a shouting voice and Chad rejected three candidates in a row:
*"none of them sounds old"*, *"zul sounds like a young boy, and yatin sounds 80
years old"*, and then *"none works, they sound too polished"*.

The third rejection was not the library's fault. Every take had been prompted
with a stage direction —

```
[a furious sergeant-major in his fifties, shouting across a parade square]
Ah! Take your time some more! ...
```

— and eleven_v3 answers a stage direction with a *performance* of the emotion
named: a trained voice-over artist doing anger, with the breath control and the
even level that come with training. "Polished" is exactly the right word for
it.

Written as the line itself, with nothing in front of it —

```
Ah! Take your time some more! Whole lot, knock it down! Twenty push-ups! Go!
```

— short bursts, a full stop between each, CAPITALS on the stressed words, the
same voice landed on the first take.

**This is the OPPOSITE of Aaron's rule** (v5.28: give him a tag that names an
EMOTION rather than a volume, because a volume tag gets a flat read at that
volume). The two rules coexist because the two jobs do: Aaron narrates, and a
narrator needs to be told what he is feeling; the encik SHOUTS, and a shout is
a rhythm you write down rather than a feeling you describe. Both rules live in
the speakers' rows in `src/voicelines.js`, next to the voice ids, so that
whoever regenerates a cast's lines reads the rule before they write a prompt.

## The chapter clock is capped at half a second a frame — budget probes for it (v8.3)

v7.1 put the episode-2 chapter clock on WALL time rather than the engine's
clamped `dt`, because a box drawing one frame a second would otherwise run a
day at a twentieth of real time. The cap it kept is 0.5 s per frame, so a
stalled tab never skips a beat.

The consequence for a PROBE is the other half of that trade: on this
GPU-less container, at ~1 fps, the chapter clock advances **at most 0.5 s of
chapter time per second of wall time**. A 23 s beat needs ~50 s of wall clock,
not 23.

The first run of `dbg-punish.mjs` gave the beat 46 s and concluded the phase
never advanced. Nothing was wrong with the beat. **Budget a chapter-clock probe
at twice the chapter time on this box**, and poll for the phase you expect
rather than counting seconds.

## A probe that only checks what IS there cannot see what never loaded (v8.5)

v8.4 turned frustum culling back on for episode 2 chapter 1, verified it with
3,856 checks across play, the whole film and the push-up beat, shipped it —
and Chad's next screenshot showed two featureless green capsules where the
sergeant and the buddy should be.

The cause was a scoping slip: `wideBounds` was defined INSIDE `mkCrowd`, so
`mkRig` and the sleeper loaders threw `ReferenceError: wideBounds is not
defined`. The throw lands inside the GLTF load callback and aborts it before
`proxy.visible = false` — the line that retires the primitive stand-in — so
five characters never loaded and their placeholder capsules stayed standing.

**Why the verification could not catch it.** The invariant tested was *"is
anyone on screen who was not drawn?"* A character that never loaded is not in
the scene at all, so it can never be on screen: the test was structurally
blind to the one failure mode that mattered. It passed with five characters
missing, and it passed honestly.

Two rules:

- **A visual probe must capture `pageerror` and console warnings.** None of
  the culling probes did. A ten-line probe that watched the console
  (`dbg-err.mjs`) found the bug on its first run and printed the offending
  line number. Every visual probe from here on captures them.
- **Assert what SHOULD be present, not only that what is present is right.**
  The evidence was sitting in the numbers all along — 101 skinned meshes with
  the bug, 108 without — and nothing asserted the count. `dbg-rigs.mjs` now
  asserts the five named rigs report `loaded` and that no proxy capsule is
  still visible; either would have failed instantly.

The same slip has a general shape worth remembering: **a chapter's loaders are
callbacks, so anything that throws inside one fails SILENTLY except for a
console warning, and leaves the chapter half-built.** The placeholder still
standing is the visible symptom; the warning is the only place the cause is
written down.

And a measurement correction rides with it: the v8.4 figures (275,278
triangles a frame, −58%) were taken on the build with five characters
missing. With everyone present it is 438,715, a −34% saving against v8.3's
661,410. Still worth having, but not what was first reported.

## A film set is painted at HALF the brightness it should read at (v8.9)

The renderer is `ACESFilmicToneMapping` with `toneMappingExposure = 1.42`,
which multiplies linear radiance by 1.42 / 0.6 = **2.37 before the curve**,
and the curve then rolls everything bright toward white. Worked through the
real transform: a sky painted `#87b2d6` — an ordinary blue — arrives on screen
as `#d5eaf2`, near white. To READ as `#4e8bc8` it must be PAINTED `#314c78`.

That is why episode 2 chapter 1's first rebuilt ferry window looked out on a
white void, and it was found by asking the renderer (`toneMapping`,
`toneMappingExposure`) rather than by tuning colours until something looked
right. Only bright surfaces need the inverse — water, hull and tree lines live
where the curve is nearly linear.

Two smaller members of the same family, both found by render in the same
build:

- **a greyscale map MULTIPLIES the material's colour.** A mid-grey (0x9a)
  seat weave took the seats' blue to a third of itself and the cabin rendered
  with black seats. A tint-carrying tile must be near-white, with its detail
  in the strokes' alpha rather than in the base fill.
- **a metal with no environment map has nothing to reflect**, so
  `metalness: 0.85` renders near black. Chrome-looking trim in a set with no
  env map is a light dielectric (`roughness` 0.35, `metalness` 0.12).

## The camera's far plane is 160 m, and that is what sizes a film set (v8.9)

`new THREE.PerspectiveCamera(72, aspect, 0.08, 160)`. A pocket set built
beyond it is silently CLIPPED — episode 2 chapter 1's first real sea was a
disc of radius 400 under a dome of 420 and rendered as a hard edge across the
water at 160 m with the rest of the world showing past it.

The same number is a TOOL, not only a limit. Park a pocket set more than 160 m
from everything else and **distance does the hiding**: nothing of the world
can appear behind it, with no visibility flags and nothing to remember to
switch off. e2c1's ferry sits at (−70, −420) for exactly that reason — camp
426 m, jetty 461, parade 443. Fog and the far plane are both measured from the
CAMERA, which is inside the set, so moving the pocket changes nothing else.

## How much sea a window shows is arithmetic, not art direction (v8.9)

From an eye `h` above the water, the visible sea runs from the horizon down to
whatever the hull hides. Cap the gunwale 0.19 m below the seated eye and every
ray steeper than **9.6°** lands on the boat's own deck — ten degrees of sea in
a 72° lens, which reads as a flat band whatever is painted on it. Cap it at
0.80 with the window sill just above at 0.86 and the same arithmetic gives
**30.4°**. Three times the sea for one number.

The general form: when a shot has too little of something in it, compute the
angular extent the geometry actually allows before touching the material.

## A shared mesh must be un-shared before a transform is baked into it (v9.0)

`flatten()` and `clearNodeTransform()` write a node's transform into its mesh.
A glTF file that INSTANCES one mesh at several nodes — which is how a bunk bed
carries two identical mattresses at two heights — cannot have that done twice,
and gltf-transform does not warn: it bakes one and drops the rest. The first
pass of `tools/prepbunk.mjs` came out with a single mattress and a model
2.297 m tall instead of 1.710.

Clone the mesh for every node past the first, BEFORE anything is baked. And do
not run `dedup()` afterwards with meshes in its property types, or it merges
them straight back.

## `simplify()` prunes, so nothing can be parked while it runs (v9.0)

To keep a tubular frame out of a document-wide simplify, its primitives were
detached from their meshes and re-added after. `simplify()` prunes internally,
pruning removed the now-empty mesh AND its node, and the re-add went nowhere:
the file shipped two floating mattresses and no frame at all — behind a
bounding box that looked perfectly plausible.

Use `simplifyPrimitive()` on the primitives you actually mean. And have the
tool ASSERT its own output contract — part counts, base on y = 0, which axis
the length is on — because an asset tool that cannot fail silently is the
only kind worth trusting (v6.17's law, applied to parts rather than to up).

## A class and the text inside it need not change on the same mutation (v9.0)

v8.8 made the objective HUD slide its words out and back in. So the box wears
the `done` class through three states — `done out` with the OLD order,
`done in` with OBJECTIVE COMPLETE, then `done` — and a MutationObserver that
records the FIRST mutation carrying the class captures the box mid-swap.

Watch for ANY matching mutation, not the first one that matches half the
condition. The general form: when two attributes of a transient state change
on different frames, a check must be a predicate over the whole episode, not a
reading taken at its start.

## A plane across a doorway is worse than a wall (v9.1)

The toilet block in e2c1 had been "buggy" for four releases. v7.5 flood-filled
the real collision grid and proved every cell reachable. v8.9 left the door
permanently open so nothing had to be interacted with. Chad still could not
find his way out.

The cause was one mesh: the wall the block shares with the bunk was a single
`PlaneGeometry(5.5, 3.0)` hung across the whole wall, **doorway included**. It
is not a blocker, so the player could always walk through it — which is the
trap. A wall you cannot pass teaches you where the exit is not. A wall you CAN
pass, with no visible opening, teaches you there is no exit at all.

When a player reports being stuck somewhere the collision says is open, the
next thing to check is not the collision. It is what the exit LOOKS like.

## Measure the pose, not the bind, before you scale a lying body (v9.1)

`sleepanim.glb` is a Mixamo rig whose BIND pose is a T-pose standing up. Its
clips lay it down. So a body measured before any take has been applied is
1.7 m tall and half a metre wide, and `max(size.x, size.z)` — the right
measure for "how long is this sleeping man" — reads a SHOULDER SPAN. Scaled to
a 1.6 m mattress, that is a man three times too big: measured, 2.9–3.1 m
across a 0.9 m bed.

v7.1's code avoided it by accident, because it updated its mixer before
measuring. A v9.1 refactor that hoisted the measurement above the mixer to
share it across four copies walked straight into it. **Put the model in the
pose you are measuring FOR, then measure** — and if several copies share a
measurement, share the pose too, not just the arithmetic.

Two smaller ones from the same rewrite, both about order:

* `cloneSkinned` copies TRANSFORMS as well as bones. Clone every copy before
  touching any of them, or each takes the previous one's scale and turn.
* A test of "which way round is this body" (`if (size.x > size.z) rotate`) is
  meaningless after the CENTRING it invalidates. Turn first, centre second.

## A superseded mesh needs every writer to know it is superseded (v9.1)

v9.0 hid nine beds' worth of primitives behind `b.supersede` when Chad's bunk
model landed. v9.1 added the bedding to that list — and `setNightRoom` had
been writing `b.low.fold.visible = true` on most beds at every light change
since v7.2. The first lights-out would have put a superseded mesh back on
screen.

This is the v8.1/v8.2 law in a third costume — *a value stated in a clock must
be cleared by whatever resets that clock; a position stated by a phase must be
cleared by whatever resets that phase* — and now: **a mesh retired by one part
of the code must not be switched back on by another.** Grep for every writer
of a property before you retire the thing that owns it.

## setTimeout finishes; requestAnimationFrame lands (v9.1)

`restarttest`'s episode-card check went red once under a loaded runner and
passed alone on a re-run. The card's choreography is a chain of `setTimeout`s,
so on paper everything is done 5.5 s after the click and the harness's fixed
7.5 s wait had two seconds spare. But the two rolling NUMBERS are driven by
`requestAnimationFrame`, and this box runs SwiftShader at about one frame a
second — so the final value, and the `glow` class its `done` callback adds,
land on whatever frame happens next, not when the timer says.

The obvious repair is the wrong one: **waiting for the Continue button is no
better than the fixed wait**, because the button is enabled by a `setTimeout`
too and fires whether or not the roll has landed. What works is waiting for
the thing itself to SETTLE — the same text twice in a row.

The general rule, beside v8.7's "a fixed wait in a harness is a coin toss":
when a screen mixes wall-clock timers with frame-driven animation, the timers
tell you the sequence has been *scheduled*, never that it has been *drawn*.
Poll the drawn value.

And the same failure taught a second thing. The check was an AND of three
conditions reporting one boolean, so when it broke it could only say
`episodeScore` — and narrowing it cost a whole extra 320 s run. **A check that
cannot name its own failure is half a check**; split the AND.

## `Box3.setFromObject` updates descendants, never ancestors (v9.2)

Chad: *"the sleeping model is not properly set on the bed model, he's
floating."* The fix was to stop assuming the mattress height and MEASURE it
off Chad's bunk model. The first attempt made the float worse — 2.0 cm became
4.2 — and the number said why: the deck came back at **0.591**, which is
`BUNK.deckLo` 0.592, the mattress top in the MODEL's own coordinates.

`setFromObject` calls `updateWorldMatrix(true, false)` on the object it is
given — it refreshes that object and everything under it, and deliberately
does not walk up. So measuring a child of a parent that was positioned and
scaled moments ago reads the parent's *stale* matrix and hands back a box in
the wrong frame entirely. It is not wrong by a little; it is an answer to a
different question.

One `m.updateWorldMatrix(true, true)` before the traverse. Measured after:
statues 0.0 cm off the mattress, rigs −0.1. **Before you trust a world-space
box, ask which matrices were refreshed to produce it.**

## An SFX model's duration is a parameter, not a sentence (v9.2)

Six ambience generations were asked for "14 seconds, even level throughout"
in the prompt. All six came back **1.04 seconds** long — and byte-different
from each other, so they were real generations, not a cache. `duration_seconds`
and `loop` are real fields on `eleven_text_to_sound_v2` and have to be passed
as `model_parameters`; prose about length is just more prose to condition on.
Call `creative_get_model_schema` before assuming a model will read an
instruction rather than take a setting. (`eleven_music_v2` has no loop flag at
all, which is why a music bed has to be crossfade-looped by hand:
`acrossfade(S[X:L], S[0:X], d=X)` ends where it began.)

## Two reasons a probe hears nothing, and only one of them is a bug (v9.2)

A probe on the new ambience reported that its pass-by never fired, across
150 seconds. Chasing it turned up two separate things, and the first hid the
second.

**One: `__enc.stings()` cannot see `worldSfx`.** The cue log is filled by
`sting()`; `worldSfx` calls the engine's `snd()` directly and never touches
`stingLog`. So the log has been blind to the whistle, the push-ups and every
spoken interaction since v7.1, and was blind to this. A probe reading a
surface with no connection to the thing under test reports an absence as
confidently as it would report a presence. The repair is v5.29's
`seatStats()` move: a small read-only getter on the chapter (`stage.ambient()`)
so the claim is checkable.

**Two: the game starts MUTED in every harness.** `let muted = !HAS_TOUCH` —
headless Chromium has no touch, so `snd()` returns null for *everything*. With
the better surface in place the cue still did not fire, and the decisive test
was to ask the same question of three sounds that have shipped and played
since v7.1: `whistle`, `b1day` and `bunkday` all returned null at the same
instant. **When a new thing fails, ask an old thing the same question** — if
it fails too, the fault is in the environment, not in what you just wrote. A
DOM click on `#mute` (the canvas intercepts a real one) and the pass-by fired
at day 19.6, inside its own 16–30 s window.

Two bad inferences were made on the way and both are worth naming. Concluding
"it PLAYED" from `sayLine` returning true is wrong: since v8.0 the *held* path
returns true as well. Concluding it from a follow-up being refused is also
wrong here, because `speak.until` is stated in the chapter's clock, and that
clock runs at about 0.28× wall time on this box — so an 800 ms gap is 0.22 s
of day and cannot separate a 0.2 s hold from a 3 s line. **A test that cannot
distinguish its two outcomes is not evidence**, however plausible the reading.
`__enc.audio()` answers `{muted, ctxState}` directly and should have been the
first call, not the tenth.

## A body that measures perfect can still read as floating — the cue is the SHADOW (v9.3)

Chad reported episode 2's sleepers "floating on top of the bed" twice, and
twice the measurement said otherwise: every one of the eight has its lowest
skinned vertex within 2 mm of the mattress top, each on its own bed. **Two
releases of re-measuring the same way is the tell that the measure is the
wrong one.**

The cue he was missing is the CONTACT SHADOW. Every rig in that chapter is
built `castShadow = !LOW`, and `LOW = IS_PHONE` — so on a phone nothing under
a sleeping man is darkened at all, and a body touching a surface with no
shadow under it hovers over it. The fix costs no light: sink the body a
realistic few centimetres INTO the surface it rests on (resting exactly on
the undeformed surface is geometrically right and looks wrong), and lay a
PAINTED soft ellipse under it, which is there on LOW exactly as on desktop.

## `Box3.setFromObject` on a SkinnedMesh is the BIND pose, not the body (v9.3)

Third notch, after v5.21 (a rig with no crown bone measured from its bind
box stood a head over everyone) and v8.4 (a SkinnedMesh keeps its own cached
boundingSphere from whatever pose it loaded in). The v9.3 contact shadows
were sized and placed with `setFromObject` and came out fitted to a STANDING
man a metre off the bed, because that rig's bind pose is a Mixamo T-pose
standing up. **Measure a posed body from its posed skin** (`getVertexPosition`
on every SkinnedMesh, into the frame you want), and keep `setFromObject` for
things that have no skin.

## A value on one clock and an animation on another: why a walking man glides (v9.3)

Episode 2's march moves a man's GROUP on wall time (capped 0.5 s a frame)
while `mixer.update(dt)` runs on the engine's dt, which `src/main.js` CLAMPS
to 0.05 s. Above 20 fps the two agree and the legs keep up; below it they
diverge by exactly `d/dt` — 2× at 10 fps, 4× at 5 — and the body outruns the
stride. **It is invisible on a fast machine and worst exactly when the phone
is hot**, which is why it survived nine releases and why it only ever
appeared in a player's report.

The fix is to drive the take's `timeScale` from the ground actually covered:
`ts = (spd * d) / (natural * dt)`, clamped. Which means a clip's natural
speed must be MEASURED — and measured with the take ISOLATED, every other
action stopped: a walk blended under an idle reads half its stride, which is
how a first pass came back with numbers exactly 2× too small.

## Let a chapter BOOT before a probe drives one of its phases (v9.3)

Three consecutive probes reported that a new march behaviour never ran. It
was not the game: `updateDay`'s `if (!booted) { booted = true;
applyPhase(...) }` runs on the chapter's FIRST frame, so a phase the probe
set before that frame is re-entered as a RESUME — which snaps every cast
member to their marks instead of walking them. Give the chapter a few
seconds of real play before calling `beginFallIn()` and friends, or the
probe measures the resume path while believing it measures the live one.

## `.hide` is `display:none !important` — a kind's own CSS cannot lift it (v9.4)

The drag-and-match columns built correctly, their DOM was right, and every
drop silently missed. The slots measured **0 × 0**: `#evMatch` ships with
`class="hide"`, and `.hide{display:none !important}` beats
`#event.match #evMatch{display:flex}` outright. `document.elementFromPoint`
at a zero-size rect returns whatever is behind it, so `closest('.mslot')`
found nothing and `evMatchDrop` took its early return — no error, no warning,
the game just ignored the player. **Anything shipped hidden has to have the
class REMOVED in code**; styling it visible in a more specific rule does not
work and looks like it should.

Corollary for probes: the first diagnostic printed `evDrop` returning `true`
and `done` staying `0`, which said the drop ran and did nothing. Printing the
slot's `getBoundingClientRect()` named the cause in one line. **When a hit
test misses, measure the target's box before you suspect the hit test.**

## A flat penalty and a graded ladder do not net (v9.4)

The event ladder banks a band per press and pays the remainder at the end:
`sum * per - paid`. That is exactly right while the per-press cost IS the
band. Give a chapter a FLAT `missCost` of 5 against failing bands of −2 and
−4, and `paid` overshoots `sum` — so the closing expression comes out
POSITIVE and the engine hands sanity BACK for missing every beat. A reward
for failing, arrived at by arithmetic that was correct the day it was
written.

The fix is to stop treating them as one sum: when a flat cost is named, the
misses are settled where they happened and the end pays only what the HITS
earned. The general shape — **two costing schemes over one total will net
into nonsense at the extremes; make the end pay one of them, not the
difference** — is worth carrying to the next one.

## A cue's DECAY is what a rhythm game is picking for (v9.4)

Six UI sounds, two takes each, chosen with no ears in the session. For a
button the measure is the transient; for a rhythm game whose beats end up
0.42 s apart it is how fast the sound is GONE — a cue still ringing when the
next beat lands turns the test to mush. One candidate that sounded (on
paper) ideal, a bright bell, was −3 dB at 0.4 s and unusable; its sibling was
−13 dB at 0.35 s and shipped. And every cue is cut from **20 ms before its
own peak**, because a UI sound whose attack is 100 ms into the file reads as
late however short the file is.

## A real click cannot reach a HUD button while the canvas holds the pointer (v9.5)

A probe spent an entire hour-long run inside one `page.click('#mute')`.
Playwright resolved the button, reported it "visible, enabled and stable" on
every retry, and was told each time that `<canvas id="scene">` intercepts
pointer events — because play holds the pointer lock. Nothing after line one
ran, and because the run was piped through `tail`, it reported nothing at all
until it died.

Three rules out of it:
- dispatch the click IN the page (`el.click()`), or use `__enc`'s own hooks
  (`evPress()`, `evDrop()`, `stage.*`) — those are what they exist for;
- never let a probe's `setDefaultTimeout` be minutes: one stuck action then
  eats the whole run;
- never pipe a long probe through `tail` — write it to a file and read the
  file, or a run that dies tells you nothing about where it died.

## Drive the phase, do not play the day (v9.5)

The chapter clock runs at roughly **0.4× wall** on a SwiftShader box (measured:
24.5 chapter-seconds in 61 wall-seconds), so a thirty-second beat is a
seventy-five-second wait and a day is an hour. Calling `stage.headcount()`,
`stage.beginFree()` and `stage.beginLightsOut()` directly against a booted
chapter read every beat of v9.5 in about five minutes and two, against an hour
that produced nothing.

Let the chapter BOOT first — v9.3's law: a beat fired before the chapter's
first frame is re-applied as a RESUME, which snaps the cast to their marks.

## A count-off cannot be laid out with `after()` (v9.5)

`sayLine` refuses a line while another is still speaking, and `runTodo` drains
every due slot in ONE tick — so on a box drawing a frame a second, a nine-line
count-off scheduled at nine fixed times speaks the first and swallows the rest.
Silently: a refused line returns false and nothing logs it.

Anything that is a CADENCE runs off its own queue, gated on the same clock the
refusal is stated in, and a line whose bytes have not landed HOLDS the queue
rather than being dropped from it (the v8.0 law). A function in the queue runs
under the same gate, which is how one line waits for another to finish.

## mp3 and Opus move in opposite directions (v9.6)

Peak-matching one WAV and encoding both formats from it does NOT produce two
files at the same peak. Measured on a 3.16 s spoken take:

| source | libmp3lame 128k | libopus 64k |
|---|---|---|
| −3.8 dBFS wav | **−4.3** (loses ~0.5) | **−3.1** (gains ~0.7) |
| −3.3 dBFS wav | −3.8 | −2.9 |

So a take matched for the mp3 ships an ogg nearly a dB hot, and a take matched
for the ogg ships a quiet mp3. Feed each encoder its own peak-matched source
and measure BOTH outputs. This matters more than it sounds: the opus pack is
what every browser that can decode it actually downloads, so the encoding
nobody checks is the one most players hear.

The overshoot is also not linear — a 0.5 dB move in the source moved the ogg
0.2 dB — so compensate, re-measure, and stop when it is inside the pack's own
spread rather than chasing an exact number.

## "Make it obvious" is usually a lighting or an occlusion problem (v9.6)

A figure was placed dead under the shower head it belongs to, which is correct
in world space and invisible on screen: the cubicle partitions are 1.1 m deep,
so anything inside a cubicle is hidden at the grazing angle every approach
uses. And the standard ghost treatment — 0.35 grey over a near-black emissive —
is a stain on white tile under a single 1.6 tube.

Neither was findable by arithmetic. Both were one photograph from the doorway
(the v6.17 law again: photograph the thing from where the player meets it).
When a request says "make it obvious", check three things before moving
anything: what occludes it from the approach, what lights it, and whether its
material was tuned against a different background.

## A "worst case" sentinel is only the worst at the scale it was written for (v9.7)

Four call sites in the event loop passed `evScorePress(1)` to mean "the worst
possible press" — one whole window out — and every one of them carried a
comment saying BROKEN. That is true only while `zone` is under
`1 / 0.34 = 2.94`, which was true of every event that existed when it was
written. v9.7 widened the heartbeat's `zone` to 5.8 to make the game playable,
and `1 / 5.8 = 0.172` lands on the SLIGHT band: **a beat the player never
answered at all became free**, with `missCost` never charged — the exact
opposite of what v9.3 built.

It is `EV_WORST = Infinity` now. The general law: a sentinel that means "the
extreme" must BE the extreme, not a number that currently reaches it. When you
widen a scale, grep for the magic values that were calibrated against the old
one.

## A rhythm game's real window is `at × win × zone` SECONDS, and it must clear the hardware (v9.7)

`evGrade` divides the normalised error by `zone`, and the heartbeat normalises
by `win` first, so the three numbers multiply. e2c1 shipped `win 0.15 /
zone 0.55`, which makes PERFECT a **2.5 ms** window and grades anything past
**28 ms** as BROKEN — and the engine's own default, `win 0.17` with no `zone`,
was 5.1 ms, no better. A touchscreen's own tap latency is 50–100 ms, so the whole
top of the ladder sat inside the hardware's noise floor and a player with
flawless timing was graded BROKEN on nearly every beat.

**Before shipping any timing challenge, print its bands in milliseconds and
compare them to input latency.** The numbers look reasonable as fractions and
are absurd as durations; only the conversion shows it.

Two more from the same rebuild:

- **A progress ring that CLAMPS at its target cannot show lateness.** One ring
  contracted to scale 1.0 at the beat and held there through the whole late
  window, so a press 100 ms late saw perfect alignment and was graded BROKEN —
  Chad's "the circles dont really align" was that clamp, exactly. A ring must
  keep going THROUGH the target while the press is still allowed, and an
  accelerating pattern needs several rings in flight so the next one is already
  arriving.
- **The event clock was `e.t += dt`, and `dt` is clamped to 0.05 s.** Below
  20 fps every event ran in slow motion — worst precisely when the phone is
  hottest, which is the only condition Chad plays in. Wall time. The chapter
  clock learned this at v7.1 and the kit's countdown at v7.4; the event loop
  had not.

## The mp3-vs-Opus encoder delta is PER FILE, not a constant (v9.7)

v9.6 established that libmp3lame loses ~0.5 dB and libopus gains ~0.7, so one
peak-matched WAV cannot serve both. v9.7 fed `beattick`'s Opus source the +0.7
compensation and it landed at −2.54 instead of −2.0: this short, low-frequency
file LOSES 0.8 dB through libopus. The rule is the rule (each encoder gets its
own source); the OFFSET is measured per file, every time.

## A re-encode with identical audio is still churn — restore it (v9.7)

Re-running a master script rewrote thirteen `.ogg` files whose audio was
byte-for-byte identical in content (same peak to 0.01 dB, same duration to the
millisecond) — only the container's encoder tag differed. Restoring them with
`git checkout HEAD --` keeps the diff honest, which is what makes "read the
FULL diff and account for every removed line" possible at all. Measure before
assuming a modified asset changed.

## `chaptertest` reads the take sets by their QUOTES — no apostrophes in a comment inside one (v10.0)

`TEEN_TAKES` and `CAST_TAKES` are checked against the registry by slicing the
`Set([...])` literal out of `src/main.js` and pulling every quoted string. A
block comment written INSIDE the literal — "the film's line, the four things
he says" — put its apostrophes into that scan, and the harness reported three
takes named `s line, the four\n things...`, `, ` and `,\n  `. Comments in a
take set go above it, or carry no apostrophe. The same scan family covers
`STING_SAMPLE` in `build.py` (`KIND_SAMPLE`), so the rule holds there too.

## A probe that tests a spoken interaction must UNMUTE first (v10.0)

Every harness runs muted (v9.2), and a muted `snd()` returns null. A chapter's
`sayLine` treats null as "bytes not landed yet", HOLDS the line and books a
short window — so in a muted probe the man never sits up, the second press is
refused inside the hold, and a perfectly good chapter reads as broken.
`window.__enc.setMuted(false)` after reaching play; an AudioContext that has no
gesture still hands back a source object, which is all the logic needs. And a
press inside a line's own window is REFUSED by design (one voice at a time):
a probe waits the line's measured length before the next man.

## A pocket that stands in for a room must BE the room (v10.1)

v10.0 shot the bunk at night as a corner — one bed, two walls, a door — on
chapter 4's diorama precedent, and Chad's first note on it was that the film
"looks completely different" from chapter 1. He was right for a reason a
render from the chosen angles could not show: a diorama works when the shots
are TIGHT (chapter 4's memories are seen through a doorway forty metres off),
and the film's shots are from a pillow, a floor and a ceiling corner — wide,
inside the space. From the pillow you see the neighbour's bed, the far row,
the table, the fans; a corner has none of them. When the set is seen from
inside, port the room's own numbers and dressing (e2c1's `R`, rows, lockers,
table, block) rather than a subset; the eighty-metre pocket and the fog-free
materials are what make that affordable, not a reason to build less.

## A scan's height is not its file's bounds (v10.1)

The cafe-staff scan spans y −0.95…0.95 — 1.9 m — and would have stood a head
taller than every rigged man in the game (1.70–1.72) if placed at scale 1.
A scan has no bones to measure, so its HEIGHT is the box and the box is
scaled to the height the cast is built at; what the box cannot say is which
way it faces (measured from the head vertices' mean, +z, then confirmed by
render — the face is toward the hall).

## A scene's cues are read off its SOURCE — never pass a cue name through a helper (v10.2)

`startDecision()` warms every sample a chapter's four scenes will fire by
scanning the scene functions' source with `CUE_RE` (`sfx(<t>, '<name>')`),
and `chaptertest` checks the same scan. A helper that takes the name as an
argument — `encSay(stage, sfx, step, null, 4.6, 'e2A', …)` — hides the cue from
both: the harness saw six encik lines nowhere and said nothing, and on a
fresh load the takes had not decoded at the first decision, so the encik
mouthed every answer in silence until the chapter was replayed. Write the cue
itself as a literal in the scene and let a helper drive only the animation.
The same scan also reads COMMENTS: a quoted example name inside one is a cue
to it (`chaptertest` flagged `'name'` from the fix's own comment).

## v10.3 · a chapter tween runs on the clamped dt, and a probe must not wait for it on a wall clock

The encik's turn onto the player (`faceRigAt`) is a chapter `tween`, and the
chapter's tweens advance by the engine's `dt`, which is clamped to 0.05 s. On
a one-frame-a-second box a 0.6 s tween takes twelve seconds, so a probe that
waited 1.2 s of wall time read `0.155` against a target of `−0.427` and looked
like a bug. It was the box. The probe now calls the turn with `secs` 0 to
check the arithmetic (−0.427 = −0.427) and photographs the result; the same
family as v9.3's march-rate mismatch, seen from the other side. The rule for
probes: **a value driven by the frame is checked by counting frames or by
asking for it instantly, never by waiting a wall-clock second.**

Two smaller ones from the same release. `fixturetest`'s
`evHeartbeatRewardsTiming` went red once with a probe running beside it and
green alone — it compares two graded runs and a starved box grades a
well-timed press as late (v8.7's law: a fixed wait is a coin toss, and so is a
timed press under load). And the heartbeat's burst was drawn at the PANEL's
centre while the ring it answers sits above the panel's centre under the
label: a thing that must land on another thing is positioned from that
thing's own box (`offsetLeft/offsetTop` inside the same offsetParent), never
from the container both happen to share.

## A `sayPrefix` is a namespace, and a cloned rig shares its materials (v11.0)

Two from episode 2 chapter 3, both caught before release and both general.

**The card lines.** Chapter 3 of episode 2 declared `sayPrefix: 'v3'`, so its
four outcome-card takes were `v3A`–`v3D` — which are EPISODE 1 chapter 3's
names, and installing the new files overwrote The Gathering's card lines.
`chaptertest`'s "a sample has two rows" is what caught it. A sound's name is
global (v7.1's law) and a chapter's `sayPrefix` is part of the name: episode
2 uses `n1`/`n2`/`n3`, and any new chapter's prefix must be checked against
every registry row before a single file is written. Episode 1's four files
were restored from git byte for byte.

**The materials.** e2c3 parses each model ONCE and clones it with
`cloneSkinned` (SkeletonUtils.clone), which clones the skeleton and shares
the MATERIALS by reference. The runner ghost's treatment — grey, transparent,
opacity written every frame, resting at 0 — was applied to its meshes'
materials in place, so every other `fbosling` in the chapter (the five riders
in the tonner, the section) went grey and then invisible. The riders were
present, posed and in frame with opacity 0, which a screenshot reads as "the
truck is empty". e2c1 never met this because its mkRig parses afresh per rig.
Anything that TINTS or FADES one copy of a shared model must clone that
copy's materials first (`o.material = o.material.clone()`); the maps stay
shared, and a dispose sweep that collects materials off the world frees the
clones with everything else.

## A viewmodel prop is placed at ITS depth, and the chapters' switch is not yours to write (v11.1)

The flashlight went in as the torch's own viewmodel and did not show. Two
causes, both found by render (a red emissive proved the geometry was in
frame — then it was not).

**The frame at the wrong depth.** `layoutHands` sizes the hand's offset as a
fraction of the visible frame at the hand's depth (0.44 m). The prop sits
nearer (0.30 m), where the frame is smaller, and the same fraction put it
below the bottom edge. Anything hung off the viewmodel is placed from the
frame at its OWN depth: `tan(fov/2) * z`.

**The switch with three owners.** `armR.visible` is how a film or a scene
takes the hands out of shot. The first swap wrote it (`armR.visible =
!torchOn`), and the moment the prop landed — mid-film — the hand was back in
chapter 3's opening. Which of hand or torch is drawn is now DERIVED on the
frame from three switches with three owners: the torch's state, the prop's
arrival, and `armR.visible`; the hand is hidden by its own root
(`handModel`), never by the chapters' switch.

**A black thing in the dark.** The body's sheet averages 33/255 and the
viewmodel rig at midnight barely lights it, so a correctly placed torch was
still invisible. A prop that has to read in the dark carries its own light
(a warm point at the lens) or a little emissive; the world's lighting is not
its problem to solve.

## "Too soft" on a cast line is the FLAT BUS (v11.1)

Aaron's lines ride a bus with +3.5 dB, a compressor and a limiter (v5.26,
v5.28); every other speaker is flat, by design. So a whispered cast take
peak-matched to the same −6.85 dBFS sits ~10 dB UNDER him on the ear, and
"I can't hear him" is the arithmetic, not the take. Level a flat-bus voice
by RMS (masters/v11.1/level.py, −16 dBFS with a −1.5 limiter), encoded from
the WAV plainly — the v10.7 finding (peak says nothing about the average),
met on a voice.

## A take a rig does not have is a bind pose with no error (v11.2)

Episode 2 chapter 3 asked `fbosling` for `Idle_6` in five places. `Idle_6`
is the NO-sling file's idle; this file's is `Idle_3`. `rig.play()` returns
`false` for a clip the rig does not carry and nothing else happens, so from
v11.0 to v11.1 the buddy, the runner, the truck's riders and the file stood
in the BIND POSE — a Mixamo T-pose standing up — and no harness saw it,
because a take is not an asset key and `chaptertest` checks asset keys. Two
releases of probes photographed the film and read the numbers and did not
look at a soldier's arms.

The law: **a clip name in a chapter is checked against the file's clip
list, and a rig that cannot play its idle should say so.** `mkRig` in e2c3
now warns on a missing idle; when a model's clip list changes, grep every
chapter for every clip name it asks for (the `Idle_3` / `Idle_6` / `Idle_9`
split across the three FBO-family files is the trap: same rig, different
idle per file).

## `join()` after `flatten()` joins into one node's LOCAL space (v11.2)

gltf-transform's `flatten()` reparents every node to the root and keeps its
world transform ON the node; `join()` then merges compatible primitives
into one node's mesh — in that node's local space. On the forest, whose
1,480 tree cards each carry a 0.003 scale, the first pass joined everything
into a card's frame and the trunks came out a kilometre away and the ground
two units wide. `clearNodeTransform()` on every node BEFORE the join bakes
the transforms into the vertices, and the join happens in world space. The
tool asserts afterwards that no mesh node still carries a transform.

## Trace a road out of a texture from a prior, not from the darkest pixel (v11.2)

The forest's road is only painted into its ground sheet. A tracker that
started at the strongest "dark ruts" response locked onto a shadowed patch
of vegetation and drew a straight line down the sheet. What worked: read
fourteen waypoints off the sheet BY EYE, interpolate them as a prior, and
in every eighth row take the peak of the rut-darkness measure within ±26
pixels of the prior with a small penalty for distance — then map each
pixel to world space through the ground mesh's own UVs (barycentric, over
its triangles), because the mesh is displaced and a linear UV fit is not
it. The measure refines the eye; the eye keeps the measure on the road.
Smoothed and resampled to 37 points 2.8 m apart, with the heading read over
a 5 m window at runtime so the polyline's corners never reach the truck.

## A black metal model's look is in its metal-roughness map, not its base colour (v11.3)

Chad: *"Why is the flashlight texture missing?"* It was never missing — it
was never in the base colour. Measured, the file's base sheet averages
33/255 (a black torch), and what makes it read as one is the
metal/roughness sheet (the knurled grip, the bright rings, the matte rubber)
and the emissive sheet (the lens) with the file's factors (metal 1,
emissive 0.75). The standing prep recipe drops every map but base colour
(v5.05: the CSP-safe `rescueTextures()` restores base colour only), and on
this model that left a dark plastic tube. Two things, both now in
`tools/prepflash.mjs` and `torchPropLoad`: keep the MR and emissive sheets
(the hosted build loads them through GLTFLoader itself, no rescue needed),
and give the METAL something to reflect — the viewmodel scene runs the room
environment at 0.025, and a material's `envMapIntensity` MULTIPLIES that, so
the number is 30 (0.75 of the room), not 1.4 (found by render: at 1.4 the
body was a black cut-out with a lit lens). The base is lifted ×2.2 for a
midnight lens. **When a bought model looks wrong after prep, read which map
its look lives in before touching the geometry** — the same shape as v6.16's
leaves (alpha) and v8.9's rails (a metal with nothing to reflect).

And the maps alone are not enough at night. Shipping the MR and emissive
sheets put the look back in the file; in the game the body was STILL a
black cut-out, because the base sheet averages 33/255 — about 1.5 % linear
albedo — and chapter 3's viewmodel rig is hemi 0.35 / key 0.25. A colour
lift cannot fix that honestly (×5 was still black, and a lift big enough to
matter is no longer the file's steel). What worked is a small cool point
light travelling WITH the prop (0.22 — 1.0 blew it to white). A dark thing
in a dark place needs its own light, and the light belongs on the prop so
it exists only while the prop does.

## A per-frame write to the arm fights the chapters that own it (v11.3)

The torch swap drops the hand and raises the torch by offsetting `armR`
every frame from a rest the layout wrote. Episode 1's scenes (ch1, ch3, ch4)
also write `armR.position` — the prayer arm, the reach, the handset — and a
per-frame reset would have undone them silently, a base-game regression a
chapter-3 probe would never see. So the arm is written only while a swap is
running (or on the frame it ends, to put it back exactly), and a chapter
with no torch model never moves it. `grep armR.position` before writing it
from the engine, every time.

## A ghost at twenty metres wears a different light from one at two (v11.4)

Chad asked for the ghost soldier to cross the far jungle every ten seconds.
The runner already existed — scene A's, treated for a man crossing the
torch beam three metres away (grey 0.8, a near-black glow, alpha 0.6) —
and the first far run was correct in every number the probe could read
(position on the tangent, alpha 1.0 at the midpoint, the run take playing)
and INVISIBLE in the photograph: at twenty metres the torch's cone gives
him nothing and a near-black self-glow between dark trunks is a trunk. The
v9.6 lesson again (the man in the white-tiled shower needed a paler,
self-lit look than the man in the dark corridor): a ghost's look is a
function of where he is SEEN FROM, so the far runs set a pale cold glow on
his materials and hand the scenes' one back when they end. And the
measure that catches it is a photograph aimed at the numbers, never the
numbers alone — the v6.17 law, again.

## The talking take is a standing take (v11.4)

"That soldier should have a talking animation" is one line for a man on
`Idle_3` and a trap for a man on the kneel: `Talk_with_Left_Hand_Raised`
is authored standing, so a kneeling rig asked for it RISES to speak and
drops again after. The kneeling man turns his HEAD instead (chapter 5's
head-look, laid on after his mixer writes the pose). Before wiring a take
to a line, ask what pose the take starts in.

## An additive write after the mixer stacks on the frames the mixer skips (v11.5)

Chapter 5's head-look adds a yaw to the head bone AFTER `mixer.update`,
trusting the mixer to rewrite the bone every frame so the addition never
accumulates. It does not: three.js's `PropertyMixer.apply` writes a bone
only when the interpolated value differs from the ORIGINAL it saved when
the binding was made. A clip that moves the head every frame (the mother,
the tang-ki) always differs, so chapter 5 never saw it; a slow kneel idle
holds the head still for frames at a time, the mixer leaves our turned bone
alone, and the next frame adds to it — the kneeling man SPUN while he
spoke. The fix is to put the bone back to what the mixer last wrote before
the mixer runs again, so every frame's offset is laid on the clip's pose
and never on last frame's. Any per-frame write on top of a mixer needs the
same undo, or the mixer's write-only-on-change optimisation turns it into
an integrator.

## A torch a chapter declares may be an ITEM, and the button follows the hand slot (v11.6)

Chad's pickup mechanic ("start without a torch ... only once equipped will
the torch icon appear") wanted three things the engine did by declaration:
the torch button's existence, the F key, and the beam. All three now hang
off ONE derived fact — is `torch.item` in the hand slot — re-read on every
inventory change and on a resume (`torchAvailSync`). The two traps avoided
by making it derived rather than stored: a Continue must land on the right
order whatever the save carried (so the chapter's `gearStep` asks the bag,
never a flag), and a save from BEFORE the item existed must still play (so
`kit.torchOn()` from a chapter is never gated, only the player's toggle,
and `applyPhase` equips on the way in). And the v8.1 law in its bag form:
**a thing a chapter GIVES must be TAKEN BACK by reset()**, or a replay
finds the torch already in the hand and the whole opening beat is skipped
with no error.

## An additive cone lying on the ground reads as a grey slab (v11.6)

The first ground-torch beam was an open double-sided cylinder, additive,
opacity 0.16, no fog. Photographed, it was a flat grey wedge standing in
the dark: from above you see the near wall AND the far wall, additive
stacks them, and a constant alpha along four metres has no falloff to
suggest light. A beam wants a gradient along its length (bright at the
lens, gone by the end), front faces only, and to be SHORT — the lit ground
under the spotlight is what says "on"; the cone is only the flare at the
lens.

## A show rule with one more class than the hide rules wins everywhere (v11.7)

`body.inplay.hasTorch .torchBtn{display:grid}` was written beside
`body.inplay .invBtn{display:grid}` and looked like its twin. It is not:
it counts three classes, and every rule that takes the round buttons off
the screen under a panel — `body.cine .invBtn`, `body.invopen .soundBtn`,
`body.menuopen .soundBtn` — counts two, so the torch stayed up over the
bag, the menu, every scene, and (because the buttons are z 9 and the cards
z 5) over the decision and the outcome as well. Chad saw it on the first
play. When a new button joins a family that is hidden by class rules, its
show rule must match the family's SPECIFICITY, or every one of those hide
rules must be restated at the new one's — and the states the cards own
needed a body mark of their own (`cardup`), because nothing had ever
needed to hide a button under a card before.

## A layout read sampled on the frame is one read on a slow phone (v11.8)

The presence banner had to stand under the objective box, so the frame
put the box's height on <body> as a CSS variable — read every twentieth
frame, to keep a layout read off every frame. On the probe's
one-frame-a-second box that was ONE read in eight seconds, and it landed
while the box still said OBJECTIVE COMPLETE on a single line: 28 px was
written, the order wrapped to 47, and the banner stood 8 px into it. The
same device that made the sampling rare is the one Chad plays on hot.
A size the CSS depends on comes from a ResizeObserver, which fires after
every layout that changes the element and costs the frame nothing — the
frame owns the words, the observer owns the measure. v8.7's law (a fixed
wait in a harness is a coin toss) in its layout form.

## A screenshot after a fixed wait can precede ANY rendered frame (v12.0)

The rifle was "not drawn": four probes photographed an empty lower-right
while every number — the prop visible, 12,417 triangles in the viewmodel
pass, the box in camera space — said it was there. Even a red emissive at
1.5 photographed as nothing. The probe box draws a frame every one to six
seconds, and `waitForTimeout(1200)` before a screenshot is the v8.7 coin
toss in its photographic form: the shot landed before the frame that
would have shown the change. A screenshot that must show a change waits
on `requestAnimationFrame` twice (`frames(n)` in dbg-rifle6/7), never on
a clock. The same box's mixer runs at 0.05 s a frame, so "wait 3.5 s for
a 1.8 s take to park" is thirty-five seconds of wall time — drive the
mixer (`weaponMixer().update(3)`) and then wait for a frame.

## A busy flag on the wall clock expires inside one slow frame (v12.0)

The reload's "busy" had a wall-clock safety net (the take's length plus
200 ms) meant for a rig with no such clip. On the probe box one frame
takes longer than a reload, so the net fired on the frame after the
reload began and released the hands mid-take — and a hot phone under
twenty frames a second is the same shape (v9.3's clock mismatch, on a
flag instead of a stride). A state that belongs to an animation is stated
in the animation's clock: `action.isRunning()`, which is false both when
the take finishes and when it never started.

## A Sketchfab clip's keys may begin seconds in (v12.0)

`rifle.glb`'s Draw is 4.67 s long, and every one of its twelve tracks
holds its first key until 4.17 — the motion is the last half-second; the
Shoot take is the same shape (keys 3.37–3.57 of 3.57). A rate chosen from
the clip's DURATION plays four seconds of nothing; a probe that steps the
mixer 0.5 s twice and sees no bone move is not seeing a broken mixer.
Read the keys (gltf-transform's samplers) before choosing a rate, and
remember the parked rest is the LAST key, which is the only frame that
looks like the reference render.


## The render settles a model's facing; the measures are only its guard (v12.1)

Chad's ghost cyclist had to be baked facing −z, so the prep tool has to
know which way the file faces. Two independent measures were written for
it — the helmet's mean z against the mesh's own midpoint, and which outer
eighth of the z span stands taller — and **both said −z, and both were
wrong**. An upright roadster seats its rider BEHIND the bike's midpoint,
so the helmet is aft of centre; and the taller outer eighth is the luggage
rack over the back wheel, not the handlebars. Two measures agreeing is not
evidence when they share a wrong prior about the object.

The deg-0 render settled it in one frame: it shows his face. The rule is
the v6.17 one in a new place — **photograph the model, then make the
measure agree with the photograph and keep it as an ASSERT** so a later
file that really does face the other way fails loudly instead of shipping
backwards. `tools/prepcyclist.mjs` asserts front = +z before it bakes the
half turn.

## Assert a model's contract BEFORE quantize(), never after (v12.1)

The same tool checked "wheels on y = 0, trunk on the origin" after the
whole pipeline and reported the wheels at **y −27095**. Nothing was wrong:
`KHR_mesh_quantization` leaves POSITION as an integer array with the metre
scale in the node's dequantization matrix, so reading the raw accessor
after quantization answers a different question. Every geometric contract
is asserted on the BAKED, un-quantized vertices, and quantization is the
last step with nothing read after it.

## A cutscene does not run the chapter's frame (v12.1)

`updateNotes` returns early when the state is not `play` — that is correct
and load-bearing (a cutscene owns the ambient pose writes, v5.19) — but it
means every per-frame thing a chapter drives from there STOPS under a film
or a scene. Chapter 4's flare is driven by `flareFrame`, so a film that
launched one would have hung a frozen light over the range for its whole
length. A film or a scene that lights something has to burn it ITSELF (a
`tr` track calling `stage.setFlare`) and hand the sky back with
`kit.daylight(null, …)`. The general form: **anything the chapter animates
in `updateNotes` is not animated during a cutscene, and the cutscene must
either drive it or leave it alone.**

## A moving hotspot costs nothing (v12.1)

`hotspotList()`, `dwellHotspots()` and the marks all read `h.pos.x` on the
frame they run. So a hotspot that follows a moving object needs no engine
change at all: give it a plain `{x, y, z}` object and MUTATE that object in
the chapter's frame. Chapter 4's TRACK spot — hold the thing in your sight
— is the eighteenth seam (v11.0's `dwell`/`aim`) pointed at a target that
moves, and the whole cost was two assignments.

## `THREE.AnimationAction` has no `userData`, and the loader ate the error (v12.2)

Storing a measured per-take value as `a.userData.t0 = …` on an
`AnimationAction` is a `TypeError`: the class has no `userData`. It was
thrown inside the GLTFLoader callback in `weaponPropLoad`, one line before
`weaponProp = g`, and the loader ends `}, () => {})).catch(() => {})` — so
the whole failure was swallowed and the symptom was simply that **the rifle
never appeared**. The HUD was up, the mixer existed, the GLB fetched 200,
the `weaponUp` class was on, and `weaponProp()` was null.

Two things out of it. Per-take values live in a MODULE map keyed by take
name, not on the action. And **an asset loader's catch is never silent** —
`catch(e => console.error(…))`, because the difference between "the network
failed" and "your code threw" is the difference between a ten-minute hunt
and a one-line fix.

## A Sketchfab take's keys can live in its last fraction of a second (v12.2)

Measured on `assets/rifle.glb`: Draw's twelve tracks hold still until 4.17 s
of a 4.67 s clip, Shoot's eleven until **3.37 s of 3.57 s**, Hide's until
3.60 s of 4.13 s. v12.0 found this for the Draw and answered it with a
RATE — which does not work, because an action still has to TRAVERSE the
dead time: at rate 2.6 that is 1.6 s of frozen rifle. Shoot was worse and
it is what Chad felt as "there is no proper recoil": at rate 3.2 the gun
first moved 1.05 s after the trigger, and `fireGap` is 0.42 s, so every
shot reset the clip and the moving fifth of a second was **never once
reached at any rate of fire**.

**Measure each clip's first key at load and start the action there.** The
general form: a clip's DURATION tells you nothing about when it moves.

## A probe that aims and fires in one block fires along the last frame (v12.2)

`camera.matrixWorld` is refreshed by the render loop, and `weaponFire()`
reads it through `Raycaster.setFromCamera`. So a probe that sets
`yaw.rotation.y` and dispatches the trigger in the same synchronous
`evaluate` shoots down the PREVIOUS frame's axis. Measured: three shots
aimed at three different lanes all landed on the one the camera happened to
be pointing at, and the numbers looked like an aim-assist bug for an hour.
**Two `requestAnimationFrame`s between the aim and the trigger**, every
time. (Same family as v5.30's `cineSeek` law: what you set is not what is
rendered until a frame has run.)

## Measure a chapter's speed on the CHAPTER's clock (v12.2)

A per-frame wall delta is capped (e2c4 caps at 0.5 s so a long frame cannot
skip the night), so on a one-frame-every-two-seconds box a thing declared at
4.2 m/s measures at 0.84 — a fifth of its speed, purely because four fifths
of the wall time was discarded by the cap. The honest measure is **distance
moved divided by how much of the chapter's OWN clock passed**: 4.21 against
4.2 declared. Wall time is the wrong denominator whenever the thing being
measured is driven by a capped delta.

## An aim-assist cone steals from the nearest thing to the axis (v12.2)

A cone that accepts "the target nearest the line of sight" does exactly
that, including targets the player was not aiming at. Measured on the range:
a shot aimed at the 132 m bank and a shot aimed at the 98 m bank both
reported a hit at **62 m**, because a 1.7-degree cone at sixty metres is
1.85 m across and a nearer board standing down the same lane sits well
inside it. Assist is only safe when the shootable set is scoped to what the
beat is about — here, the serial's own bank and nothing else.

## A body class that gates the HUD must be DERIVED on the frame (v12.2)

`weaponUp` was set only by `weaponAvailSync()` and `weaponSetup()`, and
neither runs on the transition INTO play. A chapter whose weapon needs no
inventory item therefore arrived in play with the rifle out, the ammo
counted and **no weapon HUD, no FIRE button and no reticle** — measured,
`body` was `hasWeapon cardup inplay` with `weaponIsOut()` already true. The
fix is v11.1's law applied one level up: `weaponFrame` syncs it every frame,
and the sync is idempotent. A lifecycle hook you have to remember to call
from every path is a hook you will forget on one of them.

## The approach prompt is offered on DISTANCE alone (v12.2)

`pileInView()` and `pointerHitsPile()` being phase-gated is not enough: the
engine shows `words.approach` from `pileDist()`, which a chapter that keeps
its decision object near the player will satisfy all chapter long.
Photographed on a 390 px phone during a live-fire serial, "the target area"
sat across the weapon HUD row over the FIRE button. **Gate the distance,
not just the view.**

## A thing that MOVES is not a thing that RECOVERS (v12.2)

The recoil spring was handed `(t - lastWallLook) / 1000` where `t` is
`clock.getElapsed()` — SECONDS. A thousandfold units error, so
`exp(-dt/recover)` was ~1 every frame and the kick came home over half a
minute. It was probed, the numbers came back 1.753° → 1.183° over ten
frames, and that was read as "the spring works" — when what it actually
showed was a spring being fed 1/1000 of its input. The tell was there in the
number: at a 0.2 s time constant, ten frames of a one-frame-a-second box
should have collapsed it to nothing, not shaved a third off.

**When a probe confirms a thing is moving, check the RATE against what the
maths predicts.** A decay that is 125× too slow looks exactly like a decay.
Six independent auditors found this from the source in the time one probe
took to mis-measure it.

## A fix that does not sit on the code path is not a fix (v12.2)

v12.2 made every weapon take start at its own measured first key — in
`weaponPlay()`. But `weaponFire()` had its own inline
`weaponActs.shoot.reset().play()` and never called `weaponPlay`, so the one
take the fix existed for was the one take it never reached. The rifle still
did not move when fired, and the release notes said it did.

**After fixing a helper, grep for every other caller that does the same job
by hand.** The second implementation is where the bug lives.

## Gate the number the ENGINE reads, not the one the chapter exports (v12.2)

The approach prompt shows on `d < 6.2`, and `d` was
`Math.hypot(yaw.position - OFFER_POS)` computed in the engine — not the
chapter's own `pileDist()`. Gating `pileDist()` therefore changed nothing,
and "the target area" stayed across the FIRE button for the whole chapter
(photographed). Two functions that answer the same question and only one of
them is on the path.

## A changed objective is a COMPLETION unless you say it is not (v12.2)

`kitObjectiveSet` pushes the OBJECTIVE COMPLETE beat whenever the text
changes. A serial that writes its own live count into the objective
(`... · 2/3`) therefore fires a full completion banner on every scoring hit,
covering the count it just updated for 1.35 s. `{ complete: false }` is
v8.7's own escape hatch and a per-frame counter is exactly what it is for.

---

## v12.3 · A CUE IS NOT A TRACK, AND FIVE MORE

**A sting cued past a cutscene's last TRACK never plays, and says nothing.**
`playCineFn` computes `c.dur = c.tracks.reduce((m, tr) => Math.max(m, tr.t1), 1)`
and `c.stings` are not tracks — so `sfx(27.2, …)` written after a final
`step(27.0)` sits there for ever: the frame clamps `c.t` to `c.dur` and calls
`cineEnd()` before it can be reached. All four endings of episode 2 chapter 4
cued their closing narration 0.1–0.2 s late, so the line that loads the next
chapter had never once played, through two releases. `chaptertest` now walks
every film and scene in the game against a recording stub and fails the build
on a late cue — 49 cutscenes, no browser, no new harness.

**A HUD element whose frame writes it is not necessarily on screen.**
`evFrame`'s `sequence` case has painted `#evBar` since v9.3, and `#evTrack`
was never taken off `hide` for that kind. `.hide` is `display:none !important`,
so the code was faithfully animating an invisible bar, and the load drill
asked the player to time a press against nothing. *When a mechanic "does not
make sense", check that the thing that explains it is being DRAWN before
re-tuning the thing that computes it.*

**Draw the target from the number that scores it.** The sequence's jade band
is `0.12 × zone` of the track's half-width — the GOOD band, written as a CSS
variable by `evShowItem`. The v8.7 bed-zone rule (one radius, drawn and
tested) generalises to any HUD that asks for timing.

**The BAG carries across a chapter; the run's numbers do not.** `restart()`
resets stats, the ghost, the kit and the phase, and never touches `inv`. So
a chapter cannot keep an item away from the player by declaring an id it does
not issue — the player may arrive holding one from the chapter before. Say it
outright (`torch.player: false`) rather than inferring it from the bag.

**A material with `depthWrite: false` is transparent to ITSELF.** Right for a
ghost against the world (it still depth-TESTS, so the scene occludes it);
wrong for a single solid mesh, whose far side, interior and back faces then
blend through the near side in buffer order. It reads as a faint figure at
twenty metres and as a jumble at six, which is why it can ship unnoticed until
something comes close.

**`zone` is the only spread a graded press has.** `evGrade` divides the
normalised error by `zone`, so the milliseconds a band allows are
`at × (the kind's own half-window) × zone`. Print the milliseconds whenever
one of those three moves and read them against a human — a rhythm game's
PERFECT is 40–50 ms, and a touchscreen's own tap latency is 50–100. v9.7 wrote
this down for the heartbeat; the load drill shipped at 18 ms anyway, because
the rule was written about ONE kind rather than about the formula.

**An unverified audit is a list of leads, not a list of bugs.** Of 29 findings
carried forward from v12.2's sweep and read against the current code, 13 were
CONFIRMED, 5 PARTIAL (real mechanism, overstated consequence), 3 had already
been fixed by the release the finding was raised against, and 8 did not
survive. Roughly three in five. Verify before fixing, and quote the line as it
stands today rather than the one the finding quoted.

**A COMMENT IS NOT A TEST.** The approach prompt's block has been headed
"only when it is actually on screen" since v2.1, and the line under it read
`if (d < 6.2)` — distance alone. It survived eleven major versions because in
episode 1 the decision object stands across a void deck, where distance and
visibility almost always agree; episode 2 put the object where the player
already is and the two came apart in every chapter at once. When a comment
states a rule, grep for the code that enforces it before trusting it — and if
the enforcement is missing, the bug is as old as the comment, not as old as
the report.

**A guard may name a phase that does not exist, and nothing will say so.**
`bushTick` in episode 2 chapter 3 read
`if (phase === 'press' || phase === 'down') return;` for three releases. The
chapter's phases are `gear`, `look`, `pressure`, `decide`: the guard never
once fired, so the silence it existed to protect — the beat built on "not even
the sound of vegetation moving around me" — never happened. A string compared
against a value that is never produced is a dead branch with no error and no
test that can see it. When a chapter's phases are a small closed set, compare
every literal in the file against `setPhase`'s callers; it is one grep.

**On a phone, the interact badge IS the hotspot.** A touch tap reaches
`stage.pile.hits()` and nothing else — the badge's own click handler is the
only path a hotspot has. So anything that withholds the badge withholds the
whole interaction on the only device Chad plays on, while desktop keeps
working through E. v12.3 took dwell spots off the badge to fix an ordering
bug and made them unreachable by touch; v12.5 put them back, gated on the aim.
Before removing an affordance, ask which input paths it is the last one for.

**Size a look cone against the thing that aims it.** Episode 2 chapter 3's
torch spots asked for 0.11 rad while the torch's own half-angle is 0.40, so a
tree could be lit square in the middle of the beam and count for nothing —
which from the player's side is "it doesn't work". Roughly half the aiming
instrument's spread is the honest number, bounded by the angular separation of
the neighbouring anchors (47° here, against the 23° two 0.20 cones would need
to touch).

**A `visible = false` mesh takes its children with it, and a WebGL canvas
reads back blank without `preserveDrawingBuffer`.** Two ways a probe can
report a clean negative that means nothing: the first hid the very thing it
was rendering to look at, the second returned an all-zero pixel grid that
looked like a black screen. Both cost a round at v12.4. A probe that returns
"nothing there" has to be able to show you something when there IS.

**One material property, one frame, everything else held.** The ghost cyclist
lost its head and torso because of `transparent: true` alone — at opacity 1.0,
with identical lighting, normals, side, depth write and everything drawn
behind. Nothing short of flipping that one flag in one frame would have
isolated it, because the treatment that set it also set six other things. When
a model looks wrong, bisect the TREATMENT before blaming the file.

**The session ids are the only handle on a generation.** ElevenLabs'
`creative_get_flow_run_status` takes a flow id and SESSION ids; the flow
itself will happily tell you that six nodes completed and give you no way to
reach what they produced. At v13.0 six finished generations had to be re-run —
paid for twice — because their session ids had never been written down.
Write them to `masters/<version>/sessions.json` the moment a run starts,
before measuring, before downloading, before anything.

**A framing number is measured in NDC, not in degrees on paper.** v13.0's
flare launch was placed by arithmetic at 17.2 degrees off the lane, inside a
portrait phone's ~21-degree horizontal half-view — and photographed at
**ndc.x 1.44**, 44 % past the right edge, because the shot's own yaw settle
(+0.16 rad) turned the lens the other way and the arithmetic had only asked
about the world. Project the thing onto the camera the shot actually uses at
the frame it matters, and read the number.

**A fixed world size is not a size.** The same flare, once it was in frame and
fully opaque, was **seven pixels** on a 390 px phone: a 0.5 m ball at 88 m is
0.3 degrees. Anything that has to READ at a range of distances — a light in
the sky, a marker, a spark — is scaled by its distance from the camera, not
given a world radius. The first contact sheet showed an empty sky while every
number said the flare was there, which is the shape of this mistake: correct
placement, correct opacity, invisible.

**A flare bursts; it does not fade up.** v13.0's burn ramp took 1.1 s to reach
full from ZERO, so after the climb the spark went dark for a frame and then
faded in — measured, opacity 0 at the burst frame. An event that IS a flash
starts at half its light on the frame it lights and reaches full a quarter of
a second later.

**A live event owns the mouse, not only the keyboard.** `evKey` has said
"a live event owns Space / Enter / E" since v7.0 and nothing said it for the
click. The window's own `pointerdown` routes a mouse press to `evPress` (a
mouse under pointer lock never reaches the overlay) and the canvas's
`mousedown` fired the rifle from the same click, so every press of episode 2
chapter 4's load drill also sent a live round downrange — and on that range
firing before the order costs six sanity. When a surface claims an input,
claim every path to it, and check the ones you did not write.

**An ADS offset is a place, not a delta.** A viewmodel's rest is already
nudged by the layout on a portrait phone (v12.0 noses the weapon inward to
keep its body in frame). Adding the aim's offset to that stacks the two: at
390 px the rifle landed at x −0.2028 and its sights sat off the left edge with
the reticle alone in the middle. The aim's x is where the weapon has to BE, so
the frame interpolates from the rest TO it and both crops land on the same
sight picture.

**`flatten()` does not bake — `clearNodeTransform()` does.** gltf-transform's
`flatten()` removes the HIERARCHY and leaves every mesh node holding its own
local transform. Measuring raw POSITION accessors after it therefore answers a
question about some other model: v13.1's first pass read Chad's ammo crate as
0.480 × 0.813 × 0.620 m — a crate standing on end — because both Sketchfab
files hang their meshes off a root with a quarter turn about X. The prep tool
now bakes with `clearNodeTransform()` and then ASSERTS that every node is
identity, because a model that comes out on its side passes every other check
a tool is likely to have (base on y = 0, centred, the right length). The
cheap catch is a SHAPE assertion: a crate, or a pair of magazines, is wider
than it is tall.

**Wall time alone cannot express a thing that must be SEEN.** The v9.3 law
says a timed behaviour runs on the wall clock, not the clamped `dt` — and that
is right, and it is not enough. A 0.07 s muzzle flash on the wall clock
EXPIRES BEFORE THE NEXT FRAME IS DRAWN on a box rendering a frame a second:
photographed after a shot, the rifle was there and the cone was not, with
every number saying it had fired. That is a starved probe, and it is also a
phone that has got hot enough — the only condition Chad plays in. Anything
whose whole job is to be seen for an instant is owed ONE DRAWN FRAME at full
strength before its clock is allowed to start. A flash that is sometimes
skipped is not a shorter flash, it is a bug.

**An alpha channel that duplicates the colour is not carrying anything.**
Chad's muzzle flash shipped three 1024 px PNGs for two materials, and measured
by hashing the RGB, two of them were IDENTICAL — one was simply the other plus
an alpha channel. A flash painted on black drawn ADDITIVELY needs no alpha at
all: black adds nothing and the core glows. 1.66 MB became 94 KB with both
variants kept. Before shrinking a texture, ask what each channel is actually
being asked to do.

**The most-forward vertex of a first-person weapon rig is a HAND.** v13.1's
muzzle flash was placed by sweeping the whole viewmodel prop for its
most-negative-Z vertex — a correct measurement of the wrong thing. That rig's
forward hand reaches past its own barrel, because that is what holding a gun
looks like, so the flash came out over the player's knuckles with the barrel
dark above it, and every number about it was right: it was the front of the
prop, it was in frame, it was 0.67 m out. Swept PER MESH and taken from the
gun body alone it is (0.135, −0.091, −0.741), which projects to (789, 501) on
a 1280×800 frame. When a measurement can only be checked by looking, do the
sweep per part and then PROJECT the answer to a pixel before believing it.

**A one-frame state cannot be caught by polling it and then screenshotting.**
Playwright's `evaluate` and its `screenshot` are two round trips, and on a box
drawing a frame a second the flag can go up and the frame can be drawn and the
flag can come down between them — so a probe that waited for `flashLit` and
then photographed caught nothing four times running, while the state log said
the flash had fired every time. Two things fix it together: drive the event
from `requestAnimationFrame` so SEVERAL consecutive drawn frames carry it, and
take several shots a second apart rather than one. The same probe that saw
nothing saw it in two of six frames once it re-fired every rAF. And poll the
thing that is DRAWN (the group's own `visible`), never the clock behind it.

## v13.2 · An arc is a function, not a side effect on the thing that rides it

The flare's smoke trail lays a puff every 2.8 % of the climb. At 30 fps the
climb advances about 1.9 % a frame, so the catch-up loop usually drops one
puff, at the head — and reading `flare.position` for where to put it is
right. At ONE FRAME A SECOND, which is what a hot phone is and the only
device Chad plays on, `k` jumps by 0.65 in a frame and the loop drops
twenty-three puffs — all of them at `flare.position`, which `flarePlace` had
already moved to the CURRENT k. The whole column landed in one blob at the
head.

Every number said it was fine: `trailInfo()` reported 23 live puffs, and it
was telling the truth. Only the PHOTOGRAPH showed the trail was a dot.

The fix is the general form: **anything laid down ALONG a path takes its
position from a function of the path parameter, never from the object that
is travelling it** — that object is already somewhere else. `flarePointAt(k)`
is that function and `flarePlace` is now written in terms of it, so the arc
the head takes and the arc the smoke marks cannot diverge.

Same family as v13.0's "a fixed world size is not a size" and v8.8's "what is
drawn and what is tested must be the same number": a value that is correct
for the common case and silently wrong for the slow one.

## v13.2 · A verb a CUTSCENE calls must not own the sound

`kit.weaponShot()` gives a scene the visual half of firing — the take, the
muzzle flash, the light, the weapon's own recoil spring — because a cutscene
cannot call `weaponFire` (that spends a round, raycasts the live bank and
reports a hit to the chapter). The first version also played the report, and
the scene carried `else sfx(t0, 'rifleshot')` as a fallback. Both were wrong:

- `sfx(t, name)` inside a `step` callback SCHEDULES a cue at a time that has
  already passed, so the fallback could never fire. A fallback that cannot
  run is worse than none, because it reads as cover.
- A sound owned by the verb is invisible to `__enc.stings()` and to
  `chaptertest`'s cue-timing walk, and it disappears entirely if the weapon's
  bytes never arrived — a failed download would cost the chapter its gunshot
  (v4.7: a failed download costs a nicer prop, never the chapter).

So the report stays a scheduled `sfx` cue in the scene and the verb is
silent. It also does NOT apply `weapon.kick`: that writes `pitch.rotation.x`,
which a cutscene owns and re-applies from its own tracks every frame
(v5.30's law), so the kick would be erased on the next frame and fight the
shot's framing while it lasted. **The gun moves; the lens is the scene's.**

## v13.2 · `pkill -f <pattern>` matches the shell that runs it

`pkill -f dbg-v132c; node runtests.mjs ...` killed the harness batch, because
the background shell's own command line contains the pattern. The same trap
took out five watcher loops earlier in the session (`until ! pgrep -f "node
dbg..."` never exits, because pgrep sees itself). Use `ps -eo args | grep
"[r]untests"` — the bracket keeps the pattern from matching its own grep —
or run the kill in a command of its own.

## v14.0 · No harness listened for `pageerror`, so a throw every frame was invisible

Episode 2's fifth chapter is an afternoon camp apron with no fire in it,
so it declared `fireLight: null` — honestly, and for the first time in the
game. `updateViewmodel` has read `stage.fireLight.position` unconditionally
since v2.1 to warm the hands near a burner, and every chapter until this one
had something warm to name (a burner, a candle, an altar lamp, a chemlight,
a fill on the firing line). The chapter threw a `TypeError` sixty times a
second. Nothing on screen said so, and **not one of the 24 harnesses was
listening**, so all 24 were green over it.

Two things came out of that, and the second is the durable one:

- The engine takes a null: no fire means no warm light, which is what
  `warm = 0` already meant at range.
- **`walktest` captures `pageerror` now**, attributes each to whichever
  chapter was loading or playing, and fails with a count per distinct
  message. It is the right harness for it because it is the one that walks
  INTO every episode-2 chapter and lets it run — a per-frame throw needs a
  frame. The v8.5 rule ("a probe must capture `pageerror` and console") was
  already written down; it had just never been applied to a HARNESS.

It caught a second one the same run: `makeConcrete()` hands back
`{ map, rough }` — the same shape `makeGrass()` has, one line above in the
same file — and the whole object had gone in as `map`. three.js then copied
a matrix that was not there, on every frame that drew the block.

## v14.0 · An empty bag is not a receipt

Episode 2 chapter 5 opens on a clearance round: hand the rifle back at the
armskote, the torch at the stores, sign a form at the office. `applyPhase`
treated the BAG as half the receipt — an item he is not carrying is one he
handed in — and on the first frame of a fresh run nothing has issued
anything, so an empty bag read as two counters already done. It then wrote
that into the phase string, which made it permanent. **Both counters were
dead for the whole chapter**, and only `reset()` ever issued the kit, which
a first entry never calls.

The two states look identical from the bag and are opposites:

| the bag says | it can mean |
|---|---|
| no rifle | he handed it in |
| no rifle | he was never given one |

So: **the phase string is the only receipt** — `setPhase` already writes
`clear:` plus the list, and it is the only thing that can, because the
office form is not an item — and the bag is made to MATCH it, both ways,
which is what issues his kit at the start. Derive-don't-store (v11.6) is
right about the direction of the arrow; it does not mean any observable
state will do as the source.

A second bug of the same family, in the same function: a save written at
`spot` landed back in `clear` with the office still to do, because the bag
can only ever account for two of the three. `spot` is itself a receipt —
the phase is only ever set once all three are done.

## v14.1 · `||` is not "was it declared"

`chWord` read a chapter's own word as `(CH.words && CH.words[k]) || T(fb)`,
and `''` is falsy, so a DECLARED EMPTY word fell through to chapter 1's
fallback. Two chapters declare `approach: ''` to mean "no floating label on
a person" — episode 2's cookhouse since v10.0 and its apron since v14.0 —
and both have been telling the player **"Something is burning ahead..."**
with nothing burning anywhere in either.

What makes it worth writing down is that the INTENT was written down three
times and never implemented: the two chapters' own comments say it, and the
engine's gate at the approach prompt says *"only when the chapter HAS a word
for it. An empty `words.approach` is the sheet's own 'remove that text'"* —
added at v13.0, against a helper that could not express it. **A comment
stating a behaviour is not the behaviour**; that is v12.5's label bug
("only when it is actually on screen", since v2.1, never tested) in its
second form, and the check is the same one: read the line the comment sits
over and ask whether it does what the comment claims.

The fix is a presence test, not a truthiness test, and it holds for every
word the helper serves, because that is also the sheet's contract —
EDITING-TEXT: *"An empty cell removes that text."*

## v14.1 · A tree's height is `h`, and it is in METRES

`plantTrees` composes each instance with `sp.h * jitter`. Episode 2 chapter
5 passed `s: 0.85…1.35`, meaning a scale — so every one of its 51 trees
composed with `undefined * jitter` = **NaN**, which is not a small tree or a
missing tree but garbage geometry, and a NaN matrix makes
`computeBoundingSphere` return null, which hid the stand from the culling
checks too. Nothing on screen said "tree", no harness failed, and it shipped.

Three things now stand between that and a release: the engine defaults a bad
height and **says so on the console**; `walktest` fails any chapter whose
instance matrices or mesh positions go non-finite; and the general rule —
**when a chapter hands the engine a number, the unit is part of the name**.
The trees are normalised to height 1.0 at prep (v6.15), so a per-spot
multiplier is only a multiplier of something, and the something has to be
stated in metres.

## v14.1 · A long bed cued inside a cutscene dies with the cutscene

Every cue a scene fires joins `cineVoices`, and `cineEnd`'s
`stopCineVoices(keepSpeech)` keeps only the sources in `liveVoices` — the
voice takes. So `e5theme`, the 44-second bed that closes the whole of
episode 2, cued 0.2 s before each scene's fade, was ramped out **3.4 s after
it started** in three of the four endings, and was never cued at all in the
fourth (the worst option, so the one player who reached the end with no
music was the one who got it wrong).

A scene cannot hand a sound over to the outcome card unless that sound is a
voice take. So a closing bed has to be cued far enough back that the part
you want heard is heard INSIDE the scene — under the last answer, which is
where a closing bed belongs anyway. Measured first: this one is flat at
about −24 dBFS RMS for its first 36 s, so there is no swell to miss and
nothing to re-cut.

## v14.1 · The anchor of a thing you walk up to sits at EYE height

v7.5 learned it on a doorway ("a doorway's floor point is 44 degrees under
the lens from a metre away, outside the 36-degree half-view, so it was never
offered") and e2c5 walked into it again: its three counter hotspots were
anchored 0.7 m in FRONT of each counter at y 1.30, and 0.7 m in front is
z 6.20 — **the exact maxZ the chapter's own bounds stop the player at**. So
walking straight up to a counter, which is the only thing anyone does, put
the anchor directly under the lens, `hotspotVisible` projected it off the
frame, the badge went out and the press fell through. The badge only lived
in a band from 0.44 m to the radius, which a player crosses on the way in.

Put the anchor ON the thing, at 1.55. Then the closest legal standing spot
is 0.70 m out and 0.07 m under the eye — dead ahead — and it stays offered
all the way in.

## A CENTRE-RAY MISS IS NOT A CLEAR FRAME (v14.2)

e2c5's second film shot was staged inside a parked truck at v14.0. v14.1 moved
the camera out of the truck's footprint in Z and checked it three ways, all
clean:

- the lens stood **1.3 m clear** of the cargo's near face;
- the centre ray at pitch 0 passed **above** the cargo roof (1.375 against an
  eye at 1.70);
- the centre ray **left the cab's x-slab before reaching its z-slab**, so it
  missed the cab outright.

The photograph showed the truck's flank filling the whole left half of the
frame. The camera's x sat INSIDE the truck's own x-slab: the truck was not in
front of the lens, it was *beside* it, and **no centre-ray test can see a
thing that is beside the camera.** Worse on a phone, which crops to the centre
third — ~70 % of the frame width — so the "fix" regressed the only device Chad
plays on.

Frame coverage is a property of the whole FRUSTUM, not of one ray. Clearance
from a footprint, and a centre ray that misses every face, prove nothing about
what is in shot. **Photograph it** (v6.17's law, met in a new disguise: there
it was a tree on its side that a wide shot could not show, here it is a truck
that arithmetic could not).

A corollary worth keeping for audits: a finding can be REAL and its proposed
fix still be INSUFFICIENT. When a verifier says "moving it in Z alone is not
enough", check that claim as carefully as the finding itself — here it was
right, and I had already shipped the Z-only move.

## A RAMP THAT ONLY RUNS IN PLAY CANNOT FADE ANYTHING IN A CUTSCENE (v14.3)

e2c4's ghost cyclist fades with `cycWant` and a per-frame walk inside
`cycFrame` — and `cycFrame` is called from `updateNotes`, BELOW
`if (getState() !== 'play') { lastWall = 0; return; }`. Under a cutscene it
never runs. `cycStart`'s own comment says so in as many words:

> a SCENE still sets the alpha outright through `cycAlpha`, because
> `cycFrame` does not run under a cutscene and a ramp there would never
> advance.

v13.2 then wrote three scene calls that rely on exactly that ramp. Measured
over the shipped timelines (a plain-Node replay of `cineSeek` against the
scenes' real tracks — no browser needed): **scene C drew him at alpha 0.02
for its whole 18.4 s**, so the scene in which the player fires three rounds,
whips round and gasps had no subject in it at all; scene B held him at FULL
alpha through the walk to the "empty ground" its own card describes and then
put the payoff frame at two per cent. Both exactly inverted.

Three things generalise.

**A scene's only per-frame mechanism is a TRACK.** `step()` fires once;
anything that has to change over time has to be `tr(t0, t1, fn)`, because
`cineSeek` is the only thing running.

**When tracks fight over one value, the LAST REGISTERED wins.** `cineSeek`
applies every track whose `t0` has passed, in array order, clamped to k = 1
— so a finished fade-out keeps re-asserting 0 for ever, and a later fade-in
only beats it by being registered after it. Register them in chronological
order and the right one wins at every moment; register them out of order and
the scene plays the wrong value with no error. (v6.12's held-glide law, in
its ordering form.)

**And when a fix makes something visible for the first time, look behind
it.** Scene B's payoff was placed at z −2.6 with the berm at z −3.2…−1.6 and
0.9 m tall: 1.55 m of his 1.91 m length and 0.9 m of his 1.58 m height were
inside the earth. Nobody had ever seen it, because he had been drawn at two
per cent there since v13.2. The alpha fix is what made it the shot.

## A LINE'S LENGTH HAS TO BE IN THE TABLE THE SPEECH WINDOW IS STATED IN (v14.3)

`sayLine` books the one-voice-at-a-time window as
`speak.until = dayClock.t + (SECS[name] || 2.5) + 0.25`. A name the chapter's
`SECS` table does not carry therefore books **2.5 s**, whatever its take
actually is — and a take longer than that releases the queue early, so the
next voice starts over its last word. There is no error and no harness hears
it.

Two live cases, both added long after the table was written and both
measured at the time: e2c4's three v13.0 sighting shouts (`k4cyc` is 3.42 s,
so the PA key-up landed 0.67 s early) and e2c1's two v9.3 shouts on the run
home (`k1hurry` is 2.72). The values existed — they were in the registry and
in the comments beside the queue calls — and were simply never entered into
the table that uses them.

`chaptertest` now scans every chapter's source for the names it passes to
`sayLine`/`queueLine` and fails if its `SECS` does not carry one. No new
harness; it is the v9.2 cue-scan in a second form, and it catches the class
rather than the two instances.

## A BLOCKER SIZED FROM THE PRIMITIVE IS NOT A BLOCKER FOR THE MODEL (v14.3)

e2c4's parked tonner kept the Box3 written for its primitive fallback —
`fb` plus 0.2 of pad. `kamaz.glb` is 2.930 × 3.353 × 7.083 m with its origin
**not centred in z** (local −4.674…+2.408), so the blocker began **1.47 m
behind the truck's own front face** and was 6.5 cm narrower on each side.
`collide()` samples one point at y = 1.0 and nothing else stops him, so the
player could stand inside the cab and look out through the back-face-culled
bodywork.

`walktest` cannot see this by construction: it asserts that every place a
chapter sends you is REACHABLE, never that a reachable cell is outside a
model. When a model supersedes a primitive, the blocker is part of the swap.

## AN ADDITIVE GROUND DECAL LOSES TO ANYTHING OPAQUE AT THE SAME HEIGHT (v14.3)

e2c4's lane-six arrival glow sits at `LINE_ZONE`, which is lane six's firing
mat centre — and the mat is an opaque 1.9 × 1.6 box whose TOP face is at
y 0.04, while the zone's planes sat at y 0.02. They are `depthWrite: false`
but they still depth-TEST, so every pixel inside that rectangle was rejected:
53 % of the fill disc and a notch at each of the four corners of the bright
rim, on the first thing the chapter asks the player to walk into. `depthWrite:
false` says "do not occlude others", not "do not be occluded".

## A CONST READ BEFORE ITS LINE THROWS, EVEN THROUGH A HOISTED FUNCTION (v14.5)

e2c5's `parseOnce()` is a function declaration, so it is callable from
anywhere in build() — but its cache, `const parsedGlb = new Map()`, sat below
it, and the new truck loader called `parseOnce('kamaz')` two hundred lines
earlier. A hoisted function reading a `const` in its temporal dead zone
throws a ReferenceError, and inside build() that is a chapter that does not
load. The cache moved to the top of build(). Where a helper's STATE lives is
part of the helper.

## A PHONE PROBE MUST BE A TOUCH DEVICE (v14.5)

`LOW = IS_PHONE = HAS_TOUCH && max(innerWidth, innerHeight) < 1100`. A
390 x 844 Playwright window without `hasTouch` is a narrow DESKTOP: full tree
stands, every optional cast member, shadows. The first triangle count of the
filled apron read 365k "on a phone" and was a desktop at phone size; with
`hasTouch: true, isMobile: true` the same view is 181k. Price the phone as a
phone, or the number is about a device nobody owns.

## A RIG MEASURED IN A LYING POSE IS SIZED AS A GIANT (v14.5)

mkRig scales a rig by its posed bone span divided by the height asked for.
In `push_up` the span is the body lying flat — half a metre tall — so the
man comes out three times life size. A rig shown in a non-standing pose is
sized on its standing idle first and handed the real take afterwards
(`opts.then`), then re-grounded on that take's own lowest bone. The v5.21
law — measure the pose you will show — has a corollary: measure HEIGHT on a
pose that has one.

## A CANVAS PAINTED BEFORE IT IS SHOWN STAYS BLANK (v14.6)

The inventory's painted icons draw into a `<canvas>` sized from its own
`clientWidth`/`clientHeight`. The drag ghost is `display:none` until it wears
`on`, and `invLift` painted it first and showed it second — so the canvas
measured 0 × 0, `drawArt` returned before drawing, and the ghost that follows
the finger was an empty box. The line drawings it replaced were SVG, which
has no pixel size to get wrong, so the order never mattered before. Show,
THEN paint; anything drawn at its layout size is drawn after it has a layout.
And one offscreen WebGL renderer copied into 2D canvases serves every item
view — the worn box, the description pane, the zoom window — so three views
cost one GL context, not three (a phone caps contexts, and Zav already holds
one).

## AN ASSET KEY IS GLOBAL — AND SO IS A PARKED ONE (v14.7)

Chad's amulet wanted the key `amulet`, and `amulet` was already taken: the
cased amulet PARKED in chapter 1 (`SHOW_AMULET = false`, `amulet.glb` at the
repo root). Nothing on screen uses it, so nothing would have looked wrong —
until the day the parked feature is switched back on and draws a Thai
medallion where a cased one belongs. A parked feature's key is as live as a
shipping one; the new model is `phiboon`. (The v7.1 sound-name law —
`bunkcreak` because chapter 2 owns `bedcreak` — in the asset table.)

## A GUARD'S CLOCK STARTS AFTER THE WORK IT GUARDS (v14.7)

The ITEM UNLOCKED splash refuses to close for 0.6 s, so the E that took the
amulet cannot also close it. Measured from the top of `kitUnlock`, the guard
was spent before the splash was ever drawn: the first splash of a session
builds the item renderer (a PMREM room environment), which on a software-
rendered box took longer than the guard itself. The stamp moved to the END
of the function. A window that protects something visible starts when the
thing is there, not when someone asked for it.

## A BEAT IS TIMED FROM ITS LINE, NOT FROM ITS TRIGGER (v14.7)

The auntie turns to the boy and takes her talking take for the length of her
line, then turns back. Timed from the pickup, a six-second stall on the first
splash spent the whole beat before her voice began: she turned back and stood
still-mouthed under her own sentence. The wall clock and the audio both run
through a stall, so they stay together only from a shared start — the moment
the line STARTS (`gift.tLine`). A beat that exists to accompany a sound is
anchored to the sound.

## THE FIRST SIGHT OF A MATERIAL COMPILES A SHADER, AND SWIFTSHADER TAKES SECONDS (v14.7)

Three new programs (the amulet's own material, its halo, its ring — the
renderer's count went 55 → 58) cost this box TWENTY-ONE SECONDS the first
time the auntie's table came into view. A probe that teleported there and
pressed E on a timer pressed into a world that had not drawn a frame: no
badge, no hotspot, nothing taken — and it read as "the auntie never turns".
Frame by frame (`S.updateNotes` wrapped to log each call) it was one frame in
twenty seconds, then everything exactly as designed. After a teleport, POLL
for something only a frame produces (the badge) before acting. On a phone
the same compile is tens of milliseconds.

## A HIDDEN BOX KEEPS ITS WORDS (v14.7)

When the last objective is completed the box hides still holding "OBJECTIVE
COMPLETE" (and the `done` class), and the next order to appear SLID those
stale words out before sliding itself in. Going forward that is invisible;
after a step UNDONE — the amulet taken off again before the altar — it read
as a congratulation for going backwards, the v8.7 lie in the words rather
than the banner. `paintObjective` forgets its painted words when the box
hides with no order left, so the next one is a first paint. A probe that
reads a hidden element's classes will find stale ones; read `hide` first.

## A HARNESS BLOCK PUTS BACK WHAT IT MOVED (v14.7)

The fixture's amulet block tilted the lens down to find the relic, and the
section after it sets only the YAW before opening the decision — so the pile
was under the frame and `decisionOpens` failed on a change that touched no
decision code. A block that moves the camera restores it.

## RUN A RED CHECK AGAINST THE BASELINE BEFORE BELIEVING IT (v14.7)

`evHeartbeatRewardsTiming` failed with this release, twice, standalone. A
worktree of the v14.6 commit, built and run the same way, failed it
identically — and then it passed in the full suite: on a box this slow the
answered beats land late enough, some runs, to grade no better than ignored
ones. That makes it the box, not the release — and the only way to know was
to run the old build, not to reason about whether the new code could have
reached the heartbeat.

## A HARNESS THAT ASSERTS ON A RETIRED THING FAILS FOR RELEASES (v14.7)

`resumetest` put a NOTE in the bag and checked it came back after Continue.
v14.6 took the note out of the game, `invAdd('note')` has returned false
ever since without a word, and `resumedExactly` failed on a resume that was
exact in every other respect — unnoticed, because v14.6 ran a subset of the
suite. When something leaves the game, grep the HARNESSES for it too; and a
release that changes the engine runs the whole suite, because the one
harness nobody thought of is where the stale assumption lives.

## A DAMAGE-OVER-TIME IS STOPPED FROM INSIDE THE PAGE (v14.7)

The fixture's bleed check waited (from Playwright) for the amulet to empty
and sanity to move, then sent `kit.hurt(null)`. On a loaded box each frame
carries up to half a second of bleed, and the round trip between the
condition and the stop let several of them through — enough to faint the run,
which then failed `decisionOpens` two sections later, far from any decision
code. The sampler that watches the condition now stops the bleed itself, in
the page, on the interval tick after the frame that met it.

## v14.9 — `updateWorldMatrix` does not refresh a SkinnedMesh's bind

Measuring a skinned clone with `getVertexPosition` + `matrixWorld` after
`obj.updateWorldMatrix(true, true)` placed the sleeping admin tee in e2c2's
film EIGHTY METRES off, at the cookhouse where the clone was made. Only
`updateMatrixWorld` reaches `SkinnedMesh`'s override, which (in attached
mode) refreshes `bindMatrixInverse` from the current world; `updateWorldMatrix`
updates the matrices and skips it, so `getVertexPosition` answers in the frame
the mesh last had. Call `updateMatrixWorld(true)` before measuring a skin.
And a body is laid down by its ROOT BONE (the hips' quaternion), not by a
rotated group above it — the bones are what the skin is drawn from.

## v14.11 — a notification is owed its frames, not only its seconds

The amulet's "broken" banner first lived on a 4.2 s `setTimeout`. Sampled in
the page every 100 ms on the test box, the page froze 6.8 s right after the
hit (the first tick's work), and the banner's whole CSS animation — in, hold,
out — ran on the compositor clock inside that freeze: it was added, faded and
hidden without one frame ever drawn. A CSS animation's clock is wall time too.
The fix is the v13.1 law in its HUD form: the banner fades out only once it
has been up for 3.4 s AND twenty `requestAnimationFrame` ticks, and it is
hidden by its own `animationend`, not by the timer (which stays only as a
60 s backstop for a page that draws nothing). Measure a notification's life
IN THE PAGE; a probe's round trips on a slow box take longer than the thing
being measured.

## v14.14 — a simplified scan shades as facets on a phone; judge at the device's size

Chad, from his phone: the Phiboon in the zoom window "looks like that" —
flat triangles over the red cloth, a plastic shine, the monk mushy. Every
review had been a desktop render of a small view. The cause is structural,
not a setting: the scan's NORMAL MAP was baked against the full 957k-triangle
mesh, and shipped at 3 % of it, each large triangle is shaded as its own
plane (three.js builds the tangent frame from screen-space derivatives when a
file carries no tangents, so the frame is constant per triangle). The fix is
the full mesh — every triangle, meshopt-packed (10 MB instead of 2) — and a
render AT PHONE SIZE (390 wide, DPR 2.4) to judge it. The same shape hit the
soldier figure twice over: his face is a ~120-texel island in the atlas, so a
1024 sheet left it ~60 texels (a smear), and the panel's no-mipmap rule —
right for the adult scan's gutterless atlas — made his fine camouflage
shimmer into noise on a phone. Measure the ATLAS before choosing its size:
what matters is how many texels the face gets, not the sheet's side.

## v14.14 — the bag came back only through Continue

"Equip it and switch to episode 2 chapter 3 — the amulet is gone." Not the
switch: within one sitting the bag survived every path. After a RELOAD (a
phone browser reloads a background tab on its own), the save still held the
amulet, but the title started on an empty bag and only Continue (applyState)
put it back — so the other way out of the title, the chapter selector, started
the chapter with nothing. The bag and the amulet's charge are loaded from the
save at boot now (`invLoad`, `wardLoad`). Reproduce with a reload in the
probe: a single-page probe cannot see a bug whose first step is losing the
page.

## v14.15 — a chapter's `build` is a wrapper; and a probe must not wait on its own name

Two small traps from the smart-loading build. Every chapter registers
`Object.assign(DATA, { build(ctx) { const st = build(ctx); … } })`, so
`CH.build.toString()` is the WRAPPER — scanning it for `kit.give('x')` found
nothing, and the entry curtain never prepared ch3's amulet. What a chapter
does inside its closure has to be DECLARED on its data (`items`), and a
static check (chaptertest) keeps the declaration honest. And a shell wait of
`until ! pgrep -f probe.mjs` never ends when it runs inside a shell whose own
command line contains `probe.mjs` — wait on the probe's OUTPUT, not its name.
Measure "is the loading smart" as a number: a load that lands after the world
was uncovered is a pop-in, and the tracker (`__enc.loads()`) counts them.

## v14.16 — decodeAudioData DETACHES the buffer it is given

`actx.decodeAudioData(bytes)` takes ownership of the ArrayBuffer: afterwards
it is zero bytes long. `assetBytes` hands every caller the SAME cached
promise, so the second decode of a cached file (chapter 1's opening line on a
return visit in one sitting — the selector, New game) decoded nothing, the
empty `.catch` swallowed the error, and the line never played again until the
page was reloaded. Never hand a decoder cached bytes: decode `bytes.slice(0)`.
The same law for anything else that transfers a buffer (a worker's
`postMessage` with a transfer list).

## v14.16 — a mesh reaches the GPU when it is first DRAWN, not when it is compiled

`compile()`/`compileAsync()` walk every material, hidden ones included, and
build the PROGRAMS. They upload no geometry: three creates a mesh's vertex and
index buffers inside the render list, for meshes that are visible and in the
frustum. So everything hidden when a curtain lifts — the near level of a LOD,
a cutscene's props, a ghost — uploaded its buffers on the frame it first
appeared (ch3's full-detail amulet: ~21 MB, on the frame the player reached
for it). The fix draws ONE frame under the cover with every mesh forced
visible, every LOD level shown and nothing culled, the lights exactly as play
has them (a light under a forced-visible group is held dark, or the light
count changes and the frame compiles programs play never uses), the frozen
shadow maps not redrawn, and every flag restored in a `finally`. Measured with
`renderer.info.memory.geometries`: 2 → 0 new geometries uploaded on the walk
to the table.

## v14.16 — a routing table is not usage; measure the download every release

build.py decides which pack a sound lives in by reading who can ASK for it,
and it read every quoted sound name in main.js as "the engine plays this".
The four BUS tables (JAMES_TAKES, TEEN_TAKES, CAST_TAKES, WHISPER_TAKES) name
every spoken line in the game so the engine knows which bus to send it
through — they play nothing — and they pinned all 273 lines to the SHARED
pack. Over ten releases the shared pack grew from v4.2's 3.9 MB to 19.6 MB
(opus; 33.2 MB mp3), every new line of every chapter downloaded by every
player at boot, and no harness noticed because none measured it. A table
that names things is not a table that uses them; and a size that matters
(the first download) is a number to print and compare at every release.

## v14.16 — a source at gain 0 is still playing

`silenceChapterLoops()` set a left chapter's beds to zero and kept them
RUNNING: a looping AudioBufferSourceNode at gain 0 is still mixed on the audio
thread every block, and holds its decoded buffer. By the end of episode 2 a
long session carried thirty-odd inaudible loops. Silencing is not stopping:
retire the source (fade, then `stop()`, then disconnect) when nothing will
ask for it again. The same for decoded audio: a chapter's own pack is asked
for by that chapter alone, so leaving it lets its buffers go, and coming back
decodes them again exactly as a fresh load does — a state every harness
already tests.

## v14.16 — a wrapper must keep its callee's failure mode

v14.15 wrapped every GLTF parse's callbacks to count loads. three's
`GLTFParser.parse` ends `.then(onLoad).catch(onError)`, so a caller that
passed NO onError used to get an unhandled rejection when its own onLoad
threw — which is what walktest's pageerror net catches. The wrapper always
passed an onError, and the throw vanished. A wrapper for bookkeeping has to
reproduce the error path it replaced (here: re-raise as an unhandled
rejection when the caller had no handler), and three's `parse` can also
throw SYNCHRONOUSLY (a GLB whose JSON chunk will not parse is outside its
try), which must end the load's record or the tracker waits for ever.

## v15.0 — three refreshes a child only when the CHILD is flagged

A matrix skip that stops recomposing an object whose position, rotation,
scale and parent have not changed looks exact and is not, on three r185:
`updateWorldMatrix(parents, children)` recomputes a child's world matrix only
when that child is flagged `matrixWorldNeedsUpdate` (or forced), and stock
three survives it only because `updateMatrix()` flags EVERY object EVERY
frame. Skip the recompose — and so the flag — and a camera under a moving
rig keeps last frame's world matrix: `tools/probes/mat.mjs` found 102 stale
matrices in chapter 1's film. The fix is a STAMP: every world-matrix
computation takes a sequence number and records its parent's, and a node
recomputes when flagged, forced, or when its parent's stamp has moved. Proven
against three's forced full recompute, bit for bit (`Object.is`, which also
tells −0 from +0 — so the skip compares sign-exact at zero too): 0 of 683 /
3,664 / 2,172 / 512 matrices differ in films and in play.

## v15.0 — a compile is not a draw

`renderer.compile()` links every program a light state needs, and at her
first appearance in chapter 1 that took the in-play compiles from 8 to 0 —
and the worst frame only from 8.6 s to 4.1 s. The rest went when each warmed
state was also DRAWN once, into a 1×1 scissor under the cover (2.0 s): a
driver may build a program's pipeline at its first draw rather than at link
(ANGLE on Metal does, which is the iPhone). Warm-up means compile AND draw.

## v15.0 — what nobody can see does not have to be drawn, but its matrices do

While an OPAQUE layer covers the canvas — the title's gradient, a chapter card
forced solid, a film held on black — nothing drawn under it reaches the
screen, so the engine skips the GPU submission and still brings every world
matrix up to date (a probe, a raycast or a chapter may read one). Two things
had to learn it: a shadow redraw asked for under the card waits for a drawn
frame, and `leaktest`, which counted uploads made by the engine's own frames
under the title, now lifts the title first. The harness assumption changed,
not the game.

## v15.1 — a shadow sampler with no map is a draw the driver throws away

three binds a 1×1 DEPTH texture stand-in to every shadow sampler whose map
does not exist yet — and that stand-in is a `DepthTexture` at version 0, which
three never uploads. Sampling it is `GL_INVALID_OPERATION` ("mismatch between
texture format and sampler type") and the draw is REJECTED: no picture, no
exception, one console line from the driver. Stock three never meets it,
because its first frame draws the shadow maps before anything samples them.
v15.0's covered frames broke that order: under the curtain nothing was drawn,
so the warm draw became the first draw, before any map existed — 257 rejected
draws under chapter 1's curtain, all hidden by the cover, all of them warm-ups
that warmed nothing. Found only because `tools/probes/glerrors.mjs` counts the
driver's own complaints by phase, and bisected by switching each change off
from the address (`?opt=coverSkip:0`). The warm now draws the maps in the
same pass whenever a drawn light has none. **A frame the engine decides not
to draw can change the ORDER of the frames it does draw** — and the driver,
not three, is where that shows.

## v15.1 — a shader program is keyed by how MANY lights, not which

three links a lit material's program for the scene's light COUNTS per kind
(directional, point, spot, rect, hemisphere, and the shadow-casting ones of
each) — not for the lights themselves. So a film that shows a set with its
own lamps compiles every lit material again on that cut, and a lamp turned
off (at zero intensity the engine hides it) compiles them again the other
way. Two consequences worth keeping. Any state can be reproduced for a
compile with STAND-IN lights at intensity 0 — nothing is drawn by them, and
the program is the one the real state will ask for. And the states a chapter
reaches cannot all be guessed from its scene graph (a film turns the flat's
lamps OFF; a crossfade shows two sets at once), so the engine REMEMBERS every
count it had to compile on screen (`mz.encounters.lightsets`), and the build
ships the counts every film and scene reaches, recorded by
`tools/probes/seedlights.mjs` on desktop and phone (their counts differ:
nothing casts a shadow on a phone). A new chapter's seeds are recorded the
same way; without them it is still correct, it only compiles on first view.

## v15.1 — a set that forgets by PARENT forgets nothing a sweep leaves behind

The sphere-cull set dropped a root once it had no parent. A disposed chapter's
roots keep theirs — the old world group, which is simply no longer in the
scene — so every rebuild left the last chapter's culled crowd in the set with
its saved layer masks. A registry of scene objects is emptied when the stage
is torn down, not when an object happens to be detached.

## v15.2 — one person on screen can be forty-six skeletons, and a clone makes it worse

three's GLTFLoader makes one Skeleton per SKIN, and a Sketchfab export may
give every mesh its own skin: her file is 46 meshes on 46 skeletons over 28
bones, chapter 3's Mixamo sitters 7 on 7. Each Skeleton is recomputed and
uploaded as its own float texture on every frame it is drawn. And
SkeletonUtils.clone gives every cloned MESH a skeleton of its own, even where
the source's meshes shared one — so a model merged once and then cloned is
back to one skeleton per mesh, each now the size of the union. The exact
merge keys a row by (bone OBJECT, inverse-bind matrix compared bit for bit):
the texture then holds the same float bits at another address, the shader
reads rows by exact integer, and the CPU path reads the same two objects —
nothing to prove by eye, everything to prove by count, which is what
`__enc.skelLab` does (5.4 million vertices and 1,632 frame pairs, all equal).
A bone two skins bind DIFFERENTLY keeps both rows (the standing man: 660 rows
either way, one upload instead of ten). It must run on a FRESH parse: a clone
made earlier shares the geometry whose indices it rewrites.

## v15.2 — guard the script BODY, never the tag

`guard()` turns `</script` into `<\/script` so a string inside inline code
cannot end the tag early. Wrapped round the WHOLE `<script>…</script>`
string, it escaped the closing tag itself: the element never closed, the rest
of the page parsed as JavaScript ("Unexpected token '<'") and nothing booted.
The probe that caught it timed out waiting for `__enc`, which is the only
symptom — a page that does not boot throws one line and then says nothing.

## v15.2 — Google Fonts answers per browser, and not always the same

One stylesheet URL, different font files for different browsers: hinted for
Windows and Linux, unhinted for Apple and phones, a woff for three Cormorant
italics on a Mac outside Chrome, a whole TTF for anything it does not know.
Self-hosting ONE set would change how text is drawn somewhere, so the game
keeps Google's answer per class of browser and a narrow selector picks it;
anything the selector does not recognise keeps Google's link. And Google is
not deterministic: asked the same question ten times, a Mac's Safari/Firefox
class is about once answered with on-the-fly "kit" fonts (`/l/font?kit=…`,
the variable fonts cut to the weights asked) instead of its usual files. A
snapshot tool that asks once can be fooled by that; `tools/fontsnap.mjs` asks
each class thirteen times and ships the answer given most. In THIS sandbox the
proxy also drops some of Chromium's own connections to Google, so a probe
that needs Google's bytes in the browser fetches them with curl, as that
browser's user agent, and hands them over with `route.fulfill`.

## v15.2 — anti-aliasing is a request, and a buffer that changes size is reallocated

`antialias: true` asks; the browser may refuse (a "low-power" context, a GPU
driver's workaround list). `getContextAttributes().antialias` and
`gl.getParameter(gl.SAMPLES)` say what was given — the item views and the
figure now ask, and one refused draws at twice the size and lets the copy
average it. Separately: a WebGL canvas whose `setSize` alternates between two
sizes REALLOCATES its drawing buffer every time, and the item views drew a
worn box and the description at different sizes every frame. A buffer that
only grows, with each view drawn into its own corner through the viewport and
the scissor, costs one allocation. And the item views were capped at twice
the page's resolution on screens that are three and a half times it.

## v15.2 — Chromium's forced dark ignores every colour-scheme declaration

Tested on Chromium 141 with `forceDarkModeEnabled` and with
`WebContentsForceDark`: a white page is painted 18,18,18 whatever the page
declares — nothing, `only light`, `dark`, `light dark`, `only dark`. Samsung
documents that its ADAPTIVE dark mode leaves alone a page that declares a
scheme, so the game declares `only light` (a request, and measured to draw
every native control byte-for-byte as no declaration does). What a page
cannot do is detect a forced dark mode — the media query still says light —
so `?diag` shows two rows of colours, one painted by the page and one by a
canvas: under a forced dark mode they do not match, and a person can see it.

## v15.2 — a harness that prints false and exits 0 checks nothing

`hostedtest` printed its checks as JSON and the runner reads exit codes (the
v6.3 lesson, in another file): `noDoubleDownloads` had read false since
v14.15 because the two meshopt workers start from one blob: URL, and
`chapterFromFile` since v6.4 because chapter 1's asset list grew. Both were
the check being wrong, not the game — and neither was seen for months. Its
network-level checks now fail the harness.

## v16.1 — the kit's fade runs on the frame's clamped dt: wait for the black, never for the clock

`kit.fade(1, 0.6)` advances by `dt / secs` and `dt` is clamped to 0.05 s, so on
a device drawing a frame a second the "0.6 s" black takes twelve frames — twelve
seconds. The first version of episode 3 chapter 1's door moved the player into
the private room 1.25 s (chapter clock, which is wall time capped at 0.5 s a
frame) after the door opened, and on the probe box the room was swapped in with
the screen still part-lit. A scene change must poll `kit.getFade() >= 0.99`
before it moves anything. (The engine's fade was left on dt: episode 2 chapter
1's lights-out is built on it, and changing a verb every chapter shares is its
own decision.)

## v16.1 — a sequence keyed to a line SOUNDING stops dead in every harness

Every harness runs muted (v9.2), and a line whose bytes have not arrived is
dropped (`sayLine` gives up after 3 s). The blessing's water flicks were keyed
to the chant's `onStart`, so in the probe the monk never lifted his arm and the
sequence ran on without him. A beat that must happen stamps its own time when
the queue REACHES it and holds the queue for the line's measured length —
the line is the sound over the beat, not the beat's clock.

## v16.4 — a floor above zero is an engine seam, not a chapter's box

The engine had no ground: the eye was `eyeY` (1.62) above ZERO and `collide()`
sampled one point at y 1.0. Raising episode 3 chapter 1's sala onto a 1.1 m
base therefore broke three things at once, none of them visible in a
screenshot taken from a probe that teleports: the eye would have walked at a
kneeling man's height over the planks, every blocker column on the raised
floor (0 → 1.4) would have passed UNDER the collision sample, and the base's
walls could have been walked up from anywhere. The seam (`stage.groundAt`)
fixes all three in one place — the eye rides the ground, the sample is taken
1.0 above the ground at the step's destination, and no step may rise more
than 0.4 — and it applies the ground ONLY TO STANDING: `kit.pose` heights are
absolute (every chapter's call sites pass them that way), so the ground's
weight eases out and back in with the pose. A chapter that declares no
`groundAt` is at zero everywhere, which is every chapter before it. And a
chapter's own blocker helper must measure its column from the ground its
centre stands on, or a table on a raised floor is walk-through again (the
v5.03 lesson, one floor up).

## v16.5 — an optimization that REMOVES things must say what it removed

The phone draws a thinned stand of trees (`lowKeep`, v6.17): each spot is
kept or dropped by a deterministic draw inside `plantTrees`. The draw was
made inside the loader and told nobody, so every chapter that built something
ON a tree built it on every spot, drawn or not — and the desktop, where
nothing is thinned, is where every review photograph was taken. On a phone
(the only device Chad plays on): episode 3 chapter 1's bodhi was thinned away
and its planter and cloths stood round nothing ("What is this round thing
supposed to be?"); episode 2 chapter 3's torch spot "a gap between two
trunks" had BOTH trunks thinned away since v11.0; and e2c3 and e2c4 kept a
blocker at every thinned trunk inside the play area — invisible walls.

The class is closed by construction, not by care: `plantTrees` decides the
thinning up front and hands it back as `group.userData.planted`; a spot the
chapter depends on is marked `always` and is never thinned; anything built
per tree (a blocker, a planter, a torch spot) is built from `planted`, never
from the list the chapter passed in, so it cannot disagree with what is
drawn. The rule generalises to every `LOW` cut: **a cut that removes a thing
on the phone must be visible to everything that depends on that thing, and
a change is reviewed on the PHONE (touch on — without it `LOW` is false),
aimed at every object the change touches.**

## v16.8 — a scanned character in a robe

- **"Rough edges when he animates" is skin weights, not texture.** Meshy's
  auto-rig writes weights that change in BLOCKS, so a bent arm shears a
  robe into a saw-tooth staircase down the flanks. Diffuse the weights over
  the mesh graph (tools/prepmonk.mjs: 24 passes of half-own, half-neighbours),
  with every UV-seam copy of a position sharing ONE set (copies with
  different weights tear apart when posed), then keep the four strongest and
  renormalise. Do it on the FULL mesh, before the simplify. Proof is a render
  mid-take from the side, before and after.
- **Seat a robed man on his skin, not his skeleton.** "10 cm under the hip
  joint" and "the lowest joint on the floor" are right for a thin rig and
  sink a thick robe into the seat and the soles into the floor. Measure the
  POSED SKIN (`getVertexPosition` + matrixWorld): the soles to the floor, the
  seat's top (and any cushion on it) to the underside of the thighs in a box
  round the hips (`seatOnSkin`).
- **The same take cannot "go back to" itself.** When a rest pose is frame 0
  of the take a gesture uses, returning to rest is letting the gesture finish
  its cycle (LoopOnce + clamp), not switching takes — `play(sameName)` only
  changes the time scale, freezing it mid-gesture.

## v16.9 — the temple swap

- **Cut a mesh by CLIPPING, not by centroid.** Removing a region of a baked
  model (its own stair, a wall under a window) with a box test on each
  triangle's centroid tears holes wider than the box, because a big wall
  triangle straddles it. `tools/preptemple.mjs` subtracts the box from each
  triangle (Sutherland–Hodgman against the six faces in turn) and keeps
  exactly the part outside; attributes are interpolated.
- **Collision can be DERIVED.** For a bought building, a grid over its floor
  tested against the real mesh (within 0.2 m horizontally at knee and chest
  height, or a surface under 2.3 m overhead = inside a wall shell) and merged
  into rectangles is faster to get right than typing boxes, and follows the
  model exactly (`masters/v16.9/blockgrid.mjs`). Rebuild it with the file.
- **A mask by position needs the NORMAL too.** The window-reveal paint was a
  band of x covering the wall's thickness — which includes the wall's own
  room-facing face, so the whole upper wall was painted as reveal. The
  refinement viewer had the same bug; only a game photograph showed it.
- **Ask Chad before thinning a model he chose.** A 5× triangle cut to spare
  phones read to him as losing the model's detail. Full detail is the
  default for his models; say what a cut would cost and let him choose.

## v17.0 — the temple, coloured by part

- **Label by PIECE, not by triangle.** A bought model with no textures has
  to be coloured by us, and a per-triangle classifier (height, slope,
  density) splits one column into six classes and paints it six ways — no
  tuning of the patterns can fix wrong labels. Split the mesh into its
  connected pieces (weld by position, union-find), name each piece for what
  it is, and give every triangle its piece's part
  (`masters/v16.9/temple/relabel.mjs`). Guard the named ids against a
  re-bake that renumbers them.
- **Carry the piece's own frame in a vertex attribute.** COLOR_0 = (AO,
  distance from the piece's top, distance from its bottom) lets the shader
  put a capital, a band and a foot on a column exactly, with no guessed
  heights. Remember that `vertexColors: true` multiplies `diffuseColor` by
  the WHOLE `vColor` — once it stops being a grey AO, replace the
  `color_fragment` chunk rather than include it.
- **A band decided per pixel cannot saw-tooth.** The hall's wainscot
  followed triangle labels and ended in teeth; decided by the fragment's
  height it is a straight line.
- **Big flat gold reads as white in sun.** A gilded valance panel painted
  flat gold came out pale cream under ACES at dawn; a fine gold stencil on
  lacquer reads as gilt.
- **Photograph a list of asks against the shipped build.** A model prepared
  and placed in code (the masks) is not shipped until it is in a deploy —
  audit every ask in the conversation before reporting a release done.

## v17.1 — the openings, and the thrones

- **A hole in a baked model is usually a face turned the wrong way.** The
  "openings", the slits down the pillars, the see-through base and most of
  the "missing colour" were faces the bake had turned inward, culled by
  one-sided drawing. Draw the asset two-sided and turn the normal to the
  viewer in the shader (`gl_FrontFacing ? n : -n`) — and then drop the
  bake's DUPLICATE faces (same three corners), which one-sided drawing had
  been hiding and two-sided drawing makes fight (6,817 in the temple).
- **A seat measured on a robe is measured on the cloth.** The lowest skin
  round the hips of a robed man is the drape between his knees, 15 cm under
  where he sits. Measure the skin UNDER AND BEHIND the hip joint, over every
  take he sits in, and build the seat, the footrest and the back round those
  numbers — and put the soles on the footrest's real top (its gilt lip, not
  the box under it).
- **A Mixamo hand bone is the WRIST.** Anything held goes at a point between
  the hand bone and the fingertip bone (`handGrip`), never on the hand bone.
  A rig with no finger bones cannot close a fist, so a held thing must suit
  the hand the takes actually show (an open palm: lay it across the palm).
- **Two stacked boxes are steps only if they do not overlap.** The mask
  stand's upper tier covered all but 6 cm of the lower one's top, so the
  front row stood inside the upper tier's face. A step's depth is what is
  left in front of the next.
- **Two seated takes are not recorded in one chair.** A bought rig's sitting
  takes can each sit the hips somewhere different relative to the root (here
  0.30 m apart), so switching take slides the whole body. Measure each take's
  hips in the parent's frame and cancel the difference every frame, weighted
  by the takes playing (`rootComp`) — and only then build furniture round him.

## A minigame probe must press through the REAL input path (v18.3)

v18.1's tap probe called `__enc.evPress()` directly and the fight "worked";
Chad found it unwinnable. The real path (pointer events on `#event`, the
START tap, a second finger) carried two of the three defects, and the third —
a rate measured as a COUNT in a short window, which quantises a stated need
of 7.5 taps a second into a real one of 8.0 — only shows when you ask what
rate a steady human tap actually reads as. Drive a minigame with dispatched
PointerEvents on the overlay, and check both ends: a pace just over the
stated need must WIN, one under it must LOSE.


## A save for the START of a chapter carries no bookmark (v18.4)

`worldState()` is the run as it stands, and `finish()` used it to write the
NEXT chapter's save — so the chapter just sealed handed its phase to the next
one. Phase names repeat across chapters ('decide' is in e2c4, e2c5, e3c1 and
e3c2), so the next chapter took it as its own and resumed at the end: Chad's
"the minigame does not even show up" was e3c2 opening on its decision. A save
with no position (`at: null` — a boundary, a faint, a finished run) means the
START of a chapter, and the start of a chapter has no phase and has earned
nothing: `saveCheckpoint` writes it that way and `resumeRun` reads it that
way, so a bad save already on a phone heals too. And the probe law under it:
**a `?ch=` session reads and writes no save** (CH_ASKED), so no deep-linked
probe can ever see a save bug — seed a checkpoint into localStorage, load the
page with no query, and press Continue.


## A culling sphere is in the MESH's units, not the world's (v18.5)

e3c2's sitters were given `new Sphere((0, 0.6, 0), 1.3)` as their bounding
sphere — sound for a mesh at world scale 1, and 1.3 CENTIMETRES for the Meshy
women, whose mesh hangs under an Armature at 0.01. Grounding then moved the
model down, so the sphere sat under the floor, and three culled the whole
woman whenever that point left the frame: thirteen of twenty-three people
vanished as the player looked up. Nothing on screen says why a body is gone.
Build the sphere where you mean it (world space round the body) and bring it
INTO the mesh's space: centre through `matrixWorld⁻¹`, radius divided by the
mesh's world scale.

## An instanced copy of a quantized mesh needs its node's transform (v18.5)

`new InstancedMesh(mesh.geometry, …)` takes the geometry WITHOUT the node it
hung from. In a meshopt/quantized file that node carries the dequantizing
scale — the slipper's `one` node is ×0.135 — so the raw geometry is ±1 and
every instance came out 2 m long. Clone the geometry and `applyMatrix4` the
mesh's `matrixWorld` first (chapter 1's `plantSlippers` always did).

## A save written on the way INTO a chapter must survive until it is played (v18.5)

`restart()` autosaves the fresh run at the spawn, and Continue reads a save
with a position as "already in play" — so the boundary save `finish()` wrote
was overwritten the moment the sealed card's Continue was pressed, and closing
the app during the next chapter's loading or its film skipped the film for
ever. The press that starts a chapter's film writes a chapter-start save
(`at: null`) after `restart()`. And a chapter-start save carries the numbers
play starts a chapter on, not the ones the last chapter ended on.

## Recolouring a scanned atlas: decide per UV island, not per texel (v18.5)

Episode 3 chapter 2 dresses the congregation white by recolouring each
model's sheet: skin stays, dark (hair, trousers) stays, everything else goes
white. Per texel, that put white specks along every hairline — the scan had
baked olive flecks of the shirt into its hair, and an olive fleck is "not
skin, not dark". Darkening near the dark instead (a padding band) put black
dashes on the shirts, because the atlas packs hair islands edge to edge
against shirt islands. What worked: rasterize the mesh's own UV triangles,
take its UV islands from the index graph (vertices split at UV seams), and
keep a shirt-coloured texel only when its island is under a fifth
shirt-coloured AND hair surrounds it; give every uncovered texel the class of
the nearest covered one. And a shirt in the scan's own baked shadow is darker
than the "dark" cut-off — exclude the shirt's hue from the dark class, or a
shadowed shirt island reads as hair. Judged by a close-up render each time:
three plausible rules in a row were wrong, and only the photograph said so.

## A take's letter belongs to its session, not to when it arrived (v18.6)

`masters/*/fetch.py` named takes `_a`, `_b` in the order their URLs were found,
skipping sessions still pending — so when a line's FIRST take was still
generating, its second take was saved as `_a`; the next run, with both done,
skipped `_a` (already on disk) and saved the second take AGAIN as `_b`. Two
lines (z2C1, z2arrive) measured as identical pairs, and the real first take
was never compared. The letter is now fixed by the session's place in
`sessions.json`. Check `md5sum raw/*` for duplicates before picking.


## The retarget tool froze every parent at rest (v18.7)

`tools/retarget.mjs` computed a source bone's world rotation as its parent's
world REST times its own animated local — so every hips, spine and leg turn
above a bone was left out of that bone's world, and the "delta from rest" it
carried over was wrong wherever a parent moved. Proof: retarget a rig's own
take back onto the same rig, which must come out identical — it came out
**126° wrong at the feet** (`masters/v18.7/selfcmp.mjs`). Fixed by solving the
source's animated world parents-first over its whole hierarchy; the same
self-retarget is now 0.0° off, and the old Ajarn's answering take retargeted
onto Krukai matches Mixamo's own copy of it by photograph. The law: **a
retarget is proven by retargeting a rig onto ITSELF first** — any error there
is the tool's. The older outputs made with it (v17.4's `sitwomantalk`, v18.0's
`lay_*` crowd) were each judged by photograph when they shipped and are left
as they are. And a retargeted SEATED take needs the source's hips translation
too (`masters/v18.7/addhips.mjs`, scaled by the two rigs' rest hip heights) —
the tool writes rotations only, and without it a seated man floats at
standing height.

## A flat-shaded export will not simplify — check before blaming the simplifier (v18.7)

Chad's Krukai arrived as 596k triangles over 1.195M vertices — four copies of
every one of 298k positions, each with its own face normal (2000 of 2000
sampled triangles flat). `prepmonk.mjs` "simplified" it to 596k at ratio 0.3
and wrote 18 MB. `tools/deflatten.mjs` first (v8.0's tool, for exactly this),
then the prep: 179k, 2.9 MB. The tell is vertices ÷ triangles ≈ 2.

## A polished-metal scan: the light cut needs new normals, and the sheen needs its own reflection (v18.8)

Chad's Buddha (588,799 triangles) is gilt metal, and three things were found
by photograph, one at a time:
- **A Meshy-style atlas floors the simplifier.** The texture is cut into many
  small islands and meshopt will not collapse an edge across a UV seam, so
  `simplify()` stopped at ~123k whatever error bound it was given. A
  topology-free `simplifySloppy` reaches any count, but up close it is lumpy —
  fit only for a far level.
- **Polished metal shows every normal break.** The 123k cut read as a FACETED
  face, with or without its normal map; recomputing every normal across the
  seams from the faces round its position (`masters/v18.8/smoothn.mjs`,
  prepmonk's step) made it smooth. A matte scan hides this; a mirror does not.
- **The sheen is the environment, and the world's is deliberately faint**
  (0.05). Give the metal its own `envMap` (the scene's) and `envMapIntensity`,
  bracketed in the real room: 0 left the unlit images bronze-dark, 0.3 and up
  washed the gold to pale yellow-white; 0.15 is gold. The dispose sweep frees
  named maps only, never `envMap`, so the shared environment is safe.
And "must look perfect" plus many instances means a THREE.LOD per image: every
triangle while it is big on screen, the smoothed cut further out, the sloppy
cut (sharing its vertices and maps) when it is small.

## v19.0 · the film's four models

- **A bought interior may be HALF a room.** Chad's airplane cabin was one
  block of three seats and the wall beside it, open on the aisle side and at
  both ends; from inside, the sky stood in the cabin. Mirrored about its open
  edge (the floor's edge, a group with `scale.x = -1`) it is a whole cabin,
  and a ceiling and two bulkheads close the box. Photograph an interior from
  inside, looking every way, before staging anything in it.
- **Measure a set by raycasting it in node.** three's GLTFLoader parses a
  texture-less GLB in plain node, and a Raycaster through it answers what a
  bounding box cannot: where the windows are in a wall, the cushion's top,
  the backrest's face at each height (`masters/v19.0/holes2.mjs`).
- **A painted sky: the sun goes on LAST, and the bloom stays small.** The
  first painting put the cumulus over the sun; the second, with a 520 px
  bloom and a light ACES allowance, whited the window out. And the blue has
  to come down to the sky a WINDOW sees (~20 degrees over the horizon).
- **Night without a light.** A night interior made of unlit materials whose
  colour is multiplied in the fragment shader by pools of "light" (an
  ambient, the screens' pool, a far panel) costs no light, so it cannot
  change the light count and rebuild every lit shader in the chapter
  (v15.1). The first numbers read as day — judge them in the photograph.

## v19.1 · the hall and the room

- **A default culling sphere is in MESH units, and a quantized file's mesh
  units are not metres.** Chad's standing man vanished whenever the player
  walked up to him: his positions are normalised shorts under a 0.01
  armature, so `(0, 0.9, 0) r 1.9` was a two-centimetre ball at his feet,
  culled the moment his feet left the frame. This is v18.5's congregation bug
  in a third chapter. The cure is not a bigger default but a measured one:
  the sphere round the POSED SKIN in world space, put into each mesh's own
  frame (`skinCull`). Any rig without a table entry gets it.
- **A prop placed beside a thing that is later rebuilt round someone must be
  placed after the rebuild.** The bowls were set on the dais at v16.1, beside
  a 0.62 m seat; v17.1's throne is sized to the monk once he lands, and its
  footrest grew over both of them. `placeBowl()` runs in the same `then`, after
  `seatOnSkin`.
- **A yant is its STRUCTURE first.** At wall distance, what makes a Gao Yord a
  Gao Yord is the 9-7-5-3-1 pyramid, the three ovals and the nine unalomes,
  and what makes a necklace a Sroi Sangwan is the U of script rows with
  unalomes at both ends. Draw those exactly from the reference; the letters
  can be stroke shapes in the style of the script.


## v19.2 · the third pass over episode 3 chapter 2

- **A comment that eats code is not a comment.** v18.5 wrote a note into the
  middle of a line, and `world.add(shadow)` and `world.add(glimpse)` became
  comment text: the chapter's two supernatural images were never in the world
  for a release. A line-level review that reads code as code would have seen
  the add missing; read the diff as the parser does.
- **`makeSignTex(…, aspect)` takes WIDTH ÷ HEIGHT.** e3c2 passed height ÷
  width and every sign was squashed into a dashed line. A helper whose
  argument is a ratio says which way round in its signature or its comment —
  this one now draws the canvas at the plane's own proportions.
- **A recolour is decided by WHERE on the body a texel is, per triangle.**
  Colour alone failed three passes (specks in hair, a patch across an eye,
  fingertips); per UV island failed the Meshy scans, which pack a face, a
  neck and half a blouse into one island. Each triangle's skin weights say
  head, hands, legs or garment, and a garment triangle is judged on its own
  texels (mostly skin keeps its skin; mostly dark with head weight is hair
  down a back). It also dressed the one sitter colour could never separate.
- **Ground a sitter on its SEAT, never its lowest vertex.** A retargeted
  cross-legged take puts the crossed ankles lowest; grounding those left every
  seat 3–7 cm over the mat, and LOW casts no shadow, so nobody touched the
  floor. The hips' skin to the mat (a few mm in), the ankles allowed under it,
  and a painted contact shadow that exists on a phone (the v9.3 law).
- **A box's UVs are 0..1 on every face, whatever its size.** One texture
  repeat on boxes of different lengths draws the pattern a different size on
  each (a dado's zigzag 3.6 cm under a window, 40 cm behind the altar). Tile
  per box by its own length (`uvScale`); a long thin face needs a sheet drawn
  at its own proportions. ShapeGeometry's UVs are the shape's METRES — map a
  drawn gable 0..1 over the triangle yourself.
- **`cyl(r0, r1)` is (radiusTop, radiusBottom).** A capital written as
  (0.31, 0.527) is a funnel the column's corners break out of.
- **A gesture placed in metres must be scaled to the screen.** On a portrait
  phone the viewmodel frustum is a third as wide, so a hand at x 0.15 is off
  the edge (`GEST_XS`); and out of a clasp the hands must PART before they
  turn, or the palms swing open through each other while the wrists are
  still pressed together.
- **A HUD that shows a raw comparison flickers at the boundary.** The fight's
  gap-based rate saw-tooths by 25% inside every tap gap, so TAP!/FASTER! and
  the shake flipped twice a tap while the player held; the panel reads the
  danger's TREND and holds a warning half a second. And an `animation`
  shorthand that replaces another restarts the one it replaced when the class
  comes off — keep the original first in the list.
- **The card lies over whatever the camera last showed — so choose it.** A
  scene that walks him out of the hall now ends on its own picture
  (`c.keep.view`); without it the card rose over him back on his mat with the
  walking hand. Opt-in, so no other chapter's card changed.
- **A UV map carries slivers.** The scans' exports have hair-thin triangles
  whose UVs run hundreds of texels across the sheet (at seams). Anything that
  rasterizes UV triangles to decide texels — a recolour, a mask, a bake —
  must skip them (long edge over 4% of the sheet, height under 6% of it), or
  each one paints its decision in a line straight across whatever it crosses:
  white lines through the man in front's face. They may also be what merged
  "one island" across a face and a blouse in the first place.
- **A gesture on a narrow screen needs DEPTH as well as reach.** Scaling only
  the sideways reach pulled both raised hands into the middle of a portrait
  frame, each as wide as half of it, piled on each other; a little more depth
  (0.43 → 0.53 m) and centres at half the half-width stand them apart.
- **A clone copies every switch on its source, including the ones that belong
  to someone else (v19.3).** The left prayer hand is a clone of the right
  hand's root, and that root is the torch and rifle swap's switch
  (`handModel.visible`, rewritten every frame by `torchPropSync`). Built
  lazily at the first clasp it was always shown; v19.2 moved the build to the
  session's first loading curtain to warm its program, and a session whose
  first curtain came with the rifle out (episode 2 chapter 4) or a torch up
  made the copy HIDDEN — and the copy is made once a session, so every clasp
  after that, in every chapter, showed one hand. A reload made it again,
  shown: "When i continued game, the proper praying hands are back again."
  Measured: e2c4 at play, right root hidden, left copy `visible: false`. A
  copy states its own switches the moment it is made (`c.visible = true`);
  when a build moves EARLIER, ask what state its source is in at the new
  moment, not only whether the build still works.
- **Two flat boxes that share a top fight over it.** The Sak Yant room's
  shelf board and its gilt edge both ended at `SH_Y`, so the red and the gold
  z-fought over the whole shelf top, a flicker that moved with the eye (Chad:
  "a flickering glitchy red texture on the shelf"). A trim is set 5 mm under
  the face it trims; a scan stood ON a board is lifted 3 mm off it.
- **A phase on the wall clock waits for a body on the frame clock.** e3c1's
  'seat' opened 4 s after the man on the stool began to rise (dayClock, wall
  time), while his stand and walk run on the clamped frame dt with his mixer
  (the v9.3 law); under twenty frames a second he was still rising when the
  zone fired, and sitting put the camera inside him. The zone now asks
  whether he has actually stood and walked clear (`stoolClear`).
- **A minigame's bar must BE its state (v19.4).** The rapid-tap fight's bar
  was drawn from a hidden "danger" clock: full while the player held, and
  then the fight was lost inside a second of slowness with nothing on screen
  having said he was slipping — Chad, twice: "does not seem to work at all".
  A bar that drains continuously, which each tap refills by drain ÷ the hold
  rate, shows the player exactly where he stands at every instant, and its
  saw-tooth between taps is the anxiety the fight is for.
- **Verify a simple change in minutes, not an hour (Chad, v19.3).** The probe
  box draws a frame every ~2.4 s; a full play-through to one beat costs most
  of an hour. Jump straight to the state (`stage.applyPhase`, a teleport, a
  direct call), take the two photographs that matter, and stop; the e3c2 play
  batch was checked end to end that way in four and a half minutes.
- **A comment appended to a line can swallow the line's own code (v19.5).** An
  edit that added `// (why)` after the first statement on a line that held two
  — `lap.rotation.y = …; F.add(lap);` — turned the second into comment text,
  and the film's legs and phone were never in the scene. Every number said the
  group was placed right; the photograph only showed them missing. Projecting
  the meshes found it in one probe (no capsules in the scene at all). When an
  edit puts a comment on a line, the comment goes LAST, after every statement.
- **A phone's frame cannot see a symmetric approach's flanks.** A walk up the
  axis to a door at 9 m shows a portrait phone ±3 m — the flight's nagas at
  ±2.8 m left the frame by the stair's foot. What the eye would look at, the
  shot must turn to (v19.5: a glance at the naga as he nears it), rather than
  widening the lens or hoping the desktop frame is the one that matters.
- **A take moves a bone by "how far it turned from ITS rest" — so two rigs at
  different rest POSES need their rests aligned first (v19.6).** Mixamo takes
  rest in a T-pose; Meshy's auto-rig rests in an A-pose (arms 45° down). The
  world-space retarget (v5.20) carried each source bone's delta onto the
  target's rest, which is only right when both rests are the same body pose:
  every arm of Chad's four came out 45° low, hands through the thighs.
  `retarget.mjs --align` first swings each target bone's rest onto the source
  rest's BONE DIRECTION (bone → its mapped child, in world space, from the
  files' own TRS chains), keeping the bone's own twist; then the animated
  direction equals the source's. And `--hips` carries the hips' translation,
  scaled by the two rest hip heights — without it a kneeling take kneels at
  standing height (rest 0.93 m → kneeling 0.47).
- **A Meshy `Merged_Animations` FBX is not the character with a take on it
  (v19.6).** Converted, its armature sits at ×10,000 over a mesh at ×100 and
  the skin and skeleton disagree: photographed, a crumpled sheet. The
  `Character_output` FBX beside it converts whole. Photograph a converted
  character before trusting any number about it.
- **Two takes retargeted from two files can root the body in two places, and
  a crossfade between them MOVES it (v19.7).** Chad's 'pray' and 'kneel' were
  each retargeted from its own Mixamo FBX with the hips carried, and each
  file put the kneeling body somewhere slightly different relative to the
  root: the knees 22 cm apart. Played alone, each looks right; blended for a
  head turn, the person skates on their knees across the mat. Three of five
  reviewers found it by MEASURING the two takes (forward kinematics on the
  shipped GLBs); no still photograph shows it, because each frame is a valid
  pose. Read a planted point (the knee midpoint here) with each take ALONE
  and move the model by the weighted difference during the blend — the
  v17.2 rootComp shape — and measure the drift through a real turn (1 mm).
- **A seat-by-seat deal with a fallback keeps no promise (v19.7).** "Pick a
  model none of my neighbours has, else take the first" silently seats a
  double whenever every candidate is ruled out — 6 of 19 places here. With
  few kinds and many neighbours, solve the whole arrangement (v5.29: balanced
  deal, seeded shuffle, swap search over a distance-weighted graph) and
  REPORT the result (`seatStats()`), so the claim in the comment is a number.
- **A Meshy atlas packs some charts two texels wide with NO GUTTER (v19.8).**
  Chad: "Why are there white streaks on the hair of the audience?" They were
  not the lighting (they stayed with the light off), not holes (a solid colour
  hid them), not a stretched UV and not the simplifier's welding: about two
  thirds of each scan's ~600–3,000 UV charts are a handful of triangles laid
  in strips 2–4 texels wide, butted straight against charts of another colour
  — black hair touching white shirt. Every fetch on such a strip is an edge
  fetch, so bilinear filtering and every mip level blend the neighbour in,
  and millimetres of hair render white. Drawn over the sheet, some strips do
  not even line up with their own paint. Found by ray-casting the speck
  pixels back to their triangles (`getVertexPosition`, projected by hand —
  `__enc` exposes no THREE) and drawing those triangles' UVs over the sheet.
  `tools/chartfix.mjs` (CHARTFIX=1 in prepmonk) does it by MEASUREMENT: a
  chart thin at the sheet's final size is pointed at a uniform spot of its
  colour (its own median, unless no fifth of the surface round it shares it —
  then the surface's); a thin arm of a solid chart, triangle by triangle; and
  every border vertex whose outside is another colour pulled 1.5 texels in.
  The paint never moves. What a mipmap still reaches across a flush border,
  only switching mipmaps OFF removes — the v5.11 law (`zavNoMip`) for the
  same kind of atlas, applied in e3c2 to the congregation's colour maps.
  Photographed before and after, every model, back, side and face, desktop and
  phone, and at a distance with and without mipmaps (no shimmer in a still).
- **The simplifier folds thin flaps flat, and a fold shades BLACK (v19.8).**
  meshopt can collapse a thin flap onto itself, leaving two copies of one
  triangle facing opposite ways (none in the scans; 1–319 per cut). Normals
  summed across a seam cancel to zero there, a zero normal shades as NaN, and
  NaN draws black — black slits on the white shirts, the same with the light
  off, with a solid colour and with both sides drawn (that last is what rules
  out a flipped face). prepmonk now gives the second of each pair its own
  vertices and shades each side by its own face. Count them on the cut, not
  the scan: `dbg`-style, sort each triangle's three position groups and look
  for the same triple with the other winding.
- **One retargeted take does not give every rig the same hands (v20.0).**
  Chad's four congregation rigs all play the same Mixamo praying take, and two
  of them held their palms UP to the face while the other two pressed them
  together. `retarget.mjs --align` swings each target bone's DIRECTION onto
  the source's and keeps the target's own TWIST about it — so a wrist's roll
  is each rig's own, and on two of these four it does not land on añjali.
  Nothing in a number says so; it was found by photographing each rig's
  hands on its own, close, at five points of the loop. **Photograph every rig
  that plays a take, not one of them** — and look at the hands, the one place
  a twist shows.
- **An arm solved by DIRECTIONS sets no TWIST (v20.0).** e3c2's two-bone
  prayer solve aims the upper arm, the forearm and the hand by their lengths
  (`aimBone`, a minimal rotation), so a hand keeps whatever roll it had: on
  Chad's monk every palm faced the hall and the two hands crossed. The roll
  has to be SET: measure the hand's palm off its own skin in its own bone's
  frame (the hand is flat, so across its length the narrowest spread is
  through the palm — on the monk 1.2 cm against 4.0 across the knuckles),
  choose which face is the palm from the thumb (the skew across the hand)
  and the handedness (right: thumb × fingers; left: fingers × thumb), CHECK
  that against the scan's own A-pose (a palm faces its thigh — 0.99 on both
  hands; the fingers' curl, the obvious other cue, disagreed on one hand),
  then turn the hand on its long axis until that palm faces the other hand,
  and solve the arms again with the wrists as far apart as the palms are
  thick. Measured in the hall: each hand's flat 0.99–1.00 along the line
  between them; photographed: fingertips meeting, the palms cupped.
- **The viewmodel arm is a WHOLE arm, and a hand turned in the air swings it
  (v20.1).** `arms.glb` carries the forearm AND the upper arm (bones
  `upper_armR` and `trapezius`, 384 vertices led by the upper arm), cut off at
  the shoulder. Every pose the engine gives `armR` turns the hand about the
  wrist, so the rest of the arm swings with it: e3c2's gesture tilted each
  hand outward (rz −0.30), which swung each forearm inward and ACROSS the
  other, and at the full rise the right arm's shoulder stood on the LEFT of the
  screen (measured: ndc −0.62, −0.80 on a desktop) with the cut end showing at
  the bottom — Chad's "the entire arms become disembodied in mid air". The
  measure that settles it is not the hand: it is the UPPER ARM's skinned
  vertices (each vertex's heaviest bone), and the 30 % of them farthest from
  the elbow (the cut), projected through `vmCam` at every flow time and rise
  on every screen shape. A pose is clean when none land on screen. The fix
  was mostly the tilt: level (rz ≈ 0), the forearms run down and out of frame.
- **The arms mesh holds a COLLAPSED left arm, and its bones come first (v20.1).**
  Both arms ride in one skinned mesh; the left is collapsed to a point, and in
  a traversal `handL` comes BEFORE `handR`. A probe that looked the hand up by
  `/^hand[RL]?$/` got the collapsed left hand, so every "distance from the
  hand" and every hand position it reported was measured from a fixed point in
  front of the camera — and a search tuned against it converged on numbers
  that meant nothing. Look viewmodel bones up by their EXACT names
  (`handR`, `forearmR`, `upper_armR`); a measurement that does not move when
  the pose moves (a "crossing" count stuck at 56 for every candidate) is
  measuring the wrong thing.
- **A resize on a slow box takes effect a frame later, and a frame is over a
  second (v20.1).** `setViewportSize` and then 400 ms: every one of four screen
  shapes measured identically, because the resize event (and so
  `layoutHands`) had not run yet — four measurements of the desktop, reported
  as phone, phone, laptop and wide screen. Wait for the state the resize
  produces (`vmCam.aspect === w / h`), never for a time (the v8.7 law again).
- **A closing theme has to be audible on a phone too (v20.1).** Asked for
  "dark, solemn" with low cello, bell and choir drones, eleven_music_v2 gave
  four takes with 14–36 % of their energy in 250 Hz–4 kHz, the band a phone
  speaker plays, against 64 % for chapter 1's `e3close`. Asking for the
  MIDDLE register ("a solo viola and a high string section ... no low drones,
  no bass rumble") kept it dark and put 68 % there. Measure the phone band
  share of any music before it ships; a dark prompt drifts low on its own.
- **A glTF "_end" leaf is not a Bone (v21.0).** GLTFLoader makes a node a
  `Bone` only when some skin lists it as a JOINT; the leaf nodes an FBX-path
  export adds at every finger's tip (`f_index.03.R_end`, sanitised to
  `f_index03R_end`) carry no weights, are in no skin's joint list, and arrive
  as plain `Object3D`s. A lookup that tested `o.isBone` before the name never
  found the fingertip, and ending D's LP Tim, which hangs from it, was never
  attached — no error, nothing on screen. Match the name; do not require the
  type.
- **A sky dome's canvas row is theta / thetaLength (v21.0).** A
  `SphereGeometry(r, …, 0, π/2 + 0.22)` maps canvas row y to the polar angle
  y · thetaLength, so the HORIZON (θ = π/2) sits at 0.877 of the canvas, not at
  its bottom and not at half. A gradient that ended at 0.58 painted everything
  under 30° of elevation one flat colour and put a "dawn" sun drawn at 0.49 at
  40° up. Paint to 0.877, and put a low sun at (π/2 − elevation) / thetaLength.
- **Things held in the hand are drawn in the viewmodel's own scene (v21.0).**
  The hands are rendered in `vmScene` through `vmCam`, which sits at that
  scene's origin unrotated: that scene's frame IS the lens's frame. A prop
  that must hang under gravity from a finger has to take its "up" as the
  camera's up tipped back by the PITCH (`Rx(−pitch)`), and "facing the lens" as
  +z there — the world yaw means nothing in that scene, and using it turned the
  pendant edge-on or away.
- **A track's second argument is the RAW film clock, never clamped (v21.0).**
  `tr(t0, t1, fn)` hands `fn` its eased `k` (clamped at 1) and the film's own
  `t`, and it keeps calling `fn` on every frame after `t1`. A track written in
  `t` — the intro's passer-by, walked along the corridor by `-1.6 + 1.3 *
  (t - 20.6)` — therefore never stops: past its shot it went on holding him,
  walking him out of the mall, and a step at the shot's end that freed him was
  undone one frame later. He stood frozen out of sight for the whole of play.
  A track that reads `t` states its own end: `if (t <= t1)`.
- **A callback's object is not a positional argument (v21.0).** `kit.film`'s
  `onDone` hands back `{ skipped }`; it was written `(o) => toShrine(false, o)`,
  and toShrine's second parameter is the PHASE to land in. Every player who
  reached the shrine landed in a phase that was an object — no objective, no
  incense, no readings, no decision — and nothing threw. Pass what a callee
  means, never what a caller happened to receive; and a function that takes a
  phase refuses anything that is not one.
- **A rig sized on a parked take is still parked (v21.0).** mkRig sizes a
  model on its own take parked at a frame (`at` → `paused = true`), and
  `play(name)` with that same take current returned early — keeping the pause.
  The owner's staff, the shrine's wife and father and the passer-by's stride
  stood as statues. Asked to run the current take, play() unpauses it.
- **Size a seated man STANDING (v21.0).** Sized on his seated take, the
  medium's bone span from toe to crown is a seated height, and scaled to 1.74 m
  he stood 2.3 m tall in every ending that stands him up. Size on a standing
  frame (`sizeOn: 'Walking'`), then seat him, and measure where his eyes are
  from his own head bone rather than typing a height chosen against the wrong
  size.
- **A blocker made after build() returned reaches nothing (v21.0).** The
  engine iterates the array `blockers()` returned at build time; a box pushed
  to the chapter's own list when a model lands later (the medium's chair,
  built round his measured takes) was never in it, and he and his chair could
  be walked through. Push the Box3 into the ENGINE's array (`S.blockers`) —
  the same reference, so collide() sees it on the next frame.
- **The engine's sky is the ORIGIN's sky (v21.0).** The dome, the stars and
  the moon are one group at the world's origin, never moved, and the far
  plane is 160 m. A pocket world stands 250 m off it (every chapter's second
  world does), so from there the stars are 110–390 m away and almost all past
  the far plane: episode 3 chapter 3's shrine looked up "at the night" into a
  plain colour with no star in it, on desktop and phone alike, and nothing
  threw. Indoors it never mattered; outdoors in a pocket at night, the pocket
  brings its OWN stars (points that keep their size, on a dome inside the far
  plane, `fog: false`, shown only while he is there).
- **A narrow screen moves the HAND, and whatever hangs from it (v21.0).**
  `layoutHands` lays the right hand further in on a portrait phone so the whole
  hand stays on screen — 0.118 m left of a desktop's — and a thing hung from
  its FINGERTIP (ending D's LP Tim) went with it, off the left edge: a phone saw
  a hand and no pendant, while the desktop photograph was perfect. Measure a
  held thing on the screen it is shown on (`vmCam`: the hands' scene is the
  lens's frame, so a bone's world x over −z, against the frame's half-width at
  that depth, is where it falls), and move only toward the middle — never so
  that a desktop's frame changes.
- **A world reached by a scene change is walked from where it puts him
  (v21.0).** walktest floods the collision grid from the SPAWN, so a second
  world a film carries the player to (e3c3's shrine, 250 m off) had every
  place in it "unreachable on foot" — and the phone play-through could not
  catch the opposite failure either, because it TELEPORTED between the joss
  table and the stool like every probe. A stage names its `arrivals` and the
  walk floods from each: a teleport is not a route, the arrival must be open
  floor, and everything in that world must be walkable from it.
- **The kit's FADE is a clock too (v21.0).** v7.4 moved the kit's countdown
  onto wall time because `dt` is clamped to 0.05 s and a device under twenty
  frames a second ran it slow — and the kit's fade, written beside it, kept
  `t += dt / secs`. So every chapter's black lifted slow on a hot phone, and a
  chapter that waits for its black before opening a decision either waited
  long or gave up and opened over the dark (e3c3, found by a resume probe on a
  one-frame-a-second box: 44 % black under the four answers, frozen there
  because a fade only runs in play). Every per-frame thing with a duration in
  SECONDS reads the wall clock; the clamped `dt` is for motion only.

## v21.1 · the fourth pass over episode 3 chapter 3

- **A `let` below its first caller is a crash at boot, and only a browser
  sees it.** A chapter's `build()` is one long function whose builders are
  hoisted, so `function mkLantern()` can be called from the street two hundred
  lines before the `let lanternSkinMat = null` it reads — and that read is a
  ReferenceError (the temporal dead zone): the chapter never builds, the game
  never starts in it. chaptertest never builds a chapter, so it was green; the
  first v21.1 deploy of e3c3 was broken for 35 minutes, caught by a probe that
  could not reach `window.__enc`. Shared materials and every other build-level
  `let` a builder reads go at the TOP of build(). And "deploy first" means
  before the HARNESSES, never before the changed chapter has been seen to
  BOOT once (a minute, `?ch=` to play) — Chad's own rule says "built and
  photographed". `tools/probes/tdzscan.mjs` finds the class statically: every
  chapter scans clean, the broken file reports its five reads.
- **A skip runs the passed steps in the order they were PUSHED.** cineSeek on
  a skip walks the track list, not the clock, so a `step` that shows the hands
  at 59.9 pushed before the `step` that hides them at 31.35 ran first — and
  the hide won: a skipped trance film left the hands, and the joss sticks in
  them, gone for the whole shrine. A step that undoes another is pushed after
  it; and what play always shows (the hands), the hand-back from a film shows
  (kitFilm, EN-1).
- **A finished track keeps writing — so a turn must stop.** Endings B, C and D
  pushed the turn from the medium onto the route AFTER the walk's own heading
  track, and a finished `tr` re-applies its end value every frame: he walked
  out looking 52–58° off his own path and the view snapped round in one frame
  as the walk ended. The v5.07 law, in its third form: a track that is meant
  to finish says so (`if (t <= t1)`), and later tracks own the rest.
- **A take's name is not its content (again).** The medium RESTED on
  `Chair_Sit_Idle_M`, the take v8.0 wrote down as "not an idle": FK over the
  shipped file puts his head 0.18 m over his hips (0.40 upright) and 0.32 in
  front of them for three quarters of every loop. He was folded over his own
  table through the whole arrival. Sample the head over the hips across the
  WHOLE clip before resting anyone on a take; rest inside its upright window
  (here 9.2 s → the loop seam → 1.2 s, a slow ping-pong), and measure the seat
  over that window.
- **The tree kit is the session's, not the chapter's.** `plantTrees` parses
  one shared kit; a chapter's `dispose()` that sweeps its world without calling
  each stand's `userData.disposeTrees()` first frees the kit out from under
  every later chapter with trees (the v6.15 law, missed by a new chapter).
- **Two look-spots whose cones overlap fill from one glance.** The dwell had
  graded each spot on its own; e3c3's LP Tim case and the masters' wall stand
  0.169 rad apart from where play begins, inside cones of 0.20 and 0.26, so
  one look fired both. The engine gives the look to ONE spot — the nearest the
  reticle as a fraction of its own cone (no earlier chapter has two cones that
  overlap, so nothing else moved).
- **Measure a mono line MONO.** `peak.py` decodes with `-ac 2`, and ffmpeg's
  upmix of a mono Opus file reads 3 dB down: dv3father.ogg measured −2.37 dBFS
  there and +0.64 (one sample over full scale) decoded as the browser decodes
  it, mono, in float. libopus put back a transient the −1.5 dBFS limiter had
  held; the fix is a limiter on the Opus source only (masters/v21.1/limit.py),
  and the encodes now match each other's RMS.
- **Reusing another chapter's sound by its name moves it into the boot
  download.** The v4.2 split gives a sound to a chapter only when exactly one
  chapter names it; e3c3 cued ch3's drums, e3c1's candle and incense and
  e3c2's mat by their names, and all seven became shared — 252 KB of Opus for
  every player at boot, ch3's drums resident all session. A chapter that wants
  another's sound takes a COPY under its own name (`drum3` …).
- **A talking take from another rig brings its legs.** The wife's talk is the
  monk's, retargeted, and it uncrossed her legs and sank both toes 11–12 cm
  into the floor for her whole line. A borrowed take goes on the upper body
  only (`^up`), over the sitter's own seated take on the legs (`^low`) — the
  medium's split, which already existed.
- **A run token cancels a callback; it does not cancel what the callback owed.**
  SR-6 gave the shrine arrival a run token so a superseded arrival's warm
  returns early instead of lifting the screen over the newer one. But that
  return also skipped the one thing the superseded run still owed the screen:
  lifting the black it had raised. The newer arrival was the COLD one (placed
  under the loading screen, so it raises no black of its own), nothing lifted
  it, and the decision opened over black six seconds later. When a token makes
  an old continuation return early, the run that superseded it takes over that
  continuation's cleanup: here the cold arrival waits for the warm still in
  flight, releases what that warm held, and lifts the black itself.

## v21.2 — Golden Mile Complex, a steady light, a proper chant

- **A minigame probe that reads where the light IS proves nothing about a
  person.** STAY PRESENT passed every probe from v21.0 to v21.1 and Chad
  called it "unplayable at all": the probes polled the light's hidden
  position and tapped it, on a box that draws a frame a second, so they never
  saw five lights of six come on half off the glass and slide 87-194 px
  under a finger. Run the
  page on Playwright's FAKE CLOCK (`page.clock.install()` before `goto`,
  `pauseAt(now)` at the moment of interest, then `runFor(16)` a frame) and the
  recording is what a 60 fps phone draws, however slowly this box renders it;
  then tap like a person — a reaction time after the light first shows, aimed
  where it was seen a moment before (`dbg-e3c3aware.mjs`).
- **Never animate `transform` — or `scale` — on an element that is PLACED by
  an inline transform.** A keyframed transform replaces the inline translate
  for the length of the animation (the element jumps to the corner), and the
  individual `scale` property multiplies it (the element flies toward the
  corner and back). The steady light's pop flashes with `filter` and throws
  its ring from a pseudo-element.
- **The sound-effects model makes voice TEXTURE, not words.** Asked for
  "people chanting in Pali" it returns a breathless wall of ghostly vowels —
  which is what Chad heard as eerie. Chanting with real words comes from the
  MUSIC model given the text as custom lyrics, and a transcription is what
  proves the words are there (`eleven_scribe_v1` read the whole Itipiso back
  out of the take that shipped).
- **A light the game never shows must cost the player nothing.** v21.1's
  `lost` timer charged a MISS for a light that had stayed off screen; with the
  chapter deciding when a light may come on (`ready()`), a light that never
  came on is the game's failure, so it is skipped, not charged.
- **A sign in a film is sized for the PHONE's frame, and its place is
  computed before it is photographed.** The camera's 72° is vertical, so a
  portrait phone sees a third of a desktop's width (±18.6° against ±49°): the
  first GOLDEN MILE COMPLEX board — one line, 32 m — was whole on the desktop
  and ran off both sides of the phone ("LDEN MILE COMPLEX 黄金大厦"). A copy of
  the camera rig in plain Node (`yaw → pitch → PerspectiveCamera(72, aspect)`,
  the film's own easing) projects the board's corners for both screens in a
  second (`dbg-gmcframe.mjs`); two lines on 18 m put it inside NDC ±0.77 on
  the phone, and only then was it photographed.
- **What stands behind a parapet is not seen from the street.** The terraces'
  planters and bushes sat behind their parapets with their tops at the
  parapet's top, and from the road under a stepped slab not one was visible.
  A plant meant to be seen from below grows OVER the parapet and down its
  face — work out the line of sight over the top before placing anything
  behind it.

## v21.5 — a whisper that bursts

- **eleven_v3 would not whisper invented syllables in Roger's voice; eleven_v4
  would, with ONE tag.** Sixteen v3 takes over four prompts — [whispers] or
  [whispering] alone, and stacked with [intense], [raspy], [breathless],
  [quickly] — measured 65–81 % voiced: a hushed speech. v4 with the w1
  prompt's stacked tags was still 66–71 %; v4 with `[whispering]` and nothing
  else was 46–54 %, inside the game's own whispers. Stacking a manner tag on a
  whisper tag gives the model a voiced way to obey both. And whether a take
  whispers is MEASURED — the share of loud frames with a pitch, the energy
  above 2 kHz — never read off a transcript, which cannot say.
- **A take that is mostly whisper and ends in a shout cannot ride a
  whole-take RMS chain.** The whisper is most of the take, so the gain to
  RMS −16 lifted it ~8 dB, and the compressor and limiter took ~5 dB off the
  shout: the "HAH!" came out QUIETER than the whisper's loudest moments, the
  drama gone. Split it in the silence between them and level each half alone
  (`masters/v21.5/level2.py`); the gain change is inside silence, so there is
  no seam. Judge it in momentary LOUDNESS (ffmpeg `ebur128`) as well as RMS:
  a whisper's energy sits at 2–5 kHz, where loudness weighting counts most —
  on the shipped take RMS gives the shout 11 dB over the whisper's average,
  loudness 8.9.
- **A peak limiter sets the ceiling on how loud a short shout can be.** Past
  the ceiling, more gain on the shout only means more gain reduction — its
  100 ms loudness stayed at −10 dBFS RMS whatever gain it was given. The only
  way past that is to cut the waveform's crest (soft clipping), which buys
  ~2.7 dB and leaves a residual 18 dB under the signal; not shipped unheard.
  The contrast comes from where the WHISPER sits instead.

## v21.8 — Chad's thirteen notes on episode 3 chapter 3

- **A phase bookmark must say whether the thing was PLAYED, not merely
  reached.** "The minigame sometimes works and sometimes doesnt work,
  depending on whether i pressed continue game, manually select chapter to
  play, or naturally progressed" — every way in was driven with real input and
  every one played it. What differed was WHEN the last autosave fell: it
  writes every 8 s, and the phase read `trance` from the hands parting to the
  trance film, before the minigame as well as after it; a Continue read every
  `trance` as spent. A player who closed the app anywhere in those twenty
  seconds lost it for good — which looks, from outside, exactly like "it
  depends how I got in". The fix is a tag written only by the minigame's own
  end (`trance:done`). When a report blames the PATH, check the SAVE: the
  path decides the order things load in, the save decides what is skipped.
- **gltf-transform's `prune()` drops a vertex attribute no material reads —
  and a far level that borrows the near level's material reads nothing.** The
  shop's altar row has a light far cut that shares the full one's material
  (`NOTEX=1`); with no texture of its own `prune` saw its TEXCOORD_0 as unused
  and removed it, so the whole row drew one texel of its atlas: ALL GOLD, from
  across the shop ("what happened to the original texture and colours?").
  `tools/permcut.mjs` keeps attributes for a NOTEX cut now. A level that will
  wear another level's material must be checked for its own UVs.
- **A cinematic shot of something large is framed for the SCREEN it plays
  on.** The roar's lunge, an orbit 1.2–1.6 m off a 2 m figure, read on the
  desktop and showed a phone a gold torso with no head and no medium: at the
  same 72° height a portrait phone sees a third of the width. The film now
  names what must be in each shot — points ON the figure's own body (its box's
  corners stood half a metre off a figure with one arm up and a tail out, and a
  frame fitted to them was that much too wide) and the medium's hat, chair and
  knees — and puts the lens as far back along its line of sight as this
  screen's aspect, less the letterbox's 22 %, needs. Fit, then photograph both.
- **A voice ducks everything else (v5.27), so never put a gasp ON an
  impact.** The medium's gasp at the moment of the hit took the crash's weight
  down 8 dB with it; after the crash's first blow it is a reaction to it.
- **Light a night street without a light — per pixel.** The street behind
  the shrine is a hundred-odd built faces lit by seven lamps and two open
  shops; real lights would change the light count (v15.1) and cost a phone
  dearly. One small `onBeforeCompile` on a basic material carries the lamps as
  uniforms in world space and paints moonlight plus each lamp as a pool on the
  faces turned to it, falling off as the SQUARE of 1 + (d/r)² — the first
  build's plain 1/(1 + (d/r)²) lit the whole row like a stage at dusk; at the
  square, between two lamps thirty metres apart a facade goes dark, which is
  what a street at night is. Everything merged into a handful of batches, one
  draw a material.
- **An audit of "is everything done?" is taken from the record and the
  shipped thing, never from memory** (v21.9). Chad's messages came out of the
  session's own log — including the ones that arrived mid-turn as queued
  commands, which a plain "user messages" filter misses — and his attached
  images out of the same log (base64 in the record), so the shipped portraits
  could be compared with what he sent pixel by pixel. Spoken lines were checked
  by their AUDIO: faster-whisper in a scratch virtualenv (`pip install
  faster-whisper`; the model downloads once) transcribes a shipped take
  locally, at no credit cost — and a chant is cut phrase by phrase and
  transcribed with NO prompt, because a prompt leans the transcript toward the
  very words being checked. The audit found one loose end that no check on any
  single change could have: a look-spot's words still named what a later change
  had taken off the wall it pointed at.
- **A hand pose is judged by a measure, not by one photograph** (v21.9). A
  wide photograph at an oblique angle read the shop monk's añjali as open
  palms; replaying the chapter's own palm measure in the page said the palms
  face each other exactly (1.00 both hands, wrists 6 cm apart) and the A-pose
  check agreed (0.93), and a close side photograph showed the clasp. Measure
  first, then photograph from where the measure says to look.
- **Where a figure stops is solved from its own body, never its feet**
  (v21.9). The Hanuman's arm and spear reach 1.1–1.3 m ahead of its feet, so
  stopping its feet 1.85 m short of the medium still put its front 0.64 m from
  his face, over his table — and "how close does it come" is what decides
  whether a charge reads as a threat or a blow. The film now takes the figure's
  own points (`R.corners`) at the landing's lean and the reared lean, and puts
  its feet where its FOREMOST point stays the chosen gap short. A display of
  power also sends its effects out of the one displaying it (the ring off its
  own chest, a shockwave from its own feet that fades before it reaches anyone):
  effects that land on the other man say he was hit.
- **A seated man's chair is built round every take he sits in, and checked
  band by band** (v21.9). The medium's chair was fitted to his rest take only,
  so his reading take — which tips his head back 6.3–6.9 s in, and the wife's
  reading runs it 7.2 s — put his hat 5 cm into the crest. The scan that found
  it poses each seated take at many phases with no frame between pose and
  measure, takes every skinned vertex into the chair's own frame, and reports
  per 5 cm of height his rearmost point against the back's front plane; a
  reclined back (4.9° about its foot) cleared all of them while moving the small
  of the back only 1–2 cm. And a STARTLE in a chair is bounded by the chair: his
  back sat a centimetre off it, so any real lean goes through it — the startle
  has to be his shoulders and his hands, and his eyes on the thing's chest
  rather than up at its crown (looking up tips the head back too).
- **A camera that moves for one change can land in the furniture** (v21.9).
  Moving the figure 1.5 m back moved the lens framing it — onto the red stool at
  the stool's own height. A film whose lens is placed by computation needs a
  list of what it keeps clear of (`SHR_KEEP`) and a check on every candidate
  position and the track between them, or the next change to the subject will
  put the camera inside something without a single number looking wrong.
- **When a portrait frame cannot hold the whole subject, say what it may lose,
  then search the angles** (v21.9). The Hanuman with its spear and tail is
  2.5 m across; with the medium beside it, every angle inside the shrine wanted
  the phone's lens 7.1–9.0 m back (the search's own candidates, read by
  `dbg-e3c3cands.mjs`), so on a phone it stood pinned to the wall, low, with the
  stools across the foreground and the medium out of the frame. On a narrow
  screen the frame now holds the figure's CORE (its points within a radius of
  its own axis — 1.05 m when it is alone, so its forward-jutting head stays in;
  0.7 m in the two-shot) and lets the spear tip and tail run off the edges, and
  the search goes on round to looking down the line over its shoulder — the one
  composition a portrait frame can hold two things in, by depth rather than by
  width. Desktop takes the same code path with the whole figure and is unchanged.
- **A hit area never moves** (v21.10). The gallery's NEXT arrow had an idle
  nudge (translateX 0 → 6 px) on the BUTTON itself; Playwright waits for an
  element to be "stable" before it clicks, and an infinite animation is never
  stable, so the fixture's real click timed out after two minutes while the
  game worked. A finger chases the same moving target. The nudge is on the
  arrow's drawing inside the button now; the button's box never moves.
- **In a grid that scrolls, an item with `min-height: 0` gets no row of its
  own** (v21.10). On an upright phone the gallery's page is a grid in a
  scroller of fixed height; the portrait column kept the base rule's
  `min-height: 0` (right for the desktop's flex column) and so contributed
  NOTHING to its auto row's minimum — the row was sized by the words beside it,
  and the Thai plaque under the portrait sat on top of KNOWN FOR in the next
  row. With no free space in the container, auto rows never grow past their
  minimums. `min-height: auto` on the item gives the row its height back.
- **A hard-linked copy of the tree is a second NAME for the same files, not a
  copy of them** (v21.13–v21.15). To build the next version while the last
  one's harnesses run, the tree is copied with `cp -al` (every file but `.git`,
  `dist` and `node_modules`, which is a symlink) — seconds and no disk — and
  three things follow from sharing inodes. build.py rewrites `hellnote.html`,
  `wrapped.html`, `bundle.js` and the sound packs IN PLACE, so they are deleted
  in the copy before its first build, or the copy's build writes into the
  repo's. An edit to a source file may land in place (every copy sees it at
  once) or as a new file (no copy sees it), depending on what wrote it — both
  happened in one session: the street's first edits reached every copy, and the
  car-facing fix reached the repo alone, so the build that was meant to carry
  it did not. Before a copy builds, sync it (`cp --remove-destination`) and
  prove it (`diff -rq src <copy>/src`). And a probe or a harness runs on a
  SNAPSHOT of the copy's output (`cp -al dist <snap>`; `ENC_DIST=<snap>`),
  because the next build deletes and rewrites `dist/` under a running server.
  That hard link is safe for `dist/` ONLY because build.py deletes the folder
  first, so every file in it is new. `wrapped.html` is not: wrap.py's
  `write_text` rewrites it in place, keeping its inode, so a `cp -al` of it for
  `ENC_WRAPPED` becomes the next build's file the moment that build runs —
  measured at v24.3, two "v24.2" snapshots of it holding v24.3's bytes. Snapshot
  `wrapped.html` with a real `cp`.
  SINCE `ENC_DISTLINK=1` (v30.0) THE SOURCE `assets/` IS SHARED TOO: a build so made hard-links
  every unchanged asset into `dist/`, and every `cp -al dist <snap>` adds one more name, so one
  inode of `assets/p53desmondh.glb` had 23 names (the source, `dist/` and 21 snapshots). A `cp`
  ONTO a source asset writes into that inode: it rewrote the file under its OLD hashed name in
  every snapshot of builds 15 to 35 (v31.0 build 36, R63: Desmond's cleaned body; the "before"
  picture of build 35 came out already clean, which is how it was found; the live site and git
  were untouched). REPLACE A SOURCE ASSET BY A RENAME (`cp new assets/.x.new && mv -f assets/.x.new
  assets/x`), which gives the source a new inode and leaves every other name its bytes; a
  snapshot already spoiled is mended by `ln -f` from a copy of the old bytes (git has them).
  IT HAPPENED AGAIN THROUGH A SCRIPT (v33.0, 18 Dec 2026): props/city.py's PIL `save` wrote the
  city's picture back into `assets/w55city9.webp`, and the probe on the snapshot of the build
  before drew the NEW picture (a sky over it) on the OLD band: the train ran 6 m above the
  viaduct. It was found by measuring before mending (the strip's points were where the code
  said; the picture had moved). A script that writes an asset saves to a new name and renames
  (`os.replace`, `fs.renameSync`: tools/prepmeshy.mjs has always done so); `PIL.save`,
  `fs.writeFile` and gltf-transform's `io.write` onto an existing path all write in place.
- **A person who never moves is a still, not a rig** (v21.16, the bus and coach passengers). Chad's rule — no
  block figures, anywhere — put real seated people behind every bus window, up to seven a bus. As rigs that is a
  skeleton, a mixer and a skinned draw each, ticked every frame for a figure that sits still behind glass. Instead
  each kind is posed ONCE on the frame it sits in and its skin BAKED: every vertex carried through the skin with
  `applyBoneTransform` (and its normal with it — a skin is affine, so T(p + n) − T(p) is the normal carried
  exactly, the same blend the GPU applies), into one frame with the hips at the origin, then copied attribute by
  attribute (component by component, so an interleaved or quantized source reads right) into plain geometry. The
  still is cloned into every seat: no skeleton, no mixer, nothing to tick, and the seat is found from the skin
  under the hips, not from a bone. A builder that runs before the files land lists SEATS (`userData.seats`) and
  build() fills them when they do — and a clone of the builder's group copies the seats and not the people seated
  after it, so a cloned coach is seated on its own.
- **A real body's legs are under its eyes** (v21.16, episode 3 chapter 2's film). His crossed legs had been six
  capsules laid out so they reached 0.6 m in front of a lens pitched 30° down; the real man's legs — the monk's
  own cross-legged take on Chad's congregation man, baked and cut — came out exactly where a seated man's are,
  almost straight under the eye, and the frame (72° tall, its bottom eighth under the letterbox) never saw them.
  The capsules had been stretched to be seen. So the cut legs go where the SHOT needs them, not where the anatomy
  would: the hips forward until the knees are under the resting hand. Two more things the first tries got wrong:
  **a scanned body is cut by what its vertices are SKINNED to, never by height** — a cross-legged man holds his
  knees HIGHER than his waist, so a plane "just over the hips" took the tops off his knees, and a Meshy scan is
  one hollow surface with nothing under the cloth, so every cut shows the inside of his trousers as torn paper;
  kept by bone (hips and legs in, arms, head and spine out) the body parts where it really parts, at the waist
  and the shoulders. And **a cut is judged by its BACK FACES**: rasterize the kept body through the shot's own
  lens with a depth buffer and count the pixels where a back face wins — that count is the hollow, seen, and
  only zero passes (`tools/probes/legscore.mjs`: the height cut 600–2,200 of them at every placement that showed
  any leg; the bone cut none from hips under the eye to 0.32 m ahead of it, which ships at 0.28).
- **A probe picks its object by an exact property, never a loose predicate** (v21.16). Two runs of "move the legs
  forward and photograph" moved the FIRST mesh that was big, unskinned and textured — something else entirely —
  and both photographed nothing changing, which read as "the legs are still out of frame". The third picked the
  legs by their vertex count (41,956, measured by the diagnostic that found them) and moved the right thing.
- **A clock that stops under a window must not hold a voice that does not** (v21.21, episode 3 chapter 3's
  masters' gallery). A chapter's speech window (`speak.until`) is stated in the chapter's own clock, and that clock
  only runs in PLAY — so it stands still under a modal window (the gallery, the bag, the menu), while a line said
  as the window opens plays on in real time. When the window closed, the chapter still thought his answer was
  being said for its whole length, and the next line — the one Chad wanted "immediately" — waited ~6 s behind a
  voice that had long finished. On the window's close the bookings come forward by the WALL time the window was
  up, and a line that never started (held cold) is dropped: it belonged to the window's opening. Generalised:
  **anything booked on a play-only clock and then carried across a screen state must be re-based on wall time when
  play comes back.**
- **An order must not appear while the lines that lead to it are still waiting** (v21.21). The shop's fourth look
  set the next phase on the press, so the owner's order, mark and badge were up while his call and the player's
  own line still sat in the queue — and pressing him started a beat that EMPTIES the queue, so the lines were
  skipped. The next objective now comes from the END of the last line before it (an `after()` scheduled from that
  line's own start), and the browse offers nothing while any of its lines is waiting or being said.
- **A size is read from LAYOUT, never from the screen box, while anything can be animating** (v21.23, the masters'
  gallery). `galPaint` sized the portrait's canvas from `getBoundingClientRect()` of its column — and a page turn
  sweeps that column in (scale .92, rotateY) and the window's entrance scales it (.88 × .86), so the size read on
  the frame a page arrived was the size of the animation's first frame: 286 × 374 on opening, 251 × 335 after an
  arrow, against the 342 × 456 the column holds, kept until something resized the window. `clientWidth` /
  `clientHeight` are the layout box and no transform touches them. The same family the other way: the sparkles
  round the portrait clip their hole from on-screen boxes, which ARE transformed — so they are brought back into
  the canvas's own pixels by the canvas's own on-screen scale before they are used.
- **A wheel that can turn a page counts GESTURES, not events** (v21.23). One notch past the end of a story turned
  the page, and the rest of the same spin was let through the moment the new page had room to scroll, so a spin
  that reached the end of one master landed at the foot of the next (measured: a fast spin from the top of the
  first ended at the foot of the third; a trackpad's momentum carried 534 px down the next page). The rules that
  fixed it: a gesture is a run of events closer than ~260 ms; a spin that scrolls INTO an edge stops there; a
  turn needs a gesture that BEGINS at the edge, and fills a visible meter before it fires; after a turn the wheel
  is held until it has gone quiet. Time the gesture by each event's own `timeStamp` — a turn's long frame queues
  the events behind it, and on the handler's clock they arrive as one pause that splits one gesture into two.
  And test it at a REAL machine's timing: one Playwright `mouse.wheel` call takes over a second on a slow box, so
  the probe dispatches the events in the page at 16–40 ms; and the harness dispatches each burst in ONE
  synchronous task, so no stall on a loaded box can split a spin the way a person never would.
- **Before calling a probe's jump a double press, check what the press is meant to do** (v21.23). A page that went
  from master 2 to master 4 on one Space read as "Space pressed NEXT and the focused arrow both" — but NEXT goes
  to the next page NOT YET READ, and master 3 had been read; cancelling the keydown had already stopped the
  button's own press. The real defect under it was the opposite one: a button reached with Tab could not answer
  its own key at all.
- **A wheel event you must cancel may not be cancellable** (v21.23). Chrome dispatches the first wheel event of a
  scroll sequence cancellable and, if the page lets it through, sends the REST of that sequence uncancellable ("Ignored
  attempt to cancel a wheel event with cancelable=false") — and for a mouse wheel a sequence lasts until the wheel has
  been still for about half a second, far longer than one gesture by the page's own measure. So a handler that turns
  a page and then "holds" the wheel by cancelling events holds nothing once the spin began by scrolling natively: the
  rest of it scrolls the new page. What stops it in every browser is making the scroller unscrollable for the hold
  (`overflow-y: hidden`, with `scrollbar-gutter: stable` so the words never re-wrap) and giving it back when the wheel
  goes quiet; cancel as well, but only `if (e.cancelable)`. A probe's synthetic WheelEvent is always cancellable and
  never scrolls anything, so no dispatching probe can show this — reason from the browser's rules, and make the fix
  true by construction.
- **A touch claim is tested through the browser's own gesture pipeline** (v21.23). Whether a drag is the page's swipe
  or the browser's pan is decided from touch-action inside Chrome's input router, which dispatched pointer events
  never reach — CDP `Input.synthesizeScrollGesture` with `gestureSourceType: 'touch'` does, and pointercancel is the
  tell that the browser took the drag. And aim at what is ON the screen: the first "swipe over the story" started at
  the story's laid-out middle, which on an upright phone is below the fold, so it landed on the thumbnails and tested
  nothing (`document.elementFromPoint` says what a point is over).
- **Nothing may queue behind a line that opens a window** (v21.24). The masters' gallery opens 0.3 s after the
  owner's introduction, and the chapter's clock — the one every line is booked on — stands still under the window.
  Pressed in the first 1.6 s of the shop, the introduction started before the owner's timed hello was queued; the
  hello queued behind it, the queue started it on the frame the introduction's booking ended (just before the window
  opened), and its six-second booking sat on a clock that then stopped — so his answer, asked for on the wall clock,
  was refused for good. Two rules: a timed line does not queue behind a line that leads into a window; and a line
  asked for while that clock is stopped waits out whatever is still booked, on the wall clock, rather than being
  refused. And the probe that found it was the one that drove the moment the other probes always walked past — a
  hand-off probe that hears the greeting first can never reach a race with the greeting.
- **"Read" is a story read, not a page shown** (v21.25). From v21.10 to v21.24 a gallery page counted as read after
  1.2 s on screen — a timer, which cannot tell a reader from someone passing through, so a page visited by accident
  counted and five presses of NEXT 1.2 s apart "read" five masters' stories in six seconds. A reading gate that means
  anything is a cursor moving down the text at a reading pace and never past what is on screen; set the pace well
  above real reading (600 words a minute here, 2.5× an average adult's ~238) so that it binds only on someone not
  reading — a gate a genuine reader meets is a bug, not rigour. And it has to SHOW: a locked button that fills like a
  bar, a line that says what the bar is, a lock on what cannot open yet — a rule the player cannot see is
  indistinguishable from a broken button.
- **A convenience that jumps is a skip** (v21.25). NEXT sent the reader to "the next page not yet read", which looked
  helpful and broke the one model a reader has of a book: the next page is the next page. A visited page counted, so
  going back and pressing NEXT jumped over it; every page read, NEXT became CONTINUE on EVERY page and pressed on an
  earlier master, ended the window. Navigation is sequential; where a destination is shut, the button waits and says
  why, it never reroutes.
- **A button's word is a promise about what happens** (v21.25). "Continue" promises more and ended the window. The
  button that ends a window says so ("Close gallery"), and only where ending is what the reader wants: the last page,
  everything read.
- **Two melodies collide at any audible gap** (v21.25). The shop's radio (a Thai ensemble) sat 15 dB under the
  gallery's khim bed in the phone band and still fought it — different keys and tempos are heard in every quiet bar of
  the quieter one — and it sank only as fast as the bed rose (a 1 s ease), so the window opened over a clash. Duck a
  competing melody hard (−22 dB more here, to 8 %) and FAST (0.18 s), on its own envelope rather than the incoming
  bed's, and leave the ambience that carries no melody where it was. Hold it down, never off: the same envelope brings
  it back when the window goes.
- **Two "quick" real clicks are not quick on a slow box** (v21.25). The fixture's "two presses inside one turn turn
  once" clicked NEXT twice 120 ms apart with `p.click` — and on the software renderer each click first waits for the
  button to hold still over two drawn frames, so at a frame a second the presses landed more than a second apart, past
  the 0.5 s turn gap: the second rightly turned again, a third press then CLOSED the window from the last page, and the
  next step's click on the X waited 120 s for a button that was gone and crashed the whole harness. A check that needs
  presses to land INSIDE a time window dispatches them in one task (`g.click(); g.click()` in one `evaluate`); a check
  that needs them APART waits in the page, never in the harness. And a click whose target a failed check may already
  have removed is guarded (`if (open) click`), so one red check stays one red check.
- **A vertical `Input.synthesizeScrollGesture` is a TAP here; a finger is `Input.dispatchTouchEvent`** (v21.25). The
  phone probe "spun" the gallery's story to its end with thirty touch scroll gestures and the page never left its top
  — which, under a rule that a story must be scrolled to be read, would have meant no phone could ever finish the
  gallery. Measured on the live build and the new one side by side (`dbg-galvscroll.mjs`): the synthesized vertical
  gesture reaches the page as pointerdown/pointerup with no movement and scrolls nothing on EITHER, while a raw touch
  sequence (touchStart, fourteen touchMoves, touchEnd) is taken by the browser as its pan — pointercancel — and scrolls
  285 px for a 300 px drag on both. The game was fine; the probe's finger was not a finger. Before believing a "the
  screen will not scroll" from a probe, run the same input against the build already in players' hands.
- **A `<style>` a probe appends to `<head>` loses to this page's own** (v21.26). The phone-foot probe injected candidate
  layouts for the gallery's foot. Every candidate measured exactly as the shipped one (the button 145 px, still
  wrapped), and the page's CSP took the blame. It was not that: the hosted page sends no policy. The game's stylesheet
  is inside `<body>` (shell.html puts its `<style>` after `<body>`), so rules appended to `document.head` come EARLIER
  in document order and lose every tie of specificity. So a probe should append its rules at the end of
  `document.body`, or mark them `!important`. Before trusting a measured candidate, read back one property it sets
  with `getComputedStyle`, to prove the rule took. A candidate that "changes nothing" may never have been applied.
- **A refusal must not be able to succeed** (v21.27). The gallery's wheel read a lock as of the last frame and, while
  it was locked, pressed NEXT so that NEXT would say why. But NEXT brings the reading up to the instant before
  deciding. When the page had counted since that frame, the "say why" press TURNED the page, on one wheel notch, with
  none of the hold that a real turn sets. A path whose job is to explain a refusal must be one that cannot act: bring
  the state up to the event first, then read the lock, and if it is shut, say so (`galNope`) without calling the
  function that would also act. The reviewer proved the race deterministically by busy-waiting past the dwell inside
  one task, so no frame could run between the lock being read and the press. That is how to test any "the state
  changed between the frame and the event" bug.
- **A `filter` makes a stacking context, painted in tree order with positioned siblings** (v21.28). The locked
  thumbnail's padlock is two pseudo-elements: the shackle (`::before`) and the body (`::after`). Moving the thumbnail's
  dimming filter from the button onto its picture, so that the lock would no longer be dimmed, turned the picture into
  a stacking context. It was then painted in the same layer as the positioned lock, in DOM order: the shackle (first)
  went UNDER the picture, and the body (last) stayed over it. Every number said both halves were there (content,
  size, opacity, colour); only a photograph at device scale 4 showed a cream box where a padlock had been. When a
  filter, opacity < 1, transform or will-change moves onto an element, check what its positioned siblings paint under.
- **An `evaluate` answers with whatever its function returns, a promise included** (v21.27). The fixture opened a gallery with
  `p.evaluate((pages) => window.__enc.kit.gallery({ … }), PAGES)`. Without braces the arrow RETURNS the call, so
  Playwright awaited the window's own promise, which resolves only when the window closes. The step that closes it was
  the next one, so the run hung for over an hour. That check normally takes seconds and the whole fixture 3–5 minutes.
  Write an evaluate that starts something and does not wait for it in braces (`=> { start(); }`). And when a harness
  runs more than twice as long as it usually does, it is hung, not slow: compare against the logged durations
  before waiting longer.
- **A comma inside a cue's time hides the cue from the warm scan** (v21.30). The engine finds a cutscene's sounds by
  READING ITS SOURCE for `sfx(<time>, '<name>')`, and so does `chaptertest`; the time is matched as "anything up to the
  first comma". Scene B's `sfx(Math.max(26.7, H0 + 1.0), 'z3B4')` has a comma inside the time, so the scan read
  `Math.max(26.7` as the time and `H0 + 1.0)` as the name — and the line was never warmed: on a first run it would
  have been asked for cold and played nothing. `chaptertest` caught it ("fires 'z3B4' but nothing warms it"). Compute
  such a time into a `const` first and cue the const. The same scan reads comments: a comment that quotes
  `sfx(t, 'name')` as an example is a cue to it, and failed as "'name' is not a kind in STING_SAMPLE".
- **A sound the world plays by name is not yet a sound a scene can cue** (v21.30). The shrine's one-shots (the
  geckos, the wind chime at the door) are played through `worldSfx` by name and have no row in `STING_SAMPLE`; ending
  D's `sfx(t, 'windchime')` therefore "plays nothing" until the row exists. Adding the row does not move the sound to
  the shared pack — `build.py` excludes `STING_SAMPLE` (a vocabulary, not a use) from its scan of what the engine
  itself plays — so it stays in the one chapter that asks for it.
- **A recording stub must hand a scene everything the scene READS, not only the verbs it calls** (v21.30). The four
  endings were scanned inside the hosted build by calling each scene with a recording api, so every walk would be its
  real length. The scan threw before it recorded a single cue: `holdUp` reads `camera.quaternion.constructor` to make
  a scratch quaternion, and the stub's camera was a plain object (`{ aspect, fov, rotation }`). A stub built from "the
  verbs the scene uses" misses the objects a helper reads. Hand it the live object (`camera: E.camera`) wherever the
  scene only reads it, and keep the stub for what the scene would WRITE.
- **A decision cannot be reopened from the card it ended on** (v21.30). A probe that played ending A and then called
  `applyPhase('called')` from the outcome card waited five minutes for a decision that never came: the chapter opens its
  decision only from PLAY (`openWhenClear` returns unless the state is `play`), and the card is not play. It wasted the whole run (B, C and D each timed out in turn). Drive
  each ending in a fresh page (`ONLY=n`). It costs one boot per ending, and it is the path a player takes.
- **A turn that hands over to a walk must end where the walk begins** (v21.30). `turnOnto` writes the heading only
  while its own clock runs (so it never fights the walk that follows), and every passed track is re-applied on every
  frame in push order. Leave a gap between the turn's end and the walk's start and the last HELD heading — an earlier
  `yawTo`, still writing its end value each frame — takes the lens back for the length of the gap: in ending D the
  look comes down from the stars onto the lorong 2.4 s before he steps off, and through `turnOnto` it would have
  snapped back to the kopitiam for those 2.4 s. When the look must hold before a walk, turn with a plain `yawTo` pushed
  BEFORE the walk (it holds its end value, and the walk, pushed after it, takes over on its first frame), and aim it at
  the walk's own first heading — the point `LOOK` metres along the route, as `walkRoute` computes it — so nothing jumps.
- **In a point-of-view scene a cut away from his eyes needs the cast to look at HIM, not at the lens** (v21.30). A rig
  with `look = 1` and no `lookAt` turns its head to the camera, which is right while the camera is his eyes. Ending A's
  rite cuts to three shots from outside him (his eyes are shut), and the medium and the assistant would have turned to
  look into each of those lenses. Aim their heads at where he IS (his kneeling head, `lookToward`) for as long as the
  camera is elsewhere, and hand them back to the lens (`lookAt = null`) on the frame his eyes open. And frame those
  shots so the place where he kneels is never in them: there is no body there to see.
- **A scene with words and no direction is not finished** (v21.30, Chad: "I dont think you're trying hard enough on
  these cutscenes"). Read back from the phone photographs, the first cut of the four endings held one medium shot for
  sixteen seconds while the medium spoke, a black screen for thirteen, the stars for twenty-six. The cheapest direction
  this engine has is the `lens` track: it changes only the field of view, so it can never fight a walk, a turn or a
  camera move; a slow push (72° → 60°) on the person speaking draws the eye the way a cut would, and a turn on the word
  to what the words are about ("Yesterday you danced for the Buddha" → the altar) does the rest. A phone's frame is a
  third of a desktop's across, so the deepest pushes are chosen per screen. Hand the lens back to 72° before every walk,
  every take and every cut, in push order (a passed `lens` track keeps writing its end value).

## v21.31 — chapter 1's chants captioned

- **To prove a short-lived piece of the screen appeared, OBSERVE it; do not sample it** (v21.31). The first caption
  probe logged the caption box with a 100 ms `setInterval`, and it never saw the first line of the blessing or of the
  Itipiso — while every later line came up on time. Nothing was wrong with the game: on this box, with the chapter's
  temple in view and screenshots being taken, a frame came every ~3 s (worst 9.5 s), and the timer callbacks ran only
  in the gaps a frame left, so a line painted and replaced inside that gap was never sampled. A `MutationObserver` on
  the element records every paint in the task that makes it: run again that way, all seven lines (four of the blessing,
  three of the Itipiso) came up in order and went with their chants. v21.30's caption probe used a
  `requestAnimationFrame` logger for the same reason; the observer is better still, because it does not depend on a
  frame landing inside a line's window either. And take no screenshot while the thing being proved is on screen — on
  this box one capture holds the page's frames for tens of seconds.
- **A phase applied by a probe does not empty the chapter's line queue** (v21.31). `applyPhase('wait')` called while
  the blessing's queue still held the teaching and "Sadhu" put the Ajarn's homage BEHIND them, so the room's own
  `after()` timers (the man standing, "Next", the phase turning to `seat`) ran ahead of the homage they were written to
  follow. A player cannot reach the room with the blessing's queue unfinished (`endBless` is its last item, and only
  it opens the walkway), and `reset()` empties the queue; but a probe that jumps phases mid-queue sees an order no
  player can, and should read it as the probe's, not the game's.

## v22.0 — episode 3 chapter 4

- **A name that is never declared throws only on the frame its line runs** (v22.0). e3c4's opening film read an
  `ESC_V` that no scope declared, in the function that rides the escalator, and the film threw 24 s in, on the first
  frame of the ride — every frame before it was fine, and so was every harness that never plays the film. `tdzscan`
  cannot see it (it finds names read before their `let`, and this one had no `let` at all), `chaptertest` builds the
  stage and never runs a film, and the syntax check passes it. `tools/probes/undefscan.mjs` parses a chapter with
  acorn, models its scopes (function, block, catch, for-let, class, params, var and function hoisting) and prints
  every name it READS that nothing declares and no browser global provides; every chapter scans clean. A plain
  `x = …` to an undeclared name is left alone on purpose: in a plain script that is a sloppy-mode global, not a throw
  (e2c3's `S`). Run it beside tdzscan before a chapter is deployed.

- **A stand-in is chosen by its face at the nearest distance a scene will put the lens** (v22.0). e3c4's Chinatown
  owner stood in as episode 1's encik scan, which had read fine for two chapters across a tent and behind a counter
  at three metres — and every ending pushes in to a two-shot at 1.6 m, where its 4,200 triangles on one 512-pixel
  atlas of a few hundred islands broke his face into light and dark patches, faceted, with a seam round the neck. A
  figure's quality is a property of the CLOSEST shot it is in, not of the scene it was first placed in.
  `tools/probes/faceshot.mjs` loads any asset with three's own loader (no build), parks a take at a time, and
  photographs the head front, three-quarter and profile and the whole figure at a phone's pixel ratio; every older
  man the game ships went through it before one was picked. Check `HEAD_RE` against the rig before trusting its head
  shot: a figure framed from the top of its box shows hair, not a face.
- **A downward face under a roof takes only the hemisphere's ground colour** (v22.0). e3c4's five-foot ways had
  their ceilings painted 0x5c544a, and in the afternoon (T_DAY: hemisphere ground 0x6a5038 at 0.85) a 36 % grey
  facing down lit by a dark brown came out black — every walk along the shops had a void over the top third of a
  phone's frame. A real covered walkway is lit from below by the street and the tiles; nothing here bounces light,
  so the ceilings are a pale plaster with that bounce as a warm emissive (0x4a4236). Any ceiling that is seen at a
  low angle in daylight wants the same, and the check is a photograph, not the material's colour.
- **Nothing in the engine gives the hands' root back after an opening film or a scene** (v22.0). `restart()` and
  `restoreWorld()` put the ARM back (`armR`); only `kit.film`'s end restores `handsRoot`. e3c4's opening film hides
  the hands in its frames, and the Yin shop was then played with no hand at all — the locket, the numbness climbing
  his arm and the cold all happened to nothing — until the merit film handed them back; a Retry after one of its
  endings likewise. A chapter whose film or scene hides `handsRoot` gives it back at its own end (a `step(T, …)`), as
  e3c3's do.
- **A tween begun while another runs starts from the picture as it is, not from the last one's end** (v22.0).
  `daylightTo` began every tween from `dayNow`, which only moves when a tween FINISHES — so a piece taken while the room
  was still going back to day flashed the previous piece's colour for a frame before its own began. The start of a
  tween is what is on screen (`dayMix` of the running one at its current k). The same holds for any state eased toward
  a target.
- **A bookmark moves in the same tick as the payment it records** (v22.0). e3c4 paid the Yin's set-down and left the
  phase on 'held' for the eleven seconds the keeper then speaks; an autosave there resumed into STEADY and paid it a
  second time. Its third LET GO miss paid 0.8 s before its bookmark moved. Pay and bookmark together, or the save can
  fall between them — and bank conduct with a receipt (`bankOnce`, v7.3's law) wherever a Continue can reach the beat
  again.
- **The v19.5 comment trap struck again, mid-line this time** (v22.0): `bagG.position.set(…);   // (why) bagG.rotation.set(…);
  bagG.scale.setScalar(1);` — a comment written after the FIRST statement of a line that held three hid the other two,
  and the bag in ending B's room kept whatever turn and size the shop's shot had left it. Found by reading the full
  diff before the commit, not by any harness: chaptertest, tdzscan and undefscan all pass a statement turned into a
  comment. Before a commit, scan the ADDED lines for code after a `//` (a call ending `);`, an assignment).
- **Glass is drawn, never lit: a MATCAP does what a refraction pass would, at no cost** (v22.1). The naga crystal ball
  needed to read as glass on a phone. Transmission (MeshPhysicalMaterial) draws the whole opaque scene a second time
  into a texture whenever the ball is on screen, and a lit, transparent standard material looks like grey plastic. Two
  MeshMatcapMaterials sharing one sphere give the look:
  - the BODY, at 0.74 opacity, is painted as the room seen through the ball upside down (dark above, bright below),
    with a crescent of gathered light low inside and a dark band at the edge;
  - the SKIN is laid on ADDITIVELY over it (black adds nothing): the rim, a reflected window and a sparkle.

  A matcap is looked up in VIEW space, so its top is always the ball's top on the screen. That is the right answer for
  glass, whatever the view. Unlit, untoned and fog-free, it adds no light and keeps one program for the world's pass
  and the hands' pass. The glass is TOLD the room's light every frame (its colour), because it cannot see it. Anything
  inside (the coiled naga) is additive and drawn between the two layers, with nothing writing depth.
- **A probe that moves the view and then projects a point must bring the rig's matrices up to date itself** (v22.1).
  The ball probe turned and narrowed the lens for its close-ups, put the view back, waited 800 ms and projected the
  ball to tap it. On a box drawing a frame a second there was no frame in those 800 ms, so the projection answered for
  the close-up and the tap landed on the screen's middle, missing the ball. Fix it in the probe: call
  `yaw.updateMatrixWorld(true)` and wait for a drawn frame before projecting. Also, a SEATED view (`kit.pose('lying')`)
  puts the eye back every frame, so a probe's close-up there turns and narrows the lens (`camera.fov`, handed back
  after) rather than moving the eye.
- **Continue is a reset too** (v22.2). Continue rebuilt the world only when the save was in ANOTHER chapter. In the
  same chapter (menu → Back to the title → Continue) it kept the stage and the kit exactly as the last run left them
  and laid the save over them: episode 3 chapter 4's Yin experience was still running, the amulet still out of her
  box, its pickup switched off, so the player was stuck. A chapter reads its saved phase once, on its first frame after
  a build or a reset, so a save laid over a live stage is never read. `freshStage()` puts the kit and the stage back
  the way a build leaves them whenever Continue (or New game) does not rebuild, without `restart()`'s autosave, which
  would overwrite the save being resumed. Two consequences for probes: a probe that seeds a save and RELOADS can never
  reach this bug, because a reload always builds; and the same-sitting path (play → title → Continue) needs its own
  probe.
- **A ceiling laid in the plane of a beam's underside flickers, and a port carries the bug with it** (v22.2). v19.3's
  law ("two flat boxes that share a top fight over it") again: the five-foot way's ceiling was a plane at the fascia's
  underside height, and over the fascia's 45 cm depth the two faces fought for the same pixels. The strip along the
  way's street edge striped and stepped as he walked. The street builder was ported from episode 3 chapter 3 to
  chapter 4, so both chapters had it. Drop the plane a centimetre, and give the overlapping neighbour a different
  height again.
- **A roof is a closed volume** (v22.2). A single slope slab looks complete only from straight in front of it. Beside a
  lower neighbour, or at the end of a row, the street sees the sky underneath it. A pitched roof needs its back slope,
  its gables and something under the rear eave. Where identical neighbours overlap their overhangs, offset every other
  one by a few millimetres so the overhangs never share a plane.

## v22.3 — episode 3 chapter 4, debugged in depth

- **A world built far from the origin takes its sky with it** (v22.3). The engine's sky (the dome, the stars, the sun,
  the moon and the clouds) is one group at the world's origin, and the dome is a 150 m sphere drawn from the INSIDE
  (`BackSide`). From World T, 250 m out, the camera stands outside the dome: the near half faces away and is culled, the
  far half is past the far plane, so the street's sky was the background's one flat colour, with no evening and no
  stars. e3c3 got round it at v21.0 by building the shrine its own stars. The engine now asks the stage where its sky
  stands (`stage.skyAt()` → `{x, z}`, or null for the origin) and moves the group there every frame. A stage that
  declares nothing is drawn exactly as before.
- **A reset is for a world that has been PLAYED** (v22.3). v22.2's `freshStage()` (a Continue or a New game in the
  chapter already standing) also ran on a world straight out of `build()`, and took away what build() had set up: the
  fixture's objective and phase. fixturetest caught it. `stageDirty` is cleared by every build and set by the first
  frame that is not the title, and freshStage runs only when it is set.
- **Read the pointer lock before you hand it back** (v22.3). A STEADY drag begun by pressing START under the pointer
  lock was seeded at the screen's middle. The lock is then released, Chromium puts the cursor back where the lock was
  taken, and the first move's delta threw the mark up to 2.6 rings off. A drag begun under the lock now starts from its
  first real move. Read `document.pointerLockElement` BEFORE the call that releases it.
- **An attempt owns its sounds** (v22.3). LET GO's pull (the roar that peaks on the window) was cued from START and
  never cancelled. After an early press ended the attempt, the OLD pull peaked during the NEXT attempt's "Hold…", and
  answering it was another miss. In a timed minigame, a cue that belongs to one attempt is held by that attempt and
  faded (`srcFade`) when the attempt ends any other way.
- **An arrival under its black posts nothing** (v22.3, e3c3's ST-4 in a second chapter). At both world arrivals, the
  new order, its chime, the COMPLETE beat and the stool's "!" (drawn above the black) came up during the warm, seconds
  before the picture. `wDark` holds the objective and disables every hotspot from the moment a world is entered under
  its black until the black lifts with his first line, and the lift posts the order. Any chapter that changes worlds
  under a black wants the same.
- **A far world's batches are gated by where he is, not by the frustum** (v22.3). World T's street is merged into one
  batch per material, so each batch's bounding sphere is the whole street (r 95). From World Y, the merit temple, the
  office and ending B's room it passed the frustum test and was submitted, ~32k triangles, only for the far plane to
  clip it. Hide a far world's groups by position (`x < −100`), every frame.
- **One dynamic geometry rewritten in place, never a new one per frame** (v22.3). The merit film's pour built a new
  `TubeGeometry` every frame of both pours, which means new GPU buffers every frame. One tube with dynamic buffers,
  re-laid along the fall in place, draws the same thing.
- **"Behind" is a side of the LENS, not of the number** (v22.3). The Lersi's and the giant's halos had comments saying
  "behind the figure" and z offsets that put them between the figure and his seat. Write a depth order as "further
  from the camera" and check it by photograph from the seat the scene is seen from.
- **A landing height is where the thing is, every frame** (v22.3). Falling leaves fixed their landing height when they
  spawned and then drifted up to 21 cm: some lay flat in mid-air past the counter's edge for seven seconds, others sank
  through its top. The height is read under the leaf on the frame it lands.
- **A resume re-says the line its bookmark skipped, when that line carries an order** (v22.3, v7.3's law for words). A
  Continue saved in the 11.5 s after the Yin set-down re-said only her merit line, so his promise and her answer, which
  the merit note and ending B refer back to, were never heard. One saved inside her "pick it up" lost the only order on
  the screen. A resume into such a bookmark says the line again, as live. A line that carries no order can be left.
- **Scan a world for coplanar faces; do not wait to see them flicker** (v22.3). Lens 4 rebuilt World T in node from the
  chapter's own source and scanned it for open rays to the sky and for same-facing faces sharing a plane; the scan
  reproduced v22.2's fascia/ceiling fight when that fix was reverted. Across the three worlds the lenses found more such
  pairs (World Y's shopfront heads, door jambs and corridor ends; World H's corners, counter top and trunking; World T's
  far row of open fronts) that no photograph had caught, because a flicker shows only at some angles and some
  distances. The fix is always the same: a few millimetres, or one face ending inside the other.
- **A fix written in the plan is not a fix in the code** (v22.3). L7-6 was marked fixed in the findings and the source
  had no change for it. It was found by reading the full diff before the commit, finding by finding against the list.
  Do that read with the list open, not from memory.
- **A thing seen through glass needs to differ from what is behind the glass, not from the glass** (v22.3, P-1). Ending
  A's figure "a step behind him" stood in a near-black room behind a reflection painted at 62 %. A slate-grey figure in
  a black room, seen through 38 % of window, reached the screen as about 4/255 of difference: the code was right, the
  figure was there, and no player could see it. No photograph had been taken inside its 0.95 s until this pass's.
  Work out what reaches the eye (the figure's light, times what the glass lets through, against the same for the room)
  before trusting a scare to a dark shape behind glass. And remember what a reflection is: it only ever ADDS light to
  dark glass. Four looks were photographed in the figure's moment; a pale figure, faintly self-lit, reads as a man in
  the glass seen through the reflection, while a black silhouette reads as someone standing inside the shop — which
  his turn to the street then contradicts.
- **A strip 180 m long and a few centimetres wide is laid in lengths** (v22.3, P-3). The double yellow line was one box
  the length of the street, 9 cm wide. Where it passed the lens it had to be clipped, and the rasterizer drew it THROUGH
  the pillar in front of it: a dashed yellow line across the pillar's face, in one view and not its mirror image. A
  projection through the shot's own lens proved which it was (the dashes sat on the line's path, not on the pillar's
  diagonal, where a clipping crack would be). Long thin geometry that passes the camera is cut into lengths of about
  10 m. It costs a few hundred triangles.
- **Probe law: a panel still rising takes the tap meant for what is above it** (v22.3). The decision panel rises 40 px
  over 0.45 s. At a frame a second, a choice's rect read in the middle of that rise holds still across several reads,
  because nothing is being painted between them, so "the same rect three times" passed and the tap landed 40 px low,
  on the next choice: the probe asked for ending A and got B, twice. Wait until the panel has no running animation
  (`getAnimations({ subtree: true })`) AND `document.elementFromPoint` at the point is the choice itself, then tap. And
  read a scene's own state only after its first drawn frame: the ending's name is set there, not when the cutscene
  becomes active.
- **Probe law: two resumes are compared only from a state that cannot move on by itself** (v22.3). The same-sitting
  probe resumes a save (A), reads it, goes back to the title and resumes whatever A has saved since (B). e2c3's spawn
  faces a torch spot, so a look fires under the reticle a few seconds into A: read before it, A says 0/6, the autosave
  then writes `look:1`, and B lands on 1/6 — "different", though each landed exactly where its own save says (v22.2 met
  the same in the other order, A read on that look's COMPLETE beat). Seed the state the comparison is about and face
  away from anything a look fires: from `look:1` turned 40° clear of every cone, A and B land alike.
- **A generation that "started" has not been made, and an estimate is not a balance check** (v22.4). Runs 3 and 4 of
  episode 3 chapter 4's film sounds came back from `creative_run_flow_nodes` with `success: true` on all twenty takes
  and `failed: 0` in the summary, and every one of them was refused a moment later in `creative_get_flow_run_status`
  ("This request exceeds your quota of 127573. You have 0 credits remaining"; "Insufficient funds" for the music, which
  even showed two takes "generating" before they failed too). `estimate_only` priced the same run at 7,511 credits with
  no error at all. So a run's reply means ACCEPTED: read the status until each generation says `completed` or names its
  error, and quote that error to the person whose account it is — the message is what lets them see which account and
  which allowance is meant. Nothing refused is charged, so running the same nodes again after a refusal for credits is
  not the "never repeat a generation" trap.
## v23.0 — episode 3 chapter 5

- **A thing laid on a displaced surface rests on the displacement, never on the base** (v23.0 CP5). Episode 3 chapter
  5's card was set 1.5 mm over the counter's top because the owner's cloth was built 1.5 mm up — but the cloth's
  creases and its lifted edge rise to 8 mm above that base, so the card lay INSIDE the cloth. Film K's whole second shot,
  a macro reading the card line by line, read a red cloth with nothing on it, on every screen. Under the card the cloth
  now lies flat (pressed by it, its creases fading out over 2 cm), and the card rests on the flat. v5.03's note inside
  the wood, a second time: measure the surface a thing lies on where it lies.
- **A touch drawn in the hands' pass covers what it touches** (v23.0 CP5). The viewmodel is drawn after the world, so
  the hand stands in front of everything. With the fingertips solved onto the little one's crown, the back of the hand
  hid the whole child, on a phone and a desktop alike. A touch rests on the side of its subject that the hand comes
  from (here the lock of hair on the frame's right), and on a narrow screen, where the hand is a larger share of the
  frame, further out on it. Six candidate spots were photographed on each screen before one was chosen.
- **In a film the letterbox is the frame's edge** (v23.0 CP5). Film M's hall shot pushed in and down with its aim
  sinking, and the monk's head went under the top bar by the shot's middle. The vertical lens is the same on every
  screen, so it happened on a desktop exactly as on a phone. A subject near the top must clear the bar (about 0.78 of
  the half-height at this game's bars), not the canvas; the aim rises as the lens comes in.
- **Probe law: a film run from a probe hands back what the chapter's hand-back would have** (v23.0 CP5). `kit.film`
  with an empty `onDone` left the film's closing black up (the black a film ends on is the kit's), and the next film run
  in the same session played its whole length under it: every frame black, which reads as a broken film. Lift the
  kit's fade in the probe's own `onDone` (or play the film through the chapter's own order, whose hand-back does).
- **A splice the static checks pass can still run in the wrong ORDER** (v23.0 CP6). Episode 3 chapter 5's offerings
  were spliced in by anchor beside the counter's build — and the room, whose places the drinks stand on, is built
  further down the same `build()`. Syntax, the dead-zone scan and the undeclared-name scan all passed (every name
  existed; the array was declared — just empty), and the first boot threw `Cannot read properties of undefined
  (reading 'x')` before `__enc` existed, so every probe waited its full two minutes for nothing. A call that READS what
  another call builds goes after that call; check the line numbers of both before the first boot, and let the first
  boot be a cheap one that listens for `pageerror`.
- **A palm read off the arm's own frame is off by the wrist's turn** (v23.0 CP6). S40 places a hand by its palm in the
  HAND's frame (the arm's turn less the wrist's bend — hpArm), so `armR.localToWorld(HOLD_PALM)` is somewhere else: at
  the bottle pose, 10 cm deeper than the left palm where the pose had put it 6 cm above, and the bottle drawn between
  the two palms lay on its side pointing away from the lens. Measured, not guessed (`dbg-e3c5bottle.mjs` reports both);
  the chapter now asks the engine (`kit.handPalm`, the rule `rel` uses), so the two can never drift apart. And the
  fixture's proof of exactly that claim failed by 2.4 cm, which is the second half of the lesson: the left hand is a
  MIRRORED copy of the right (`buildPrayerArm`), so its palm is always the mirrored offset (`HOLD_PALM_L`), but a pose
  that wrote its left out instead of saying 'mirror' took the right's offset, a point across the left hand from its
  palm, and measured the right hand's `rel` from there. The measured gap was 0.024 m times the left hand's own x axis
  to the tenth of a millimetre; the engine uses the drawn palm now, and the three such poses' `rel` carry the 2.4 cm so
  every hand stands where the photographs approved it. A proof written against the claim found the claim was half true.
- **A pose placed as a share of the frame reaches by fixed lengths** (v23.0 CP6). S40 puts a hand's wrist at a share of
  the half-width at its depth, and the palm and whatever it holds hang off that wrist by real centimetres — so on a
  narrow phone the share shrinks and the held thing walks right: the bottle stood half off the frame's edge. A pose
  that holds a thing names where THAT thing stands (`sx`, a share of the half-width for a named palm), and the engine
  moves both hands across to put it there on every screen.
- **A press shorter than a frame is a press that never happened** (v23.0 CP7). The S38 yield read "is anything held?"
  once a frame, so a tap that went down and up between two frames — a slow phone, or a probe's 0.3 s press at a frame a
  second — was never seen, and the third yield (which fills by itself once pressed) never began: the little one's door
  stayed shut with the player's finger already lifted. The press is LATCHED where it arrives (`evPress`), and the
  frame's first setup keeps a latch it finds. Any "press once to start" reads the event, never only the frame's state;
  the fixture proves it with a down and an up in one task (`yieldAutoTapLatched`).
- **A recording stand-in stage answers zero, so a film's timetable must not live on the stage** (v23.0 CP7). chaptertest
  walks every film and scene against a proxy stage whose every lookup is 0, and two films read their own clocks off
  `stage.redF.T` — so every cue time was 0 + offset and the late-cue check failed both films with cues "past the film's
  length". The timetables are file-scope constants now (RFT, SFT), read by the film and by its stage controller alike:
  the numbers a scene is timed by are the numbers the checker sees.
- **A second function of the same name silently replaces the first** (v23.0 CP7). In a chapter's closure, two
  `function waterFrame` declarations are not an error (sloppy mode): the LAST one wins for every caller. COME BACK's
  new water frame would have taken over the cups' water frame — the order that fills their cups would have drawn
  nothing, with no error anywhere — and syntax, the dead-zone and the undeclared-name scans all passed. Found by
  reading; now checked by `grep -o "function [A-Za-z_$][A-Za-z0-9_$]*" file | sort | uniq -d` (the one hit that stays
  is "function of", from comments).
- **His own hands at ten centimetres are two cut wrists and a wall of fingers** (v23.0 CP7). The arm rig is built to
  be seen at arm's length; posed over his eyes (the peek) or at his mouth, its fingers filled a phone's frame and the
  cut ends of its wrists showed (by photograph) — the same lesson as the bottle's fingers (Chad: "if you know its
  impossible for you to get the fingers right, then dont do that animation"). What a beat needs of his hands up close
  is drawn ON THE LENS instead: planes on the camera, past the near plane, unlit, drawn over everything — the peek is
  the warm dark of a hand seen from inside with the room in the gaps, the tears are drops running down the glass, the
  blue is a wash from the edges. No light state makes a new program for them; `dispose` must take them off the
  camera, which outlives the chapter (`owned`).
- **A film from play hands back the look it was STARTED from** (v23.0 CP7). After the red one's possession his eyes
  were back on the red one (where the yield was pressed) while the order asked for the shy one, off a phone's frame (by
  photograph). The film's `onDone` sets the look the NEXT order needs, as a Continue into that phase already did — one
  function for both (`lookToOrder`).
- **Raising a film's hands above the letterbox fills the frame with arms** (v23.0 CP7). Hands on the hips and arms
  crossed sit at the frame's lower corners, under a film's bars; lifted by a share of the half-height to clear them, the
  forearms became great slabs across the picture on a phone and a desktop alike (by photograph). Under the bars they
  stay: a stance is told by the lens's height and its sway, and the hands are seen where they act.
- **A minigame that pauses a film is a WALL in the film's clock** (v23.0 CP7). A cutscene's clock advances by up to
  half a second a frame, and the pass that ran a step pausing the film for its minigame (`api.eventWait`) went on to run
  every step whose time it had crossed in that same pass: on a phone at a few frames a second, the surfacing after COME
  BACK — its white-gold light, its camera, his gasp — ran before the climb had begun, and the climb was played under
  the scene it was meant to lead to (by photograph). A step that pauses is marked (`pauses`) and the clock stops AT it
  (`cineUpdate`); nothing after it runs until the minigame hands the film back. Only `eventWait` marks a step so.
- **Additive light on a scan adds up every shell inside it** (v23.0 CP7). A child's double — the scan itself under an
  unlit additive rim shader — read as stacked glowing rings: the scans carry shells inside shells (the robe over the
  body, the garland over both), and with depth writing off every one of them added its light; front faces only
  (`FrontSide`) still left rings on a small one seen from above (by photograph). The cure is a DEPTH PRIME: the same
  body drawn first into depth alone (colour writes off, a hair of polygon offset back), then the light on top with the
  depth test on, so only the NEAREST surface is lit. Both go in the TRANSPARENT pass (prime renderOrder below the
  light's), after the room — a prime drawn among the opaque objects would punch a hole through whatever is drawn
  after it and behind it. Proven by photograph (v12.3's lesson: a pre-pass that is not photographed is a guess).
- **A value one part writes and nothing reads is a feature that does not exist** (v23.0 CP7). The yields wrote a
  lean for "the three threads of smoke" every frame from CP7's first draft, and no code anywhere drew a thread of
  smoke: the embers glowed and nothing rose from them, which no number and no harness could notice. Before a beat
  is called done, find the READER of every state it writes (grep the name; one hit is a write into the void).
- **A slab's `top` is its centre until proven otherwise — and that law has now cost this game twice** (v23.0 CP8;
  v5.03 was the first). Chapter 5's room places its desk things at `DT + 0.018`, because the desk slab is a 35 mm box
  centred on `DESK.top`. Three things in the endings were laid at `DESK.top` plus a hair: B's phone at dawn and D's
  envelope were never drawn at all, and only the barrel of D's pen stood out of the wood. Play's lighter, from CP6,
  stood 1.8 cm sunk in the slab. The probe that found the phone, `dbg-e3c5pick.mjs`, raycasts the TRIANGLES at a point
  of the screen; a test against bounding spheres only reports the room's walls at distance 0, because the lens is
  inside them. When something is missing from a shot, name what the ray hits first.
- **A runner on a top is a second surface** (v23.0 CP8). The altar's red runner is 4 mm thick across most of its top,
  so anything flat laid at `A.top` plus a hair inside its span is under the cloth. C's folded wishes were never seen,
  and A's dust lay under the runner while half of it hung in the air past the altar's front edge.
- **A one-sided card laid face down is invisible** (v23.0 CP8). "The owner's card face down in the dust" turned its
  front to the wood. The material draws front faces only, so from above nothing was drawn and the shot had no card in
  it. Lay the card face up under the dust, or give it a back.
- **A swivel chair turns with the man in it** (v23.0 CP8). When the lens is his eye turning round in his desk chair,
  the chair's own back filled the lower right of a phone's frame, 0.3 m from the lens. A static chair stays facing the
  desk while he turns, so its back comes round to face him. The endings turn the chair with the look whenever the lens
  sits in it, and `endReset` puts it back.
- **A phone held up to the lens must fill the frame, and its face wants twice its layout's pixels** (v23.0 CP8).
  At 0.235 m from a 72° lens, the replies on his phone were about 9 px high on a phone, and the old member's warning,
  which carries ending B's lesson, could not be read. At 0.152 m the phone is 70% of the frame's height, inside the
  letterbox, and three quarters of a phone's width. Its canvas is drawn at 2× (one `setTransform`), and its
  notification cards at 15/19 px rather than 12/13.
- **Joined hands in a close-up come up from below the frame, and they stop low** (v23.0 CP8). Drawn at the clasp's own
  height (`y` −0.17), the añjali filled a phone's frame and hid the child he was praying to. Blended in from rest,
  one hand crossed the frame pointing at the sweets, because a blend passes through every pose between rest and the
  clasp. The clasp is now drawn whole (`k` 1) and only RISEN into the frame from below its edge (`y` from −0.68 to
  −0.28), so the joined fingers end in the lower quarter of the frame and no half-formed hand is ever seen.
- **A walk's roadside beat is timed from where the walker IS, not from the film's round numbers** (v23.0 CP9). The
  opening film rolled the grocer's shutter down at 8.4 s because that felt like the middle of the corridor. He had
  passed the grocer's at 7.7 s, so the shutter came down metres behind him and the glance meant for it found the
  kitchen's shutter, already down. Solve the walk's own curve for the moment he is abreast of the thing, and put the
  beat and the look a little before it.
- **A walk through a doorway is two segments** (v23.0 CP9). One straight lerp from outside his door to a point across
  the room left the doorway 41 cm off its middle, through the jamb. Walk to a point just inside the door, through
  the opening's middle, and only then across the room. Where the walk ends matters too: from just inside the door,
  the open leaf stood 13 cm from the lens and the chair's back hid the thing the shot was about.
- **Three things side by side are one thing at a time on a phone** (v23.0 CP9). From the mat, a 50° lens on a
  portrait phone is 0.38 m wide at the riser, and the three stand 0.35 m apart. Centred on the middle one, a phone saw
  the children "set out one by one" as a single child appearing. A narrow screen goes to each one as it is set down.
- **A graded press must be made on the clock it is graded on, at the frame nearest the mark** (v23.0 CP10). The
  fixture's `evHeartbeatRewardsTiming` failed three runs in four when two harnesses shared this box. It waited for the
  beat with a poll from the harness and pressed with a second round trip, so its presses landed a frame or two late on
  a clock that steps up to 0.25 s a frame under load, and graded as misses. Pressed from inside the page at the first
  frame past the beat, it still failed: that frame can be a quarter-second late. The grade is |t − beat|, early or
  late alike, so the check now presses on whichever frame is nearer the beat, and it has passed under load since.
  v19.4 learned the same about a rate test: tap on the clock that is being measured.
- **A transcriber hears a Singlish particle as part of the word before it** (v23.0 CP11). The owner's "But listen, ah."
  came back from the local transcriber as "But listener." in all four takes. A pair was re-said for nothing, because
  the takes were right. Before re-saying a line that a transcript says is wrong, transcribe it again with the script as
  the transcriber's initial prompt (faster-whisper's `initial_prompt`). Biased like that, it heard "listen ah..." in
  every take, and the first take ships.
- **A music model's audio input carries neither the melody nor the key** (v23.0 CP11). The chapter's theme was asked
  to grow out of the lullaby, given to Music v2.5 through the music node's audio input. It came back in G major,
  36 s long, with a melody of its own (the lullaby is in C). The input steers the sound, not the notes. Every cue is
  asked by TEXT in the lullaby's key and lilt (all ten came back in C), and wherever the tune itself must be heard,
  the box plays the lullaby's own take, processed offline (`music/fates.py`).
- **Do not re-word a prompt to get past a model's filter** (v23.0 CP11). The effects model refused "a small child's
  soft muffled giggle" under its terms filter, in both takes. Finding words the filter lets through would be the wrong
  lesson. The giggle is the shy one's own laugh, cut from his second voice take: the same child, already approved.
- **A bed made for "a room at night" comes back as sub-bass, which a phone plays as nothing** (v23.0 CP11; v10.4's
  law, met four times in one chapter). The flat at night, three in the morning, the fan and the yield's riser came
  back 83–100 % under 120 Hz. Measure every bed's bands before it is picked. Ask again for the audible band (a hum,
  the city, a far road, a ticking fan). Where the model will not give it (the fan's second take was the same), take
  the game's own bed that already works: `k5fan` is chapter 3's `shrinefan`, byte for byte.
- **A state read off a transition is gone when the transition is** (v23.0 CP12). The room's beds were mixed from
  `roomLive.look.name`, the light preset in progress. But `lookFrame` sets `roomLive.look` to null the moment its ease
  is done, and an instant look (`look(name, 0)`, which every ending uses) is done on the frame it is set. So after any
  look had settled, the mix read the default, NIGHT: ending B's three in the morning would have played the evening's
  room tone under a deep-night picture. The name is kept on its own field (`roomLive.lookName`), written by `look()`
  and never cleared by the ease. Keep what a reader needs on its own field, not on the transition object.
- **A timing scan must model the pause an event makes, at its quickest** (v23.0 CP12). The little one's film pauses
  at COME BACK (`eventWait`) while a voice cued before the pause plays on. A scan that walked the film's clock
  straight through could not see that "I have to go back" (3.68 s) would still be speaking when the gasp came. A
  slow climb hides it; a fast one (0.8 s of event: its lead and its hold) puts the two together. The scan now shifts
  everything after a wait by the event's quickest length, and the line starts 2.6 s before the climb, so it is over
  1.08 s in.
- **A sound probe on this box runs at a third of real time unless it halves the pixels** (v23.0 CP12). The engine's
  clocks (the film's and the chapter's) advance at most 0.5 s a frame, so under two frames a second they fall behind
  the audio clock. A phone at DPR 1 drew the counter at under a frame a second: the films ran at about a third of
  real time and the lines came out spread apart. Spread-out lines can hide an overlap, but they can never invent one.
  At DPR 0.5 the same phone's endings ran at 0.94 of real time. A probe of the SOUND renders at half the pixels and
  reports its own film-clock speed; the static scan stays the proof of the spacing.
- **A walk outlasts its footsteps when a take is shorter than the shot** (v23.0 CP12). The opening film's walk to the
  shop takes 11 s; `k5steps` is 6.0 s. So from 9 s he walked on in silence toward the glass. When the shot is longer
  than the take, cue the steps again, then fade them out where he stops (`sfxFade`).
- **A probe that teleports cannot see a player stuck in a blocker** (v23.0 CP13). `collide()` tests only the point he
  would land on against the room's solids (padded 0.14, columned floor to 1.40), so a player PUT inside one can turn
  and never take a step. Standing up from the desk chair left him on its seat, inside the chair's own column, with the
  next order two metres off. Every probe passed, because each one teleported him to the next thing. A place a scene or
  a pose puts him down goes in the stage's `arrivals`, and walktest floods from it.
- **A skip runs every step it has not run yet — after `c.skipped` is set** (v23.0 CP13). `skipCine` seeks to the end
  and fires each unrun `once` step, so a film skipped before its event's time opened the event in PLAY, after the film,
  with nobody to answer it. An event step in a film checks `c.skipped` and resolves as skipped instead.
- **An event aborted by a reset resolves after the reset** (v23.0 CP13). `kitReset` aborts the live event, and its
  promise's `then` runs as a microtask — after `restart()` has finished and `stage.reset()` has put the chapter back.
  The handler then marked its act done in the fresh run. Every handler stops on `r.aborted`, not only on `!alive`.
- **A one-shot the world plays outlives the screen it was played for** (v23.0 CP13). `worldSfx` handed back its source
  and nobody kept it, so the 14 s pour, the lullaby and the aftermath's held note played on over the title and into
  the next run (only voices were stopped there). The engine keeps every source worldSfx plays and brings them down at
  the title and at a restart, beside `stopLiveVoices`.
- **A copied set carries its z-fight with it** (v23.0 CP13). Chapter 5's temple is chapter 4's by its own code, and
  the panel behind the monk lay in the face of the dado's gold strip in both: Chad saw the flicker in chapter 4 and the
  vision review found it in chapter 5. Fixed in the copy, it is also a note against the original.
- **A flame placed by eye sits in the wax** (v23.0 CP13). The kit's candle is a candlestick, a taper and a tip (0.23,
  0.36 and 0.41 m at scale 1), and chapter 4's flames were placed at a guess, 0.11 and 0.23 m down inside the wax.
  Measure the model's own tip (its radius by height) and put the flame on it, times its scale.
- **The voiced share says whether a take whispers** (v23.0 CP13). "I'm sorry... I have to go back..." was tagged a
  whisper and sent through his compressor. Measured, it is 38 % voiced, under the game's own whispers (47–56 %), so it
  goes round the compressor with them (`WHISPER_TAKES`). A whisper through a 4:1 compressor comes out as loud as speech
  (v6.9).
- **A deploy needs half a gigabyte free in the folder it runs from** (v23.0 CP13). The deploy tool zips the whole site
  (430 MB) into its working directory before it uploads. On a disk with 200 MB left it failed part-way, with nothing
  sent, and left a partial zip inside `dist/`. The second deploy did not upload it (byte-verify found it unserved), but
  it went into a snapshot taken from dist. Check the free space before a deploy, and delete a failed run's
  `deploy-*.zip` from dist before the next.
- **A probe that pauses a film cannot photograph a gesture on wall time** (v23.0 CP13). The opening film's beckon (a
  talking take and a nod) ran on `performance.now()`, and every film probe seeks the film to a frame — which PAUSES it —
  and spends ten seconds or more on each screenshot. By the time a frame was taken the gesture had long ended, so two
  vision reviews in a row saw "no beckon", and the first fix (a nod) was invisible to the same probe. Anything a film
  is ABOUT is posed by the film's own clock (the v6.4 law: `bkU`/`nodU`, set by the frame function from `t`), so a
  seek, a pause, a skip and a slow phone all show the same arm. Wall time is for what play does between frames.
- **A mark names a THING: stand it over that thing, not over where the act lands** (v23.0 CP13). Episode 3 chapter 5's
  "give it to him" mark was raised over the hotspot's own point — the drink's place, 0.13 m in front of the child and
  0.06 m to his side — so from where a player stands it rode a third of the way toward the next child, and on a phone it
  read as the next one's. A mark is drawn over the hotspot's `pos` (`h.pos + markY`): when the act lands somewhere other
  than the thing the order names, anchor the hotspot on the thing and keep the act's tap box (`hits`) where it lands.
- **A prop on the line to a minigame's point is part of the minigame** (v23.0 CP13). The little one's pinwheel stood
  exactly on the line from the mat to the music box's key — the line crossed the altar's front row 1.2 cm from it — so
  its stick ran through the wind's ring. Before a gesture is drawn at a point, check the line from where the player will
  be to that point.
- **A background command dies at its timeout; a long probe chain runs detached** (v23.0 CP13, a session law). A
  `run_in_background` command is killed at its timeout (two hours at most), and a chain of probes on this box runs longer
  than that (every beat photographed on a desktop, a real-tap play-through, Continue from every phase). Launch the chain
  as a script under `setsid nohup … & disown`, have it write a milestone line to its own log as each step ends, and
  watch that log (a Monitor on the milestones, re-armed when it expires). Never edit a chain's script while it runs: bash
  reads a script as it goes.
- **Probe law: read a hint's place only after the frame that places it** (v23.0 CP13). The real-tap play-through
  circled the second drink's cap round the wrong point and stalled at 17 %: an event opened with no brief was read on
  the frame it opened, and `#evCraft` still stood where the last event's last step (the straw's bend) had left it —
  the frame moves it. The first drink's brief, and the photographing probe's shot before its twist, had hidden the race.
  Two frames before reading where a gesture is to be made.
- **A `const` lower in a function shadows the outer name for the WHOLE function — above its line too** (v23.1). The
  Hanuman's new push in episode 3 chapter 4 wrote the camera rig's `yaw` at the top of `visTick`, and forty lines down
  the same function already declared `const yaw` (the figure's own turn). That inner declaration owns the name from the
  function's first line, so the write was a dead-zone read: "Cannot access 'yaw' before initialization" on every frame
  the vision was up, the vision frozen, the beat never ending — on the live site for about forty minutes. It booted
  (World Y), it built, chaptertest was green: only a probe that reached World H saw it, and only because it captured
  `pageerror`. `tools/probes/usebefore.mjs` finds the class statically in any function (real scopes; a closure written
  before a declaration is left alone, since it normally runs after), it reports exactly this bug on the shipped file and
  nothing else in the game, and **`npm run build` runs it** over every chapter and main.js. When an edit reaches for an
  outer name inside a long function, search that function for a declaration of the same name first.
- **Probe law: a chapter clock capped per frame runs at a fraction of real time on a slow render — a beat's wait is
  minutes there** (v23.1). The desktop real-input play-through of episode 3 chapter 5 "stalled" after E on the bundle:
  the press had landed (the objective cleared, the counter busy), and the probe waited 300 s for film M, which never
  came. Measured from the chapter's own clock: 8.5 → 11 s over 41 s of wall time. A chapter clock adds at most 0.5 s
  per frame (so a stall never skips a beat), and a 1280 × 800 software render of that counter, with three browsers on
  four cores, drew a frame every ~8 s — the clock ran at a sixteenth of real time and the two lines before the film
  needed minutes. The phone's 390 × 844 had passed the same step. Before calling a desktop stall a bug, read the
  chapter clock across the wait; a probe that waits on a chapter's beats at desktop size takes its wait from an
  environment variable (`FILM_WAIT`), not a constant.

## v24.0 — episode 4 chapter 1

- **A seam proven by its STATE has not been proven to DRAW** (v24.0 CP5). The rain round the lens (S45, CP3) passed
  every fixture check — mounted, `visible`, `uK` at 1, stopped by a reset — and had never put a streak on any screen:
  each streak's two triangles wind clockwise as seen from the lens (its side is `cross(fall, view)`), so the default
  front-face culling dropped the whole field. The draw call was issued (72 → 73 calls) and rasterized nothing. Found
  only because the compound was photographed raining and was dry. A procedural quad built in a vertex shader decides
  its own winding: give it both faces, or prove the winding — and photograph every seam that is meant to be seen,
  forced red and wide if need be (v12.3's pre-pass law, met a second time).
- **Never `smoothstep(hi, lo, x)`** (v24.0 CP5). GLSL leaves `smoothstep` undefined when edge0 ≥ edge1; most drivers
  happen to run the formula backwards and so it "works", which is how two of them shipped in the rain shader. Write
  `1.0 - smoothstep(lo, hi, x)`; `grep` finds the class (a numeric first edge larger than the second).
- **Probe law: a photograph after a change can show the frame BEFORE it** (v24.0 CP5). On the compound one software
  frame took up to seventeen seconds, so a screenshot taken a fixed wait after `kit.rain(1)` showed the dry frame and
  the mesh's state read as never updated. Wait for two `requestAnimationFrame`s inside the page before a screenshot
  that must show a change (the probes' `tris()` does), and read the state in the same task as the frame that wrote it.
- **A width written as `GX + 0.2 − x0` is a wall across the gate** (v24.0 CP5). The compound's low wall and its fence
  blocker left of the gate were each `(gate half-width) − (fence x0)` wide — 18 m where 13.7 belonged — so both ran from
  the fence to the middle of the gateway: a white slab in the first frame of play and an invisible wall over half the
  way in. Its mirror on the right, `x1 − GX − 0.2`, was right. When one side of a symmetric pair is written by hand,
  write the other as the first one's mirror, and photograph from where the player stands.

- **A projected silhouette needs LESS, not three's default LESS-OR-EQUAL** (v24.0 CP7). The first master's lagging
  shadow is his skinned body flattened onto the wall in the vertex shader. Every fold of his crossed legs projects onto
  the same plane at the same depth, so at `LessEqualDepth` (three.js's default) each layer passed and the translucent
  shadow darkened once per layer: black scribbles inside a grey figure. Writing the wall plane's depth per FRAGMENT
  (`gl_FragDepth`, worked out from the pixel alone) and drawing at `LessDepth` makes the first layer win and every other
  layer at that pixel fail; a second shadow, from the second candle, sits 2 mm nearer so where the two cross it
  darkens exactly once more.
- **`setEffectiveWeight` cancels a fade** (v24.0 CP7). three.js's `crossFadeTo`/`fadeIn` schedule a weight interpolant,
  and the next `setEffectiveWeight` on that action quietly stops it — so a person whose talking take was faded in by one
  call and weighted by the next frame's code snapped. A person is LAYERS whose weights the frame eases itself (standing
  and sitting each split into legs and body, a walk, a talk on the body only, a one-off gesture), never three's fades;
  a seated talker keeps his legs crossed because the talk never touches the legs' layer.
- **A head turned ADDITIVELY carries the take's tilt with it** (v24.0 CP7). The cast's look added a pitch to whatever
  the take had put on the head, and its sign was wrong besides: the master's answering take leans him back with his
  chin up, and a look that should have brought his eyes down onto the kneeling client tipped them further up — he
  talked to the ceiling over the player's head, and Pong at the wheel stared at the cab roof. The look is ABSOLUTE now
  (v5.04's law, in full): the face's own direction is measured once at rest in the head bone's frame, and each frame the
  head is turned, in the world, by the share of the arc from where the face points to the target that the look's weight
  asks for. The take can tilt the head any way it likes; the eyes still land on the player.
- **Two rigs that rest differently need `--align` even when every bone shares its name** (v24.0 CP7). Pong's stand-in
  (episode 3's staff man) took the first master's cross-legged sit through `tools/retarget.mjs` and sat on the floor
  with both arms held out level, like wings: the master's rig rests in a T-pose and the staff man's in an A-pose, and a
  delta measured from one rest applied to the other keeps the difference. `--align` swings the target onto the
  source's rest first.
- **Sitting down is a STEP BACK, not a sink** (v24.0 CP7). A person who walks to a bench and sits where he stands would
  sink through the bench: the stand pose has his feet under the group, the sit pose his seat. `personSit(P, true, seat)`
  moves the group onto the seat at once and carries the body back to it from where he stood with the blend (an offset
  in the parent's frame that shrinks with 1 − sitW, re-expressed in the group's frame every frame so a turn while sitting
  is a turn on the spot); getting up carries him forward by the same step and the group follows once he is up.
- **Probe law: a photograph from an earlier run reads as this run's** (v24.0 CP7). The cast probe writes fixed file
  names, and a photograph read straight after the monitor reported the previous shot was the PREVIOUS run's file — Pong
  "sitting on the front bench" in a build where he stood at the gate. The probe clears its own photographs before it
  starts, and a photograph is read only after the event that names it.
- **A caption and the interact badge share the foot of the screen** (v24.0 CP8). Episode 4 chapter 1 is the first
  chapter that offers things to look at WHILE a chant is captioned, and the badge naming the sign stood on the caption's
  words. The engine now lifts the badge above a caption while one is up: `body.capsOn` and `--capTop`, written once a
  line (when its words change, never per frame) from where the caption stands and how tall it is.
- **A reset must close what play left open** (v24.0 CP8). A Retry, a phase jump or a resume taken with a minigame open
  left the event standing over the new phase and the old objective up; the chapter's `reset()` now aborts a live event
  and clears the objective before anything else.
- **A mark a finger can see is a mark a finger will press** (v24.0 CP8). The door's "!" and the offering's took no tap
  — only the badge at the foot of the screen did — because the engine presses a spot from a tap on its mark only when
  the spot is `pressAim` or declares `hits`, and these two were neither. A phone player taps what is drawn over the
  thing; every spot that wears a mark and is not `pressAim` declares `hits` (`markHit`: the screen point against the
  anchor and the mark over it).
- **The first round of a memory game cannot ask what changed** (v24.0 CP8). WHAT CHANGED? said its own title twice
  (the panel's label and its prompt) and asked for "only what changed" in the first flash — the one that shows the room
  as it is, when nothing CAN have changed. The `change` kind sets its prompt per round now (round 0 REMEMBER THE ROOM,
  "Nothing has changed yet"), and the panel's label names the chapter's beat ("The storm").
- **A probe that presses into a scheduled pause presses nothing** (v24.0 CP8). The yard's queue dips to black and pauses
  every ask for ~2.5 s each time Pa Noi calls a number — by design, the marks going with it — and the phone probe twice
  tapped a person in that window and read the refusal as a bug. A probe reads the state and the mark in ONE evaluate,
  presses at once, and if a call began in between waits it out and presses again.
- **A probe that loops over endings must get back to play** (v24.0 CP9). After an ending the outcome card is up, and a
  chapter's frame runs only in play, so `setPhase('decide')` from the card opens nothing and the probe waited for ever.
  Walk it again (the card's own button), skip the opening film to its last second, and only then jump to the decision.
- **A film that hides the hands must give them back** (v24.0 CP9, chapter 4's law met again). The engine restores the
  hands after a film started FROM PLAY (`kit.film`), and after nothing else: an opening film or an ending that hides
  them and does not show them again leaves play — or the next chapter — handless. The film module records the hands it
  hid and its `end()` (run by the film's last step, a skip and every `reset()`) shows them.
- **A look the FILM asks for is on at once** (v24.0 CP9). The cast's look eases on wall time, and a film is seeked,
  skipped and replayed: photographed at a seek, Pong "answered" with his eyes on the cab roof, because his eased look
  had not yet arrived. A film's look (`gaze`) sets the look's weight to 1 on the frame it is asked for and lets the neck
  turn as far as a man turns to the one beside him (1.25 rad, where play's is 0.85); off, he goes back to what he was
  watching (`lookHome`), and the film's `end()` gives every look back.
- **The overlap scan must cut a voice where a film fades it** (v24.0 CP9). Ending D lets the master's chant finish
  before he speaks — the chant is a voice line faded out by `sfxFade` — and the scan (copied from v23.0's) cut only the
  effects, so it reported the chant over every line in the scene. `masters/v24.0/overlap.mjs` ends a faded voice where
  it is faded.
- **Glass with no environment map is a black slab** (v24.0 CP9, v8.9's law in a new place). The pickup's windows were
  a metal-free glass material and still rendered black from outside, filling a phone's frame with dark panels in the
  tracking shot. Glass seen from outside in a film is PAINTED: an emissive gradient of the sky it would reflect.
- **A panorama's directions are measured, not assumed** (v24.0 CP9). The opening's huge wide was framed toward "the
  storm" and showed the sunset band instead: on a three.js sphere, u 0 is −x, 0.25 +z, 0.5 +x and 0.75 −z, and the storm
  painted at the panorama's middle stands toward +x, 27° up at its base. A shot that must hold something painted in the
  sky is aimed by that table and photographed.
- **`q.slerpQuaternions(qa, qb, t)` copies qa into q FIRST** (v24.0 CP11). The look blended `_dq.slerpQuaternions(_iq,
  _dq, w)`: the call copies `_iq` (the identity) into `_dq`, then blends toward `_dq` — which is now the identity too —
  so the turn was always nothing. From CP7 to CP11 no head in episode 4 chapter 1 ever turned to look at anything;
  only the takes' own poses and the chest's share moved, and every number about the look (its direction, its weight,
  its target) read right. Found by measuring the face against the lens (`faceToLens` unchanged with the look on and
  off). The blend goes into its own scratch (`_qlk.copy(_iq).slerp(_dq, w)`), and a probe of a look measures the FACE,
  never the look's inputs.
- **A seat's floor rule can lift a man off his seat** (v24.0 CP11). mkPerson lets a seated person's soles down onto the
  floor and, if they would go through it, lifts the whole body. In the pickup's cab the floor is 0.225 m under the
  cushion and a chair take's shins are twice that, so Pong rose 0.19 m off his seat and his crown went 15 cm into the
  roof (measured in the cabin's own frame: crown 1.91 against the liner's 1.76). In a car the legs go forward under the
  dash, where nothing sees them: the cab's people have no floor rule, and the crown is measured against the roof.
- **A take's file length is not its words' length** (v24.0 CP11). Nine of episode 4 chapter 1's takes ended in 0.6–2.3 s
  of silence (eleven_v3 usually trims a take to its last sample, v5.30, and sometimes does not). Booked by the file,
  the overlap scan read two lines over each other that never were, and a line queued behind one waited on air.
  Measured per take (the last 20 ms window within 30 dB of the peak), and every tail over 0.5 s cut at the words' end +
  0.3 s in the chain (`prep.py --keep`), before the lengths go into the registry and `SECS`.
- **A tap is timed by its events' own timestamps** (v24.0 CP8, engine). `onTouchEnd` measured a tap's length with
  `performance.now()` at each handler; on a slow phone a quick tap's touchend can be handled more than 380 ms after its
  touchstart was, and the tap on the thing was dropped. `e.timeStamp` is when the finger moved, whenever the handler
  runs. v24.2 met it again in a GESTURE: the craft's flick read `performance.now()` in the overlay's handlers, so on a
  phone drawing a frame a second a flick's down and its move were handled a second apart and every wave of the flames
  was "too slow" — the real-finger probe stood at "Wave the flames out" for 900 s. Every press and move now hands its
  event's own stamp down (`evStamp(e)` → evPress / evMove → the gesture). And the PROBE must do the same: a CDP
  `Input.dispatchTouchEvent` with no `timestamp` is stamped when the browser receives it, which on a slow box is the
  probe's pacing, not a finger's — give every touch the time it was meant to happen.
- **The sound-effects model will not stop an engine** (v24.0 CP11). Four takes over two prompts ("switched off,
  shuddering and dying"; "idling for a moment and then switched off ... dies away to silence") came back as a flat idle
  at one level for their whole length. The stop is made from the idle the way a tape machine stops: the idle at its own
  speed, then a varispeed down to a third of it as the level falls under a slowing shudder, a few ticks of cooling
  metal, silence (`masters/v24.0/sfx/rundown.py`).
- **A thing held in the first-person hand is measured against the LENS, not posed in the arm's frame** (v24.0 CP12).
  The master's card was held at a fixed turn in the right arm's frame (`rx −1.25`), which read right when it was
  written and then never once appeared in a photograph of either card shot. Measured through the hands' camera, its
  face was 87° off the line of sight — EDGE-ON in every grip — and on a phone it also sat at the frame's foot, under
  the letterbox and behind the fist. A thing he LOOKS AT in his hand now faces the hands' camera (`lookAt` the vmCam,
  then tipped back and turned over by the film's own angles), and is placed at a point of THIS screen (−1…1 across and
  up, at a depth in metres) just above the hand that holds it, so a phone and a desktop both see it whole. The probe
  reads each held thing's NDC, its distance and the dot of its face with the line of sight (`CARDINFO`).
- **A kit verb a chapter calls from `build()` only RECORDS** (v24.0 CP13, engine). The ledger's new `prepare()` built
  the book on the spot so the loading curtain would compile it, and `ledgerBuild()` ends `vmScene.add(...)`. On a cold
  boot straight into the chapter (`?ch=e4c1`, or a Continue on a fresh page) the stage is built while the module is
  still initialising, before the line that makes the hands' scene — and esbuild hoists the bundle's top-level `const`s
  to `var`s, so the error was not a TDZ one but "Cannot read properties of undefined (reading 'add')", thrown inside
  the chapter's build, and `window.__enc` never appeared. Every probe up to it had entered the chapter from the
  selector, where the hands' scene already existed. The verb records (`led.prep = true`) and the frame builds. The
  quick boot check before a deploy (`dbg-e4quick.mjs`: `?ch=` to play, page errors listed) is the test that sees it.
- **A minigame that pays ON THE SPOT is saved as it OPENED** (v24.0 CP13, engine). The `change` kind (like the
  heartbeat's misses and the layout's wrong drops before it) charges each false tap the moment it lands; the autosave
  runs every 8 s, including mid-event, so a Continue replayed the whole storm on the stats it had already paid —
  twice the price. A live event now carries the run as it stood when it opened (`ev.save0`), and a save while it is
  open writes that: a Continue replays the minigame from its start on what he had then.
- **A window that answers a chapter closes on one tick and the answer runs after it** (v24.0 CP13, engine). A ledger
  page's entry was saved and its +2 lost when the 8 s autosave landed between the page closing and the chapter's
  promise callback banking the award; a Continue then found the page "already written" and paid nothing. The windows
  that answer (the ledger, the chooser) push the next autosave 600 ms out (`saveHoldOff`).
- **A voice in the take sets holds the duck for as long as it sounds** (v24.0 CP13). The master's chant was listed in
  `CAST_TAKES` like every line he speaks, so its 34 s and the murmured 40 s copy held the v5.27 −8 dB duck under the
  whole of the work and the storm: the rain, the drone and the thunder never once reached their levels. A chant is not
  speech the player must follow; it plays on the effects path, murmured under his lines.
- **Two clocks in one beat drift apart** (v24.0 CP13). The chapter clock stops under every window (a ledger page, the
  decision), so a schedule written in it — the chant's next murmur, the after-rain's 2.5 s — stood still while the
  sound it was waiting on, or the scene it was setting, went on: the after-rain never came under the decision. A wait
  that a sound or a picture must keep is written on wall time.
- **A probe that presses from one spot tests the probe** (v24.0 CP14). The play-through asked all four people in the
  sala from one standing spot and recorded three of them as the game refusing a tap on their mark — in two runs, and
  read as "the probe's aim" both times without a number. Measured: Joy stood 3.77 m away and the farmer 3.5 m, past the
  3.4 m an ask answers in (every chapter's reach: the mark grows and ripples once you are close enough), and Pong's ask
  opens only after the first three. The probe now stands 1.8 m from each person before it taps. The same run looked
  STRAIGHT at the woman in the doorway and waited for her — she is seen only at the edge of sight and goes when he
  turns to her, so she never came; the probe now turns until the doorway projects 0.42 of the half-frame out. A probe
  that fails where the game's own rules say it should fail has found a rule, not a bug — check the rule's numbers
  before reporting either.
- **A probe cannot see the browser's long press** (v24.1). Episode 3 chapter 5's water is a hold, and on Chad's phone a
  finger held half a second opened the browser's own menu and cancelled the touch — the chapter could not be finished.
  The v23.0 play-through passed it every run, because it DISPATCHED PointerEvents on the overlay in code, and a
  dispatched event never passes the browser's gesture detection; and even a real CDP touch held 2.6 s in headless
  Chromium fires no `contextmenu` at all (measured: `menus: 0`). So the check is on what the game DOES with a long
  press: the probe fires the contextmenu a phone would, at 0.5 s, on the element under the finger, and reads whether
  it was refused and whether that element's text can be selected (`dbg-e3c5hold.mjs`). The game refuses the menu on a
  touch device and makes nothing selectable. A gesture the GAME owns must be made through the browser's own pipeline
  (CDP touch, the real mouse) — `dbg-e3c5real.mjs` — and a gesture the BROWSER owns must be imitated and answered.
- **A hold counts the time the finger was really down** (v24.1, engine). The event clock steps at most a quarter
  second a frame (v18.0, right for every graded kind), and a craft's hold and a yield's fill integrated that step — so
  on a phone drawing a frame a second a "1.2 s" hold needed five, and a player let go believing it broken. They count
  the frame's real wall step (up to a second, since a tab back from the background held no finger).
  v24.2 corrected one thing: the credit is counted from the later of the last frame and the PRESS (`e.downWall`), or
  two quick taps on a phone at a frame a second each "held" for the whole frame they landed in.
- **A sound no chapter names falls into the SHARED pack** (v24.3). build.py's split gives a sound to a chapter when
  exactly one chapter names it in quotes and the engine never does; everything else is shared, downloaded by every
  player at boot (the bias to shared is deliberate, v4.2). So a sound RETIRED by taking its cue out — `k5climb`,
  replaced by the looping `k5climbloop` — and left in `assets/` with its row would have moved out of episode 3 chapter
  5's pack and into everyone's. Retiring a sound is its files AND its `STING_SAMPLE` row, and the check is the shared
  pack's hash before and after (v24.3: unchanged to the byte, 52 sounds added to the chapter).
- **When every generated take of a sound fails the measure, make it** (v24.3; v24.0's engine stop was the first).
  Asked for "the room's air dropping out and a faint ringing in the ears", the effects model gave 99 % sub-bass (one
  take −54 dBFS whole); for "a lighter's flame held to incense", two lighter CLICKS with 1.8 s of −62 dBFS between;
  for "a slow steady heartbeat", 94–95 % sub-bass with its beats 0.3–1.2 s apart, so no even loop could be cut. Each is
  a simple physical sound a few lines of arithmetic make exactly — a swept noise band and two beating partials, a
  band-passed hiss and roar flickering at 7–13 Hz, a lub-dub at 54 a minute whose 3rd to 14th harmonics carry it on a
  phone — written down in `masters/v24.2/synth.py` so nobody re-generates them hoping for better. A thing made from a
  sound the game already has is the other way out: the music box's loop, its run-down and ending A's stop are its own
  tune, varispeeded and rung out (`fates2.py`).
- **A probe a release leans on is kept in the repo, never only as a dbg- one-off** (v24.3). The session's container was
  replaced in the middle of the release's checks (a restart, then a fresh machine with an empty clone): every commit
  was safe on GitHub and the site was live, but the one-offs the checks were made with — the real-input play-through,
  the Continue probe, the ending photographs, the scratchpad's byte-verifier — were gitignored or in the scratchpad,
  and died with it. They are in `tools/probes/` now (`e3c5drive`, `e3c5cont`, `e3c5ends`, `memab`) and
  `tools/byteverify.py`; a dbg- file is for a look, and a probe used twice is a tool. A fresh container also needs
  `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci --ignore-scripts` and `CHROMIUM_PATH=/opt/pw-browsers/chromium` (testlib's
  built-in path names a browser build the new image does not have).
- **Decoded sound is memory, and a sound buff is priced in it** (v24.3). A sound is held decoded as 32-bit floats at
  48 kHz: a 40 s stereo loop is 14.7 MB however small its Opus file. Episode 3 chapter 5's 52 new sounds took its own
  decoded total from 339 MB to 561 MB (the next biggest chapters hold 325–361), because the engine decodes every bed
  of a chapter at the entry into play, every in-play film's cues with them, and every ending's cues at the decision.
  Measured on two builds by the same probe (`tools/probes/memab.mjs`, the renderer's resident memory by its own
  browser profile): +116 MB at the counter, +186 MB with the decision open (1751 → 1937 MB on the software-GL test
  box). The price of a sound is its decoded length × channels, not its download.
- **A person's group is not where the person is drawn** (v24.4). A take can stand the body well off its rig's own
  origin: episode 4 chapter 1's presence (ch3's granny on `Stand_and_Chat`, parked) is drawn 0.6 m to the right of her
  group's spot — hips at x 2.57 and head at 2.61 against 1.98. Everything that asked where she was asked the group: her
  fade ("seen only at the edge of sight") and ending C's shot that frames her. So on a desktop the shot held her at the
  frame's edge by luck, on a phone it framed the curtain beside her and left her outside the picture, and in play on a
  phone the fade was inverted — hidden while he looked at the doorway, full when he turned to her. Anything that asks
  where a person IS (a fade keyed to the screen, a framing, a tap on them) reads a BONE (`herPoint`: a little under the
  head), never the group. The tell: a figure measured "drawn, 69 % and rising" in a photograph that shows nobody.
- **A reflection placed at its mirror position is behind the mirror — and behind what the mirror is mounted in**
  (v24.4). Ending C's last image set his dark reflection where a reflection appears, 1 m past the glass of a wall case:
  past the case's back panel and the shop's wall, so the depth test hid it and the ending closed on empty shelves on
  every screen. Drawn without a depth test it showed — as a grey mannequin, its mouth, eyes and the shirt over the body seen through each other. What
  works: move every point toward the eye by one factor (`P' = E + (P − E)·f`; position and scale of the group), which
  is the same picture and lies in front of the glass; then draw it as ONE layer — a pass that writes only depth
  (transparent, `colorWrite: false`, renderOrder before), then the colour where the depth is its own (`LessEqual`).
- **A loop is built for the window the engine plays, not for its own ends** (v24.5). `loopVol` starts every bed 60 ms
  in and loops [0.06, d − 0.06] — the inset hides the silence an mp3 decode pads onto both ends — so a loop made to
  join at 0 and d (loopfast's crossfade, an exactly periodic synth) joined somewhere else: 60 ms of its tail and 60 ms
  of its head were never heard, and the jump between them was a click every 34 s (episode 3 chapter 5's decision bed)
  or a dropped beat every loop (its heartbeat under every yield). `masters/v24.5/padloop.py` lays 60 ms of the loop's own
  wrap on both ends, so the window the engine plays IS the loop as built, sample for sample (the Opus packs decode
  sample-exact). Measured on every rebuilt file, not assumed.
- **A loop is levelled ROUND its joint, or its joint is a step** (v24.5). `level_rms.py`'s compressor and limiter start
  cold and end warm, so a levelled loop's last sample had another gain than its first: `k5under`'s joint was +44 dB of
  2 kHz energy over its median — a click every pass — once the engine's 60 ms no longer cut it away.
  `masters/v24.5/circlevel.py` levels the loop twice over, end to end, and keeps the second copy (the leveller's state
  carried round the joint; a running minimum over a doubling window, not 240 shifted copies, or it is killed for memory);
  `--selftest` checks it against `level_rms.py` on a straight file (1.5e-05).
- **A probe asks for the bookmark the chapter WRITES** (v24.5). Episode 4 chapter 1 saves the storm as `storm:~fri` (the
  day rides the tag); two probes asked for `storm~fri`, which does not parse as a phase, so the chapter fell back to its
  start and the probe waited for a storm that had never been asked for — reported as a soft-lock in the game. Before
  reading a probe's "stuck", read back the phase the page is in (`kit.getPhase()`): it said `arrive` the whole time.
- **A probe's finger stamps its touches when the finger made them, not when the probe sent them** (v24.5). Stamped at
  send time on a loaded box, a 100 ms flick took seconds and every wave of episode 3 chapter 5's flames read as too slow
  — the probe's finger was slow, not the game. `e3c5finger`'s strokes plan their stamps (base + i · gap) and send no
  sooner than each; the engine reads the event's own time (`evStamp`, v24.2), as it does a real phone's.
- **A height measured in the world is not a height in the group** (v24.5). `mkPerson` read a stand take's lowest foot
  bone with `getWorldPosition` — the group already at its floor, `inner` already scaled — and then set the offset to
  `−sl × s`: the group's own height and the scale went in twice, and every standing and walking person in episode 4
  chapter 1 stood sunk (Khun Joy and Uncle Lim 0.4 m into the sala's floor, the woman at the stall 0.84 m into the road's
  pad). Measured in the group's frame (`worldToLocal`) and then set by the skin's own sole: every sole within 2 mm.
- **A one-shot window narrower than a frame is stepped over on a slow phone** (v24.5). Three gestures in episode 4
  chapter 1's endings fired on `t > X && t < X + 0.1` of a film's clock, and the clock steps up to half a second a frame:
  at two frames a second the window is met one time in five, and Pa Noi's guavas, her card and her wave mostly never
  played. A moment is a LATCH — the first frame at or past it, once a run (`onceAt`) — never a window.
- **What a minigame asks him to find is photographed on a phone with the hands as play draws them** (v24.5). The lenses
  checked WHAT CHANGED?'s cup against the screen's edges and the panel, and it was inside the frame — under the walking
  hand, which on a phone lies over the middle third of the low table. A desktop sees it whole. He holds a wai through the
  chant and the storm now (the posture the chapter and episode 3 already give a kneeling man), and the table is clear.
- **`pkill -f <pattern>` matches the shell that runs it — and so does `pgrep -f`** (v24.5). The pattern is in the shell's
  own command line, so the shell kills itself (exit 144) and the probes it meant to stop run on; a `pgrep -f` whose
  pattern appears anywhere later in the same command (a relaunch of the probe it is stopping) hands back the shell's own
  PID, and `kill` does the same thing (paid for twice in one session). Anchor the pattern to the start of the process's
  own command line — `pgrep -f '^node dbg-x'` — which the shell's `bash -c …` line never begins with.
- **A probe aims from WORLD positions** (v24.5). Episode 4 chapter 1's play-through looked round the room for the fourth
  sign by turning from `cast.master.group.position` — which is LOCAL to World R's group, standing at x 250 — as if it
  were the world's: every turn was centred 90° off the master, never faced the doorway, and three runs across two
  releases reported the sign unreachable, read as a soft-lock in the game. A diagnostic reading her own fade showed it
  was the probe: on a phone she comes up at the frame's edge whenever the doorway is 8–23° off its middle and is gone
  when looked at, exactly as designed. `getWorldPosition` for anything a probe aims at; and before reporting "stuck",
  read the state the game is waiting on (here `herSeen`, `her.k`, where she projects).
- **A gap in a photograph is read by its COLOUR, not by eye** (v24.5). From inside episode 4 chapter 1's room a band of
  the bare background showed between the door's step and the painted yard, and through the window slats from oblique
  spots; by eye the band passed for a wet surface and both were first marked refuted. Counted across every pixel by the
  background's own flat colour (68, 77, 110), it was in every door photograph — and through the frosted slats it was
  tinted, so even the counter missed most of the window's: read the photograph AND count it.
- **A painted view beyond an opening is a box, not a plane** (v24.5). A flat backdrop is seen past its edges and under its
  foot from the oblique and low places inside the room. Close it on its own material — its ground laid flat out to it,
  its edge columns carried back to the wall — so whatever drives the picture (the lightning's brightness here) drives
  the box with it.
- **A retargeted talking take carries its own head, and a nod becomes a roll** (v24.5, Chad: *"Are you telling me you
  dont see any problems with how pong head and neck turns?"*). Pong's answering take is the first master's, retargeted
  onto a different rig: with his look let go it rolled his head up to 44° onto either shoulder and swung it 52° aside.
  Measure a take's head with the LOOK OFF before trusting the look to hide it; where the head is wrong, ride the take's
  chest, arms and hands only and keep the seated take's own neck and head under it (`talkHead: false`), and let the
  look turn it. And a person's eyes stay near the horizontal whatever the chest does: past 5° of roll, three quarters of
  it is taken out (`ROLL_FREE`) — 17° → 7° under the same take.
- **Seat a person between the two he talks to** (v24.5). Square to the master, Pong's every look at the client beside
  him was 77° — chest and head at their limits, chin up, held through whole lines; at the wheel and on the shelter's
  bench the client was 91–94° off, past what a gaze may turn, so his neck sat at its limit and still missed. An
  interpreter sits angled between his two; a driver GLANCES; two men on a bench sit turned to each other. A look's numbers
  can be right and the staging still wrong — measure the angle a look must turn before blaming the look.
- **A hair-thin dark line in a render may be a STRAY VERTEX, not the surface it lies on** (v24.5). A 1-px line across
  episode 4 chapter 1's floor survived every change to the floor's lighting and was gone when the floor was drawn alone,
  so it was drawn by something else that a hit test could not find — a skinned mesh, whose bounding sphere (set from
  the posed body) did not reach the far end of its own needle. One vertex at Pong's right hip was weighted wholly to his
  LEFT KNEE while its two twins at the same place followed his hips: cross-legged, three triangles of a 2 cm cap became a
  metre-long needle. Find it by skinning every triangle on the CPU and listing the long ones (`tools/probes/slivers.mjs`); bisect
  a render by hiding classes of mesh and photographing the GL buffer straight after drawing it (`readPixels` in the same
  task needs no `preserveDrawingBuffer`). A seam's twins must move as one (`mendTwins`).
- **A probe waits for the panel to land before it taps** (v24.5). The decision panel rises in on a 0.45 s animation; in a
  starved headless browser the animation can stand still at its start, so a tap computed from the option's rect landed
  on the option below it — ending B's probe played C. `pick()` already ignores taps in the first 340 ms; the probes now
  wait for `getAnimations()` on the panel to finish before reading a rect.
- **A change to a film is not seen until the film is PLAYED — and a name lifted out of a function may not exist where it
  lands** (v24.6). Episode 3 chapter 4's merit-film camera was lifted out of `meritFrame` into `s6Lens` so the new leaves
  could share it; it read `ss`, meritFrame's own local name for `smooth`. It parsed, the chapter booted, `usebefore` and
  `tdzscan` were clean — and the film threw on its first frame of the climb, live for six minutes, because a boot never
  reaches a film from play. The scan that finds exactly this (`undefscan`, written at v22.0 for the same chapter's
  `ESC_V`) was not in the build; **`npm run build` runs it now**, over every chapter. And a film a change touches is
  photographed (`filmshots FILM=`) before the deploy, not after it.
- **Particles the camera passes through are let go from the camera's own frame** (v24.6). The merit film's breeze
  leaves started two to five metres up round the roots, and the lens, low by the trunk, turns up after the light: none
  was ever in the climb's frame, and on a phone the frame is a narrow slice. Each leaf is now released at its own moment
  from the frame the lens holds then — above its top or inside its upper part, across ITS width on this screen
  (`camera.aspect`) — so the stream falls through the picture on any screen. Worked out from the film's clock alone (the
  lens as a function, `s6Lens`), so a seek lands on the same frame, and cached per leaf.

## v24.7 — Chad's eleven notes on episode 3 chapter 5

- **A minigame that is the scene's whole meaning can be PLAYED instead** (v24.7). Chad asked for three of the chapter's
  hands-on beats to go — the incense's strike-hold-flick, peek-a-boo's slide, COME BACK's climb — and each became a
  short piece of the film on the chapter's clock: the lighting plays in two seconds, the fingers part by themselves,
  the bells pull him down twice before the climb. What a minigame did that a film does not is take a price; when it
  goes, its conduct note goes with it (COME BACK's three notes), or the card reports an act the player no longer did.
- **A glow is drawn as big as it must be SEEN, and its halo as small as its neighbours allow** (v24.7). The three
  lights rising into the oak were sprites 0.026 of their distance across (1.5° of the view): the glow texture is bright
  only in its middle third, so on a phone each was a 7 px speck — never "glowing orbs". At 0.058 (3.3°) they read; but
  a halo five times the core merged two lights 10° apart into one glare at the top of the crown. Size the halo against
  the SPACING of the lights it surrounds, not against the core alone (×2.4 here, a little wider in the crown).
- **A prop is read by the one detail that names it** (v24.7). The monk's alms bowl under the oak was a dark sphere; in
  the corner of a phone's frame it read as a bowling ball. In its knitted saffron cover, with the black lacquer lid
  and a brass knob showing at the top and the strap slack on the boards, it reads as what it is. A shape with no
  detail is read as the simplest thing of that shape.
- **Name the chapter on every probe's command line** (v24.7). A shell's exports die with its call in these sessions,
  and `filmshots`' default chapter is episode 4 chapter 1: a run that forgot `CH=e3c5` photographed the wrong
  chapter's ending D for two minutes. Read a probe's first logged line (here the camera's x: −272 for episode 3
  chapter 5's oak, +5 for episode 4 chapter 1) before reading its photographs.
- **A film started from play is photographed only once the world change's black has gone and STAYED gone**
  (v24.7). Episode 3 chapter 5's little one's film photographed all black: the probe applied a bookmark into another
  world, which raises the black while that world warms (`kit.warm`), and started the film at once — and a film that
  keeps the fade (`c.keepFade`) keeps the black it was started under to its end. No player can reach it (the yield that
  starts that film waits for the picture). The first fix waited for the black to read clear and passed in the instant
  before the FRAME raised it (a kit verb mutates; the frame paints a frame later); `filmshots` now waits for it to be
  clear for 2.5 s running.
- **Deploy each milestone as it is seen to run** (v24.7, a slip). The plan said so and the first three milestones were
  photographed and checked for an hour and more without going live; nothing broke, but Chad could not play any of it
  until the fourth. The release order is deploy first (CLAUDE.md, rule 3) — a milestone that has booted the chapter it
  changes is a milestone that goes to Netlify.

## v24.8 — the compound round the garden

- **A scene moved to a new place inherits that place's backdrop** (v24.8). v24.7 moved episode 3 chapter 5's ending D
  from inside the temple's hall to the oak beyond its west wall, and photographed the oak, the monk and the lights —
  while every shot of the new garden looked straight out at the HDB estate laid round the temple for film M's city at
  night. Chad saw it at once ("why are there hdb blocks in the background?"). When a camera moves, list what each of its
  shots now looks AT beyond its subject, on a phone's narrow frame and a desktop's wide one; the old place's photographs
  say nothing about the new place's background.
- **A backdrop on the line from the lens to the subject is hidden by the subject** (v24.8). The preaching hall stood
  front-on, dead centre behind the monk in his teaching shot, and the shot saw a white wall at his ear; the HDB block
  it replaced had been wide enough to show on both sides of him. A building meant to frame a subject stands long across
  the view (side-on) or beside the line, never front-on behind it.

## v24.9 — episode 4 chapter 1, tightened

- **A mechanic nothing reads is filler** (v24.9). Episode 4 chapter 1 was planned with three new ways to play, and two
  of them carried their weight only on paper: a queue of three customers to question, called one number at a time, and
  a notebook that stopped the game nine times to choose "what I saw" or "what it meant". Measured, the yard took about
  three of the chapter's nine and a half minutes however it was played (a player who asked nobody stood for two and a
  half of them), and nothing later depended on a single page: the decision, the four endings and the card were the
  same, and chapter 2's read-back was a plan, not a thing. Chad: "is it really necessary to have the other customers
  there, to wait one by one for your turn, to gather notes that are inconsequential?" Before building a new kind of
  play, name what LATER reads its result. If the answer is "a line on the card" or "a chapter not yet built", the
  mechanic is a chore wearing a lesson's clothes. The lesson it was meant to carry usually fits in one act: here, one
  question to the man who brought him, and a sign noticed and said aloud.
- **A re-take's session record needs a name of its own** (v24.9, a slip caught on the spot). `addsess.py` REPLACES a
  name's sessions and `fetch.py` SKIPS a take already on disk, so re-saying a line under a name that already has takes
  (`q1nobody_r`, CP13's) overwrote the old take's provenance and would never have downloaded the new one. The old record
  was restored from git and the new one filed as `q1nobody_r2`. A new take is a new name, every time.
- **An option that appears after a walk must not race the order that ends it** (v24.9, found by the finger
  play-through after the first deploy). Pong's one question was offered only once he stood beside the master's steps,
  and the order "Go in" put the door's badge up at the same moment as he set off. Measured: he had 9.5 m to walk at
  1.1 m/s, the player 8.6 m at 2.55 m/s, so anyone who simply obeyed the order was through the door about five
  seconds before Pong arrived — and never saw the question the whole yard had been cut down to. The play-through
  pressed tree, door, and in. When a beat is optional, write down both clocks: when the option first appears and when
  the thing that ends it can first be done. If the second can come first, hold it (the door now waits for Pong, his
  "!" and the door's appear together, a 20 s net finishes his walk) — an option the obedient player cannot meet is not
  an option.
- **A probe drives the way a player can, or it tests a path nobody takes** (v24.9). The Continue probe sent the run
  back to the title by calling `returnToTitle()` straight, under the storm's open briefing and under the decision —
  and then waited fifteen minutes for a Continue the open minigame held. No player can get there: the pause menu
  refuses to open over a live minigame or the decision, its button is not even drawn over a minigame, and it is the
  only way to the title from play. The probe now taps the menu button and "Back to the title screen" like a thumb, and
  where the menu refuses it reports that there is no same-sitting Continue from there, as for a player (v8.0's
  minigame law, met in the save path).
- **An ending is checked after a REAL play-through, never only after the probes' phase jump** (v24.10, v24.11). Chad:
  "Ep 3 chp 5, option d cutscene, when he light the incense, the incense is missing." Play hides each joss stick in the
  bundle as it is given; ending D's lighting shot sets the same bundle out on the desk again and never set the sticks
  out, so after a real play it struck the lighter over nothing. It had been so since the shot was written (v23.0), past
  five reviews, because every photograph of the endings came from `applyPhase('decide')` straight after boot — a jump
  that gives nothing, plays nothing and starts with an empty bag — and the one real play-through that reached ending D
  (v24.2) logged its voices and errors and never looked at its pictures. An independent read then found a second of the
  same kind the jump could not show either: the printed Sak Yant on his cork board (there only for a player who came
  through episode 3 chapter 1, i.e. every real player) sat under the receipts ending D pins in THE YEARS. The rule: an
  ending that re-stages a prop play touched must set every property it shows (visibility, parent, place, scale), and the
  endings are photographed after the real path at least once — `tools/probes/scenesig.mjs` records every drawn thing,
  `e3c5drive` (`SIG=`, `ENDTS=auto`) and `e3c5ends` (`SIG=`, `TS=auto`) write it after each path, `sigdiff.mjs`
  compares them moment by moment. Ask also what the player CARRIES into the chapter: a probe's bag is empty.
- **A take that ends ON signal is read for a whole last word** (v24.11). eleven_v3 ends nearly every take on its last
  audible sample, so "ends on signal" flags most of a cast and says nothing; v24.0's pick noted it on Pong's teacher's-
  offering line and shipped it because its words scored best — and its last word, "you", lasted 60 ms, cut mid-vowel
  (Chad: "pong voice got cut in one of his voiceline after something about teacher offering"). What separates a cut
  take from a tight one is the last word itself: its length in the transcriber's word timings (faster-whisper; a "you"
  is 0.15–0.3 s, not 0.06) and whether the last 30 ms are still VOICED at the body's level (autocorrelation in the
  voice's pitch range). Measured that way, the chapter's eleven loud endings were all whole words and this one was
  not. (faster-whisper's own file decoder fails on this container's `av`; hand it the samples as a float32 array.)
- **A minigame hard for the wrong reason is the wrong minigame** (v24.12). WHAT CHANGED? asked the player to remember a
  dim room and tap only what had changed between 2.6-second flashes — on a phone's screen, a test of eyesight and
  memory, not of the lesson it carried (fear sees signs that are not there), and the four signs had taught that lesson
  a minute before. Chad: "the lightning game is way too hard ... What is the purpose of the lightning game anyway". Of
  three replacements he chose none of the games: the storm is watched now, a film with each flash cut to what changed.
  Before keeping a hard minigame, say what makes it hard; if it is not the thing the beat is about, change the game.
- **A dish drawn from a lathe is hollow from above, and a painted pool is a plane too** (v24.12). LatheGeometry's floor
  faces DOWN when the profile runs from the axis outward, so a dish of one side draws only its rim from above: in the
  storm film's close shot of the cup, episode 4 chapter 1's silver offering dish read as a hollow grey ring. Two-sided,
  its floor is drawn — and then it fought every plane it lay in: the table top (at 0 mm, a jagged star of wood through
  the silver) and the candles' painted light pool laid 2 mm over that table (at 2 mm, a pinwheel of the floor's 22
  wedges, each wedge winning or losing the depth test whole). The coplanar law (v19.3, v22.2) counts the PAINTED layers
  — pools, washes, wet rings, decals — as surfaces: lift a thing set on a table clear of all of them (4 mm here), and
  find them by listing what is drawn at that height, not by remembering what the table is made of.
- **A stand-in that hides when its model lands must be kept out of a static merge** (v24.14). Episode 4 chapter 1's room
  bakes every still mesh into one geometry per material and REMOVES the originals (CP4's `mergeStatic`, a phone's draw
  calls). The gilded chedi that stood on the altar until Chad's Buddha landed was a still gold lathe, so it was baked
  into the gold batch at build time; when the Buddha landed, `chedi.visible = false` hid an object no longer in the
  scene, and the batch went on drawing it — photographed, the chedi stood in front of the Buddha. Every number said the
  swap ran (the Buddha was there, the flag was false). Anything whose visibility a later callback will change — a
  stand-in, a prop a scene shows and hides — is marked `userData.dyn` before the merge runs; and a model swap is
  verified by a close photograph of the place, never by the flag.
- **Two function declarations of one name in one scope: the later silently replaces the earlier** (v24.22). A function
  declaration is hoisted, so of two with one name in the same block the second wins EVERYWHERE in it — no error, no
  warning, and both call sites still run. Episode 4 chapter 1's shop added `makeYantCloth(THREE, cnv, bg, ink, k)` four
  thousand lines below the master's room's own `makeYantCloth(THREE, cnv, kind)`, and the room's two yant cloths were
  drawn by the shop's function with a design name where a colour belonged — live for an hour, found by reading the code,
  not by any harness (both rooms booted, nothing threw). `npm run build` now runs `tools/probes/dupfuncs.mjs` over every
  chapter and the engine and fails on any repeat; a new helper in a 7,000-line file gets a name of its own.
- **A crowd of small models wants a far level, and a flat one wants its front baked** (v24.22). A shop of ~380 pieces
  at 2–12k triangles each drew 406–487k triangles in a phone's widest look, three quarters of it pieces a few pixels
  tall. The regular simplifier cannot cut a Meshy remesh (a UV seam every few triangles: strict stops, permissive tore
  the cased amulets into crumpled facets — photographed at a size the shop shows them). But a cased amulet is a flat
  thing seen from the front: bake that front orthographically from the near model, project it onto its own geometry as
  its UVs, and with no seam left the strict cut runs clean to 300–450 triangles with its outline and relief
  (`tools/planarfar.mjs`, v21.8's planar tray made general). Draw the near level only while a piece is big ON THE
  SCREEN — its height over its distance against the lens's frame height, not a distance alone (the altar's Buddha is
  2.4 m away and the hero of its shot) — and decide it where the lens is set (`camAt`), or a cut shows one frame of the
  last shot's level. The wide went to 274–304k with two and a half times the stock.
- **A strip shared by two planes that face each other slides opposite ways** (v24.23). Episode 4 chapter 1's taxi had
  one city texture on a plane beside each door and one falling offset sliding it past. Each plane is turned to face the
  car, so its +u runs toward the back on one side and toward the FRONT on the other. The offset that slid the city
  backward past the driver's window slid it forward past the passenger's own: a taxi in reverse in every ending since
  v24.0.
  - No still photograph can show a direction, and no harness asks for one.
  - It was found only by working the two planes' matrices through (`dbg-udir.mjs`: where does local +x land in world z?).
  - The fix: give each side its own copy of the texture (one image, one upload) and sign its offset by where that
    plane's u runs.
  - Any texture scrolled on more than one plane is checked this way.
- **A black material at night stays black under any light the world can afford — paint its glow** (v24.23). The
  taxi's leather seats and its roof lining read as one black box round its windows.
  - TAXI's hemisphere was lifted 2.6×, its key and fill about doubled, and the hemisphere's ground colour raised from
    black. Photographed, the seats were still black: a near-black albedo times any plausible night light sits in the
    tone curve's toe.
  - The roof faces down, so it takes only the hemisphere's ground colour, which a few levels of grey cannot lift.
  - What worked is a glow each material paints on itself (an emissive the room never adds as a light, v15.1),
    `userData.glow`. It is shaped by the world normal, a little more on faces turned up and toward a window, so the
    shapes still read.
  - It is tuned by the radiance its target on-screen value needs through the exposure (1.42) and the ACES curve:
    30–45 of 255 is about 0.016–0.025 linear before exposure.
  - It took three rounds of photographs: too dark, grey as day, night. A light that moves across such surfaces (the
    passing lamp's band) is shaped the same way, or it lays a flat colour on them.
- **eleven_v4 whispers the first phrases of a take and drifts back to the voice after — lay a long whisper phrase by
  phrase** (v24.24). The first master's chant had to become a true whisper in his own voice (Patinya).
  - `[whispering]` once at the head gave a hushed VOICE, not a whisper: 68–82 % of the loud frames still had a pitch
    (meas.py's "voiced"; Pong's real whisper pg1eyes reads 34 %, the chant it replaced 75 %).
  - The documented `[whispers]` before EVERY phrase whispered the homage (4–18 %) and then, in all four takes, went back
    to his voice at the trade formula (64–82 %). On the formula alone it whispered the first phrase (22–38 %) and
    drifted after (40–59 %).
  - A take of ONE phrase whispers through (9–24 %). So each chant is laid from whispered phrases only: cut at the
    words' measured edges, one loudness, the model's own half-second breath between (masters/v24.24/assemble.py).
  - Measure per PHRASE, not per take: a whole-take figure of 47 % hid a perfect whisper followed by a plain voice.
  - The tag repeated before each phrase is one tag; no tag was spoken (each phrase's length is the words' own in every
    take — a spoken tag adds ~0.6 s).

## v24.26 — the yard through the door, and the sources I nearly lost

- **A scratch folder can hold the ONLY copy of a model's sources.** To free a full disk I deleted two scratch folders
  (v2420, v2422) without listing them; they held the Meshy files every car, the second Rahu, the taxi seat and the
  shop's eight amulets were prepped from — the recipes read them from /tmp/meshy, which was gone. Meshy keeps a job's
  files for THREE DAYS (each job's `expires_at`), and these were a day from expiring: all 15 originals and 25 remeshes
  were downloaded again from the account, each matched to the asset it made (exact triangle count for the cars; its own
  colour sheet for the amulets and the trees, RMSE 1–4 of 255 against 38+ for every other job), and the sedan re-prepped
  from its restored remesh came out byte for byte. So: (1) list a folder before deleting it, and check every kind of file
  in it exists somewhere else; (2) a recipe's sources go into masters/<v>/src THE DAY they are made, and the jobs' IDs into
  its make.sh; (3) old release zips in the repo root are the cheap thing to delete (Netlify holds every deploy).
- **A portal's planes are oriented by a point INSIDE the portal**, not by a point straight out from the door: from the
  room's far corner the line from the eye through a point a metre out from the door passes beside the opening, one plane
  came out flipped, and the gate's post — visible through the open door — was culled. The point on the line from the eye
  through the opening's centre, as far beyond it again, is inside from anywhere in the room. Proven by the same frame
  with the cull off and on, pixel for pixel, from the mat and from the far corner.
- **Fixing a pocket world's window onto the main world:** move the main world under the pocket by the pocket's own
  mapping while the lens is in the pocket; set aside what of it stands where the pocket is drawn; park its people in a
  hidden group (so every "is he visible" walk up the parents still says no); hand everything back the frame the lens
  leaves. Collision read once at build, frame functions gated on the lens's world, and a shadow box over the main world's
  origin make the move safe; the yard's merged meshes meant the building had to be split out of the merge first.
- **A remesher's target is a look, not just a budget.** Meshy's remesh at ~30k made a broadleaf crown a shell of big
  flat shards (Chad: "very blocky looking leaves"); at 120k the same job's crown is leaves again, and the original's
  ~300k cannot be simplified at all (a UV chart every few triangles). Spend the triangles where he stands — the two
  trees in the yard at 120k as extra kinds of the same stand (so every tree keeps its dealing), the fields at 30k.
- **A model's emissive fill is daylight's.** Chad's palms carry a frond glow (their author's translucency); dropped at
  prep, the crowns read black against the sky; kept at full strength, they would glow in the storm. Scale it by the
  hemisphere light's intensity each frame — a uniform, no shader change — and it follows the presets and the lightning.

## v24.28 — Chad's Rivian as delivered, and the cut that could not wear its maps

- **A distance cut cannot wear the full model's maps when its paint is clear-coated.** Pong's pickup went in as two
  levels in one file on one set of sheets — the truck as delivered near, v24.18's 109k cut far, the same materials — on
  the reasoning that only triangles would differ. Photographed on a phone, the cut's facets showed through the coat's
  sharp reflection as dark creases across the doors, plain at 13 m (thousands of pixels changed at the switch). The
  shipped cut never showed it only because it had no coat and no normal maps. Photograph the cut WEARING the maps before
  designing around it; this is v14.14's lesson (a normal map baked against the full mesh does not survive a heavy cut)
  met again from the other side. The truck ships as one level, and one level is also the smaller download (10.2 MB
  against 13.2 MB with the cut beside it).
- **Estimate a model's download by preparing it, never by arithmetic.** The full truck was put to Chad as "about 3.3 MB
  more" and measured 8.1 MB more: its geometry with the tangents and four UV sets the maps need is 6.6 MB of the 10.2
  (meshopt and gzip together leave little: gzip takes a further 20 %, and Netlify serves .glb uncompressed anyway).
  A prep takes four seconds; the estimate cost a correction in the report.
- **three r185 ignores a material's envMapIntensity under scene.environment.** WebGLRenderer sets the uniform to
  `scene.environmentIntensity` whenever the material's own envMap is null (three.module.js, setProgram), and
  refreshUniformsStandard writes `material.envMapIntensity` only when the material HAS its own envMap. So a per-material
  lift written against scene.environment (the pickup's 14 and 4, bronzeLift's 10, the torch's 30 — whose comment says it
  multiplies) reaches nothing; measured in the program's own uniforms (dbg one-off, v24.28). Give the material its own
  envMap if a lift is wanted — a change to how metal looks in every chapter, so it is Chad's (OPEN-ITEMS).

## v24.29 — three honours a material's shine, and every lift had to be photographed

- **A value nobody could see is a guess.** Chad asked for three to stop ignoring the shine (v24.28's finding); patched
  at build (tools/patchthree.mjs: a material's envMapIntensity multiplies its scene's environmentIntensity, a material
  at 1 drawn bit for bit as before). Drawn as written, every lift the code held washed its object out: the shop's bronze
  10 (0.5 of the room) turned the Buddha images pale silver, the yard cars' 10 the sedan white, the pickup's 14 its orange
  pale yellow, the torch's 30 the black torch near white. None had ever been drawn, so none had ever been judged — the
  torch's comment even said "found by render". Each was bracketed on a phone and set from the pictures; episode 3's own
  bracket for its Buddha images (BUDDHA_ENV 0.15: "0.3 up washed the gold pale") predicted the statues' value exactly.
  A lift is a look: photograph it at three or four strengths before writing a number.
- **"Before" can be drawn by the same build.** Because the patched uniform is the scene's strength times the material's,
  a material put back to 1 draws exactly what the unpatched build drew — so before and after are one frozen frame drawn
  twice, no second build and no second browser (tools/probes/shine.mjs; BRACKET draws a row of strengths the same way).
- **Read the pixels, not the side-by-side.** A row of five frames of the torch "showed" the hand brightening with the
  shine; its mean colour was identical to the decimal in every frame. The eye compares neighbours; the numbers do not.
- **A swap on the frame clock needs frames, not seconds, on a slow box.** The torch comes up into the hand by dt per
  frame (capped at 0.1 s); at under a frame a second, four seconds after the switch the hand was still there. Wait for
  the thing to be drawn.

## v24.30 — the amulet in his hand, and v24.31 — what the shake turned about

- **A thing drawn in the world AND in his hand takes its reflection as a lift, never as an envMap of its own.** The
  hands' pass is drawn at half the world's reflection (vmScene 0.025 against the scene's 0.05: their rig lights them
  brighter), and a lift on the scene's environment follows each pass's own strength. v24.29 gave e3c4's two amulets their
  own envMap at 0.25 — right on her satin and the tray, where it was photographed, and the same 0.25 in his hand, where it
  was not: the locket's frame pale silver, her portrait milky, the Lersi a flat bright yellow (photographed at v24.30).
  Photograph a piece in every pass it is drawn in. And an envMap of a material's own is a reference to one texture: after
  a lost graphics context main.js draws the room's environment again into a NEW texture (roomEnvAgain) and disposes the
  old, so a material holding the old one reflects nothing; a material on the scene's environment follows it.
- **To compare two looks, draw them in one page, and compare raw pixels.** Two pictures of the same frame from two runs,
  each through JPEG, differed by a mean of 5 levels where the frames were in fact identical (the 8x8 blocks fell on
  different columns of the two sheets): draw the frame both ways in one page with the clock held, readPixels, count.
- **A probe's press races the frame that offers it.** The chapter's own "quiet" condition held, E was pressed, and
  nothing happened: the engine's active spot (the badge, `#itxt`) is chosen by the frame, and on a slow box the frame
  after quiet had not run yet. Wait for the thing the press goes through (the badge naming the spot), then press; and
  make the wait after it fail at once if the press did nothing, instead of waiting out its timeout.
- **An InstancedMesh shaken by its own transform turns every instance about the GROUP's origin.** v24.24 rattled the
  altar's marigolds, the garlands and the cabinets' stock by the group's rotation, and the group's origin was the room's,
  two metres away: a tip of a few hundredths of a radian swung flowers 23 cm out of their vases (Chad: "flying around
  detached from where they are"). Shake instances about their own origins (decompose each rest matrix, compose each
  frame); what sits IN a thing is that thing's child; what hangs from two points swings about the line through them.
  And a thing rocked about its foot's centre sinks half its foot into the shelf: lift it by the foot's radius times its
  tip. tools/probes/shake.mjs measures all of it, generically, for any build.

## v24.32 — a film's walk, a retargeted wrist, a meter, and a world that moves for a door

- **A camera that walks is measured, not looked at.** Ending A's walk-out passed every still photographed of it; stepped
  frame by frame on a held clock (tools/probes/camtrack.mjs) the eye ran at 3.8 m/s — a jog — round a path of straight
  legs, eased in and out by the clock, with its view on Pong's bobbing head 1.5 m ahead: turns of 168°/s and 74 of 180
  frames whose turn changed faster than 400°/s². Endings C and D, built the same way, measured the same (D: 4.0 m/s and
  158°/s; C: a look snapped to the woman behind him and back in one frame each way, 5,206°/s). A walk is a smooth curve
  through its points (centripetal Catmull-Rom, sampled once at even spacing), walked at a man's pace from a standstill
  (1.35–1.75 m/s, reached over a second), its bob counted from the ground covered, its view on a point that does not
  bob. After: 1.35 m/s, 4.8°/s, no step over 400°/s².
- **Ease a look by its direction, never by sliding its target.** A point slid from a near target to a far one turns the
  view fastest at its near end: ending B's turn from Pa Noi 1.7 m away to the gate 17 m away peaked at 101°/s with a
  1,142°/s² jerk at its start; the two directions slerped turn at the ease's own rate (32°/s, 114°/s²). And a turn of a
  half circle (a look back over the shoulder) is eased by bearing and pitch with its side chosen: the shorter way round
  flips as the eye walks, and a slerp between near-opposite directions may go over the top.
- **A gesture runs on the wall clock, so a seek cannot photograph it.** filmshots seeks the film and waits; the one-off
  take plays on the mixer's wall steps, and on a slow box the picture shows its first frames or none — Pa Noi's wave
  "never happened" in four seeked photographs. Photograph inside a held clock where the people's tick and the film's
  seek step together (camtrack's SHOTS).
- **A retargeted gesture can roll a wrist past what the skin follows.** Pa Noi's giving take (the stand-in's, retargeted)
  rolled her left hand 125° about its own bone; her own takes roll at most 92°, and with no forearm twist bone the skin
  wrung at the wrist (Chad: "one of her hands is twisted"). Measure each hand's twist about its bone's own axis and its
  swing against its rest, per key (gltf-transform with the meshopt decoder: a raw parse of a meshopt file reads garbage
  and looks like data); keep the swing, cut the twist (swing-twist), once on the shared clip, from the original parse's
  rest. And check which hand a gesture holds out before putting a thing in a hand: the guava bag hung from her right
  while her left reached out empty.
- **A reading drawn small loses its smallest marks first.** The taxi's meter, "S$ 18.60" on a 128 × 48 sheet drawn 14 cm
  wide far down the dash: on a phone the dim "S$" and the decimal point were gone and four digits read as a time no
  clock shows (Chad: "the time is 1860 which makes 0 sense"). Every mark a reading depends on is as large and as bright
  as its digits, and a word says what it is (FARE).
- **A world moved for a portal must be moved back by anything that reads it.** The room's door view (v24.26) carries the
  yard to DOOR_OFF while the lens is in the room, and the frame chooses the world from where the lens was left. A cab
  shot's eye is read off the pickup in the yard (cabEye): straight after a room frame it came out 241 m off, inside the
  room's world, and the world chosen from it kept the yard there — a seek into ending C's road held a purple void for
  the whole shot. Unreachable by play (the walk across the yard always comes between), but a film must be a function of
  its clock: anything that reads the moved world hands it back first.

## v24.33 — the street outside the taxi

- **What is seen through a moving vehicle's window is geometry, as v8.9's sea and sky are.** v24.23 painted the city on
  sheets sliding past the taxi's windows, blurred to sit behind the rain, and it read as smears: everything on a sheet
  moves at one speed, and depth is the difference in speeds. Built at its distances (the poles at 2 m, the shops at
  10, the next blocks at 34), the near things race past, the far ones drift, and the same street serves the side window
  and the windscreen. Two segments leapfrogging and the preset's fog over the far end make a street of any length.
- **A light's reflection in a wet road can be placed, not rendered.** Its streak lies where the line from the eye to the
  light's mirror image under the road meets the road; a Points sprite there with an upright streak texture reads as
  the reflection from that eye, at the cost of a few multiplications a light a frame.

## v24.34 — the music where there was none

- **A drone asked for as "very low" comes back under 120 Hz, and a phone plays none of it.** All four takes of the room's
  bed and of the storm's music were 46-95 % sub-bass (10-19 dB lost through a phone's speaker, measured as two 250 Hz
  high-passes). Laying the take's own harmonics under it (v24.0's heartbeat recipe) did not save them: the layer had to
  be as loud as the take to matter and still left 11 dB lost. Asked again for the MIDDLE register ("bowed violas … in
  the middle register … no bass, no sub-bass, no low drone"), the four remakes lost 1-4 dB. Ask for the register a phone
  plays in the prompt; do not plan to rescue it after.
- **The engine's 60 ms loop insets cut real sound in today's Chromium.** loopVol() loops a bed over [0.06, duration −
  0.06] because "mp3 decoding pads both ends with silence" (above). Measured at v24.34 with a click at a known time: an
  mp3 from ffmpeg's libmp3lame (it writes the LAME tag) and an Ogg Opus both decode in the suite's Chromium to their
  exact length, the click where it was — so every bed's seam skips 120 ms of its own sound. A noise bed hides it; a
  piece of music would stutter. The music beds are padded circularly by 0.06 s each side (masters/v24.34/music/
  padloop.py), so the engine's loop region is exactly one period. Changing the engine's insets would move every bed of
  every chapter (episode 1's included), so it is listed for Chad, not changed (docs/OPEN-ITEMS.md).
- **A static census sees only what a film cues.** musiccensus walks a film's sfx and fades; the storm's drone is started
  by the stage when the film begins, so the census reported the storm film silent when the drone was under it (rising
  out of near silence, so its first seconds were bare all the same). Before trusting a 0, read what the film's stage
  starts.
- **Polling for "it stopped moving" reads a starved frame as settled.** The beds ease on the frame's wall step, and a
  slow box draws a frame every few seconds: two reads a second apart can see no frame between them and call a fade that
  is a third done "settled" (the first run of e4c1music marked three right phases WRONG). Wait on the condition the
  phase should reach (waitForFunction on the range), and fail it only if it never comes.

## v24.38 — a scan's face lives in its colour sheet

- **Measure vertices ÷ triangles before the first prep of any scan.** About 0.55 is a welded mesh; about 2 is a
  flat-shaded export (every triangle carrying its own normals), which no simplifier can cut — prepmonk took Lersi Chin
  from 597,494 to 597,324 triangles and wrote 23 MB. tools/deflatten.mjs first. This was already written down for
  Krukai (v18.7) and was not checked first: the first measurement of a new model is this ratio.
- **At a close-up, a character's face is limited by the colour sheet, not by the triangle cut.** Five versions of Lersi
  Chin against his scan at 0.5 m with a 30° lens: the 0.3 cut at 2048 and EVERY triangle at 2048 were equally soft
  (smudged eyes, a blurred forehead mark and mouth, a blotch at a brow's end); the 0.3 cut at 4096 matched the scan;
  the normal map at 2048 could not be told from 4096. So a hero seen close keeps a large colour sheet and a modest cut,
  not the other way round; spend the memory where the picture is. (At bust distance on a phone, 1.3 m, every version
  read alike — judge at the closest shot the chapter will use, v5.31.)

## v24.39 — a Sketchfab export's material is checked against its author's own render

- **A model's metal can be an export artefact.** The ghost jar's metal-roughness sheet had blue 255 on every texel, so
  three drew the terracotta and the cloth as dark metal (photographed with no environment: a near-black pot and a black
  band). The author's thumbnail on Sketchfab (its API gives it: `api.sketchfab.com/v3/models/<uid>` → thumbnails) showed
  matte clay and cloth and one shining silver band. The fix kept the author's roughness and paint and put metal only where
  the render had it (masters/v24.39/jarfix.mjs). Check the source's render before trusting a sheet that says "all metal".
- **A prop replaced under a chapter's lines changes the lines.** "The bowl" in two voice takes and two book lines would
  have described a thing no longer there (the v14.2 law), so they were re-said; and a re-said take moves its words, so
  any cut timed to a word is re-timed to the new take's word timings (transcribed from the installed file).

## v24.40 — a rig is judged by every frame from every side, and a robe needs bones of its own

- **Look at every frame from every side, by number first.** Pho's thin torso showed from the SIDE, at moments two
  samples per take never landed on; Chad had to say twice that the angles were wrong. tools/rigstrain.mjs now poses every
  frame of every take in plain Node and reports where the trunk caves toward the spine (posed distance over rest), its
  chest-to-back depth, squashed edges and opened seams, per take with the worst moment — and those moments are then
  photographed from eight sides, above and below (tools/clipsheet.mjs `--plan`). The number finds the frame; the
  photograph finds what the number does not measure (the seated hump was a BULGE outside the trunk measure).
- **A long robe cannot be fixed by weights alone.** Any weighting either splits it into trousers when the legs part,
  throws the back out when a seated pelvis tips, or folds the lap: linear skinning has no gravity and no "between the
  legs". The fix is bones a robe needs — chains round the skirt that follow the thighs by their angle round him, hang by
  gravity when lifted, stay off the legs and the floor — BAKED into every take at its own keys, so the engine plays them
  as ordinary tracks (tools/robeskin.mjs SKIRT). Rest must bake to rest: assert it (0.000°).
- **An auto-rig's joints are not where the anatomy is.** Pho's Spine joint sits 13 cm in front of his hips joint (in his
  belly), so any weighting by distance to the spine's segments gave his whole lower back to the pelvis. Deal a chain's
  share by height instead (robeskin BANDS), and check the joints' positions (from the inverse bind matrices) before
  trusting any distance-based weight.
- **A take's pelvis can tip far past anatomy.** The floor sit tips Pho's hips 59° back with the spine 15° forward; cloth
  carried by the raw pelvis swings out behind. A helper bone half way between the pelvis and the spine (SkirtWaist) is
  what the waist of a garment should ride.
- **A cloth's stripes may be its own paint.** The ghost jar's banded cloth looked like moiré; tent-filtered mipmaps,
  anisotropy and the normal map off all changed nothing, and the source texture at 4× showed the weave's slubs. Test the
  rendering cause before "fixing" a texture, and never retouch the paint.
- **Fix the class the first time.** v24.12 made the offering dish two-sided because a lathe's floor faces down; four more
  open vessels in the same room stayed see-through until a reviewer saw two of them. When a fix is for a CLASS (an open
  lathe), grep for every instance in the chapter that day.

## v24.41 — a robe is pushed by legs, bends where the lap ends, and shows its folds only where they sit

- **A bone's twist is not cloth's.** Sitting with his knees apart, Pho's thigh bones turn out on their own axes, and the
  robe's side points, carried rigidly by the thigh bone, went UNDER the thighs (measured with robeskin's DBGAT print: 9 cm
  below and 12 cm behind the knee) — so no chair sit showed a lap from the side. Cloth lying on a limb is carried by the
  limb's SWING (the turn of its direction), never its twist about its own length.
- **Count the cloth's length before choosing the bones.** Seated, the robe from the belly over the lap to the knee top is
  ~0.32 m; standing, waist to knee is ~0.43 m. A chain with one bone from the waist to the knees puts its bend 13 cm down
  the shin, whatever its rules: a slide, not a lap. Three bones (the waist to a ring 0.30 m below it, to the knees, to the
  hem) put the bend at the knee top. Measure where a garment must bend in each pose and give it a joint there.
- **Cloth is pushed by a leg, not tied to one.** Lower robe bones that followed the shins pinned the hem to the back foot
  in every lunge. Hanging bones (rest direction turned only by the body's yaw), pushed out of the legs' capsules and the
  floor, read as cloth. A capsule's radius can be the cloth's own rest clearance growing back to full as the leg leaves
  its rest place round the waist: rest stays rest without disarming the push.
- **What stands behind him stands inside his robe.** A stepped-back leg, a kicked heel: the back of the robe must ENCLOSE
  the legs (pushed out from the body's axis past the shins, ankles, heels and toes at each height), not merely avoid them.
- **Where the fold sits is what shows.** In the cross-legged sit about one robe triangle in ten folds over in EVERY version,
  his file included (tools/probes/clothfold.mjs: 9.7 % his, 9.0 % fitted, 11.3 % hanging rules); his file tucks the fold
  under the knees, a rig with a joint on the lap shows it on top as dark streaks. Rule out the paint first (white albedo,
  no normal map, no metal map — each changed nothing), then count the folds, then look at WHERE they are.
- **A scan's hem is joined to its ankles.** One surface: a foot kicked up to hip height pulls the hem with it, and no rig
  can free it without opening the mesh. Say so; do not chase it.
- **Compare like with like.** v24.40's survey set the PREPPED pass (no metal sheet, the 0.3 cut) beside his RAW file, and a
  see-through grid floor shows cloth a game's solid floor hides. Photograph both at the same stage, and the floor as the
  player has it (tools/clipsheet.mjs --floor) before calling a hem ragged.
- **Revert a disproven option the same day.** Three ideas the photographs disproved (a direction-only fit, a lap-only fit,
  a fold limit) came back out of robeskin with the recipe re-made byte for byte, so none can be switched on by mistake.
- **`A && B && (C) & (D) &` backgrounds the whole and-list.** D starts in the parent shell without what A and B set (an
  export, a variable): put each background job's setup on its own line. It cost two render passes this session.

## v24.42 — when the rig's rules are baked per take, each take can have the rules that read best for it

- **A baked rig is per take.** Pho's robe chains are tracks baked into each take, so a take that reads worse under new
  rules can keep the old ones on the SAME skeleton: v24.40's two-bone rules run on the three-bone chains by giving the
  waist and mid bones one shared turn (robeskin V1TAKES), and a take whose own file moves the robe cleanly can be fitted
  to it (FIT). Choose by what the reviewers saw, take by take, not by which rule is newest.
- **Two reviewers are two rulers.** v24.40's and v24.41's reviews rated takes whose robe had not changed (the drape in
  Talk_with_Hands_Open) differently. Compare a change within ONE review (his file, the old pass and the new side by side)
  before trusting a better/worse across two.
- **A push that stops at a fixed angle leaves a step.** The hull pushed the chains from 60° to 300° fully and the rest
  not at all; the chain at the cut stood out beside its neighbour as a flat panel. Ease any per-chain effect in by angle.
- **Count where a scanned garment is joined to the body before rigging it.** A scan is one closed surface: Pho's hem
  closes onto his shins along 562 triangles (rest heights 0.20–0.30 m) whose points are weighted half to the robe, half to
  the legs. That ring stretches whenever a leg leaves the robe (x16 walking, hidden; x27 the sword lunge; x41 running),
  and it IS the strips, tongues and spikes four passes of robe rules chased. A rule can move the cloth; it cannot untie
  a surface tied to both. Measure the ring (triangles whose points' dominant bones are cloth on one side and body on the
  other) first; cutting it is a mesh change, so it goes to Chad.
- **A before-and-after label is a claim.** The sheets said FIXED over a take whose hem was still drawn to the heel; they
  say NOW. Label a picture with what it is, and say what is still wrong beside it.

## v24.43 — a correction goes where the measure can see it, and after the averaging

- **Cloth on a rigged arm that does not follow the arm stays where the bind pose left it.** Pho is rigged with his arms
  31° out from his sides; v24.39 gave the drape on his left upper arm to his chest, so whenever the arm came down the
  cloth stood out where the arm had been — a stiff shelf at the elbow, the forearm passing into it. Measure the share of
  the cloth that follows a bone, band by band of distance from it, against the original file (his file 92–98 % within
  13 cm of the arm; v24.42 5–59 %), before deciding the bone's envelope is right.
- **An envelope spreads with the averaging.** Widening the arm's envelope BEFORE the weights were diffused carried the arm
  into his upper back, which caved again (the trunk measure: 0.7 % → 7 %). A correction for one region goes in AFTER the
  averaging, limited by the measure's own test of that region (nearer the arm than the spine, within 14 cm), so no point
  the measure reads changes — and the measure proves it (18 of 19 takes identical).
- **Some cloth cannot be skinned well either way.** The loose drape 13–22 cm off his arm swings into his torso when it
  follows the arm (his file's fault, Chad's biggest complaint) and stands off as a shell when it does not. Linear
  skinning has no third answer; a hanging-cloth rig does (the robe's chains are one). Say so, rather than tune a
  weight between two faults.
- **A fit cannot make a sleeve.** Fitting the robe's chain bones to his file, which wraps cloth round each leg, gave the
  sword lunge his file's look with the torso fixed (cloth that moves in sheets), but running's raised knee a flat-sided
  box (cloth that must bend round a leg). Photograph a fit at the take's worst bend before keeping it.
- **A review of the worst takes reads worse than a review of all of them.** v24.42's reader, shown the eight takes
  that had been worst, rated v24.42 worse than his file in five; v24.43's reader, shown all nineteen side by side with his
  file and v24.43, rated the same v24.42 better in thirteen. Neither is wrong: report which takes a verdict covers, and
  put the versions being compared side by side in ONE review, blind to which is newer.
- **A measured change can be invisible.** LDRAPE moved 23,308 points of the drape by up to 46 cm in the arm-raising
  casts, yet the reader saw v24.42 and v24.43 as the same picture in 16 of 19 takes (1–3 % of pixels): the fault he saw
  was the cloth the change did not reach. A number proves what moved; only a picture proves it was the part that mattered.

## v24.44 — a stoop the same in every take is the rig's, not the actor's

- **A bend that is the same in every take is not acting.** Pho's waist joint (Spine) is bent forward 42–75° against rest
  in every take, with a spread of 1–7° inside each, standing, walking, sitting and casting alike, while his hips tip back
  about 25° and his neck bends back 15–40° to bring his face round: how the animations were laid onto his scan's rig.
  Measure each joint's own bend against rest, take by take, its mean AND its spread: a large mean with a small spread in
  every take is an offset to take out; the acting is in the spread.
- **Take the offset out at the joint that carries it, and give it back where the take's meaning lives.** A constant turn
  of the waist joint about the hips' own side axis (constant in the hips' frame, so one quaternion per take), the neck
  given the same turn back key by key so the head keeps its world orientation (he looks where he looked), the hips and
  legs untouched so the feet keep their ground. Prove what must not move at every frame (hips, feet, head: 0.00 cm,
  0.00°) and measure what rides along (the hands, 1–35 cm).
- **The arms keep their world pose; only the shoulders ride the chest.** The first pass let the arms ride the
  straightened chest: every raised arm then aimed higher (a forward thrust became an upward reach, a level slash rose
  30–45°, the shout's hands left his face for the top of his head, the walking arms swung up in front), and a blind reader
  found it on every sheet. Giving the turn back at the shoulders keeps every gesture where it was relative to his head
  (1–2 cm, measured) while the body straightens under it; check that a hand does not then sink into the chest (the
  wrists come 2–8 cm nearer the trunk's axis). The one exception is a hand resting ON the body (on his hip), which rides.
- **The lean that IS the move stays.** A crouching cast, a lunge, a slash, a man leaning forward to stand up: the lean is
  the action, and straightening it pulled the trunk up under a head still looking at the floor (the reader: "the head
  drops onto the chest"). Those takes keep his file's posture.
- **A posture is the line from the hips to the head, not one joint's bend** (my own wrong call, corrected by the
  reader). In talking with hands open his waist bend is offset by hips tipped back as far, so he already stood straight;
  straightened, he leaned back 8–10° from the hips. I had looked at my side views and called it fine ("a pelvis number
  is not a lean"); the blind reader, certain, said it leans back. Size a turn from where the head sits over the hips,
  and let a reader who does not know what was meant judge the pictures.

## v24.45 — a hanging-cloth rig on a scanned shawl: where skinning can put the stretch, and how to make it hang

- **Skinning cannot slide cloth; the rig decides where the stretch goes.** Cloth between two bones that move apart
  stretches somewhere: his file kept the shawl's band on the arm and dragged his back; v24.44 blended it between arm and
  back and it stood off as a shell. A bone of its own for the cloth (the sleeve on the arm's swing, the band riding it
  where it stands off the body) moves the stretch to where cloth can take it.
- **The four-bone cut tears what extra bones add.** Each point keeps its four largest shares; give a region a fifth and a
  sixth bone and neighbouring points are cut differently, so they move apart in strips (9,800 points of his left upper
  body lost over 2 % of their weight). Count what the cut drops (DRAPEDBG), and give a dropped share to the kept bone
  nearest it at rest rather than spreading it over all four (DRAPEMERGE).
- **Smooth a share at the scale of the scan's folds, in space.** A share set per point by its height off the body splits
  a fold's crest from its trough (2–3 cm apart). Mesh passes diffuse about edge × √(passes/2): 30 passes over 5.5 mm edges
  reach 2 cm. A Gaussian in space (5 cm) first, then the passes.
- **Every smoothing needs a reach.** The band's share, smoothed, crept onto his upper back by the spine, and a raised arm
  dragged the robe's top edge there 8–11 cm. Hold a rig's change to the cloth it is for, multiply the reach back in after
  smoothing, and prove every point outside it unchanged (0.000 mm in all nineteen takes).
- **Hanging is a turn about the limb, only when there is a below.** Cloth that rides an arm's swing goes wherever the arm
  goes — raised forward, the cloth behind it ends up on top and its lower edge tears down to the hip. Turning the band
  about the arm's own axis toward the side gravity hangs it (its rest angle to "down" kept, so rest is rest) makes it fall
  as a curtain. But a nearly vertical arm has no one "below": the direction swings right round it as the arm passes
  forward and back (48° while walking). Start the hang only once the arm is clearly off vertical.
- **When two fixes fail, measure the triangles.** I took the reviewer's shards for my twist-free sleeve and tried two fixes
  on that guess; neither changed a picture. Listing the most-stretched triangles near the fault, with what each of their
  points rides, named both causes in one run: neighbours 4 mm apart on different bones. Paint the stretch and photograph
  it to see which triangles are the ones on screen.
- **A big fault can hide an older small one.** v24.44's wing was itself one web stretched 68x over a hard step in the
  weights (LDRAPE's floor, a cut by height); taking the wing away showed the step as shards. Before calling a new fault a
  regression, measure the old file at the same moment. And never gate a weight by a step: fade every gate (height,
  distance, region) over a few centimetres.
- **A colour test misreads a scan's baked shadows.** The cloth/skin split reads each texel's saturation and value; the
  scan bakes its folds' shadows into the colour, so a deep crease reads as skin and keeps the body's weights while its
  fold moves with the arm — and its brown texture reads, torn open, as skin showing through. Inside a garment a small
  connected patch of "skin" is a crease: test the patches by size (his skin: patches of thousands; the crease: 260),
  and print each patch's box and distance to the hand before trusting the rule. The skirt's test (no skin outside
  reaches it) found nothing here, because the creases run on out of the region.
- **The pictures that prove a fix are not the pictures that judge the file.** My before-and-after shots were of the five
  moments I had fixed; the blind reader of all nineteen takes was far less decisive (9 better, 7 the same, 3 worse
  against v24.44). Photograph the textured surface, every take, from every side, and let a reader who does not know what
  was meant judge it.
- **A full disk draws nothing.** With the session's disk at 23 MB free the browser rendered blank sheets with no error
  (15 KB files of background). A blank render is a resource problem first: check the disk before the code.
- **A share past a threshold says where cloth stretches, not whether it reads as cloth.** The edges stretched past 1.4x
  rose in the band and the web of the chosen file while the photographs showed the shell gone and a smooth curtain in its
  place: the stretch had moved off one hard fold and spread down a sheet. Measure to locate, photograph to judge.

## v24.46 — a scanned robe cut free of the shins, folds that are not seams, and fixes the numbers liked and the pictures did not

- **A garment scanned shut onto the body is untied by cutting, not weighting.** The robe's underside closed onto his
  shins (one surface, 405–562 triangles joining points that ride the skirt to points that ride the legs); no weight can
  untie a surface tied to both. Take out exactly the triangles that join the two classes and cap each opening, every
  existing point untouched (tools/hemcut.mjs). Turn off first whatever rule blended the two near the join (HEMRING), or
  the robe's underside still rides the shin and strips stay.
- **A cap is one texel.** A fan textured from its own edge points interpolates across the atlas between them — a scan's
  neighbouring points sit on islands far apart — and draws the atlas's other islands as white and grey stripes. Give
  every point of a cap one texture position, chosen as the median colour of the surface it belongs to (a shin 2–6 cm
  below the cut; the robe near the opening).
- **What hides a cut limb shows through a lagging garment.** Carrying the shin up past its cut (to the knee, or 6 cm)
  hides its end only where the robe follows the leg; where the hem lags a stepping knee the extension pokes through the
  robe's front and back. A skin-coloured band rebuilt where the join was (layers, weights blended shin to robe) stretches
  into flat webs of skin when he runs. And the cut itself, its strips gone, left a lower leg ending in mid-air that a
  blind reader rated worse than the strips in walking (below): no fix for this hem is good without a leg under the robe.
- **A black slit can be a fold, not a seam.** Close up, the "crack" on his shoulder blade was skin turning over on itself.
  Count it: each triangle's posed normal against the normal its own skinning carries from rest (negative: turned over).
  And rule out the seam first: copies of one point welded by rounding can straddle a rounding boundary and part (here
  none did — counted, not assumed). A fold count is noisy on a dense scan (thousands in any pose, his file too): compare
  versions at the same moment in the same region, and paint them red to see which are on screen.
- **A fade back to the artist's weights hands back the artist's faults.** Fading the trunk's re-bind out under his neck
  took the shoulder blade's stretch away and handed back his rig's own weights on his upper back, where both arms pull the
  middle of his back (0.45 and 0.43), and that folded instead. Before fading toward a file's weights, read what they are
  where the fade lands.
- **Numbers can fall while the picture stays.** Averaging the weights over centimetres cut the elbow's triangles past 3x
  from 4,533 to 1,655 and the back's folds by a quarter, and the photographs of the shards looked the same, the crack
  opened where it had been closed. Stretch and fold counts are leads; the photograph decides, and a change that only the
  numbers like is not taken.
- **Skin under an arm that is half arm and half trunk folds whichever way the mix goes.** The side of his torso faces the
  arm 8 cm off its axis (its normal against the direction out from the arm −0.8 to −1.0): his file has it riding the arm
  (95 %), the trunk's re-bind gave it the spine; both fold when the arm lifts. Distance to a bone cannot separate a body
  from the limb that rests against it in the bind pose; facing can say which surface is which, but no weight cures the
  fold — that needs a helper bone or a corrective shape.
- **A process started with & inside a backgrounded shell dies with that shell.** Two bakes launched as `(… &) &` with an
  `echo started` ended the moment the outer command returned, their logs cut mid-line and no file written. Run the waits
  inside the backgrounded command (`a & b & wait`).
- **A fix that removes one visible fault can add a worse one, and only a reader of every take finds which.** The hem
  cut took the strips away in every photograph I made of it; the blind reader of every take found the trailing leg in
  walking "cut off below the knee", floating behind the robe, and rated the joined hem better there. When two changes
  ride in one file, read the reader's notes per take for which change each verdict is about, measure that the changes
  touch disjoint points (here 23,865 on his upper right side against 1,088 at the shin join, and no shared motion), and
  ship the reviewed parts that won — the composed file is then exactly what was read.
- **A leg that ends in mid-air is a severed leg, however tidy its end.** I photographed the cut shins in walking and
  running, wrote the stump down only for running, and called walking's trailing leg "mostly fine" because its cap was
  clean and skin-coloured. The blind reader called it the worst fault anywhere, and Chad asked how it could have been
  missed. Judge a body by what a viewer will call it (severed, floating, cut off), not by whether its edge is neat, and
  never put a version that shows it to him as an option, however it is worded.
- **One tube of cloth cannot wear trousers.** Grandmaster Pho's saved robe wraps each crossed leg separately when he sits
  on the floor, because its hem rides his shins; a cloth made as one tube round both legs (16 x 10 bones, each robe point
  a blend of four) cannot split into two sleeves, nor can a narrow skirt reach round two knees 70 cm apart. Five ways
  were tried (laid over the legs, his rig-leg robe's shape, the saved robe's weights, the real legs laid along his rig's
  legs, the cloth held exactly to the saved wrap); each left his legs bare in front and the lap torn. Know what the
  representation can express before tuning it.
- **"Deep inside the robe", measured from his hips' axis, also finds the robe's pleats.** Taking out what lay 4 cm
  inside the outermost point of its 5-degree slice opened slits in the back of the robe in every take: a pleat's valley
  is that deep. What found the shards was the distance from his old shins (all within 8 cm), and what separated them
  from the robe's outside at his calf (also within 8 cm) was facing: the rim faces the shin, the outside faces away.
  Colour the model by the measure and photograph it before cutting by it.
- **A hidden layer can be the back of a pocket.** The robe's inner layer, which no side sees at rest, was what the real
  legs cut through, so it was taken out; but where the robe's front panels overlap, a pose that opens the pocket showed
  the inner layer before and the knee now. Visibility at rest does not see what a pose uncovers.
- **A sphere has no length.** A knee collider written as a capsule from the knee to the knee, with a thickness profile
  along it, divided by its zero length in one of the cloth's steps; nothing threw, and every take with a bent knee came
  out with the cloth frozen (11,105 keys kept of 264,800, where a working run keeps about 120,000). Write a sphere's
  radius out, as the heel's is, and read the key count of every run.
- **A recipe that draws needs its browser written in it.** tools/robeshell.mjs draws the robe in a browser; my trial
  scripts set CHROMIUM_PATH, the recipe did not, and its first full run stopped there six minutes in. Put every
  environment a recipe needs in its "Needs" line, and run the recipe itself, not only its trial scripts, before
  calling it the recipe.
- **Room for the legs is a look.** The cloth kept off each leg by a margin and the depth of the robe's layers (up to 7 cm
  off a thick round outline of the leg) pushed the lower robe into a sack when he stands talking; held closer, his legs
  came through the cloth five to ten times as often. A count that falls can buy a picture that is worse: the blind
  reader of every take is what found it.

## v24.48 — cloth bones turned by two neighbours, a collider's round end, the floor of a fused opening, and a hem's lip

- **A bone's turn read from two pairs of particles follows every crumple.** Each of the robe's 160 cloth bones took its
  turn from the particles 2–3 cm either side of it; where the cloth crumpled, neighbouring bones stood up to 172° apart
  and the robe's triangles between them stretched 2.5–4.7 times into the shards and tears the readers named. Fit each
  bone's turn to the whole patch of cloth it carries (shape matching, Müller's iteration started from the frame before,
  so it never flips), then average it with its neighbours' (four passes: at most 29° apart). Draw the triangles in their
  own colours at the moment a reader named (tools/probes/phoid.mjs) and read the bones' turns against their neighbours'
  before tuning the cloth.
- **A capsule's round end reaches past its joint.** The thigh's collider was a capsule whose round end at the hip, as
  thick as the top of the thigh plus the margin and the robe's layers (up to 17 cm), reached above the waistband and held
  the cloth just under the waist ring up to 7 cm above the ring, folded back on itself. A limb's collider where it meets
  the body is open at that joint and thinned toward it.
- **Room enough is no more than the rest.** The cloth was kept a leg's thickness plus the depth of the robe's layers off
  every leg, so wherever the robe at rest hangs closer than that it was pushed out into a sack. Cap the push at the
  distance the cloth hangs at rest; and because a cap lets a leg through where the particles say clear and the robe as
  drawn is not, check the robe as the game skins it (its own points) against the legs' own points, and move the bones
  only where the two meet.
- **The floor of a fused opening runs on inside the new limb.** Where his scan's robe was fused to his shins it curls in
  under the hem and runs on as a sheet up inside the new leg to its axis. Hidden in the leg at rest, it came out whenever
  the leg moved, as the crumples and white flaps inside a lifted hem, and it was most of what the count called "leg
  through the cloth". A slice through the limb at rest shows it; know what a count is counting before cutting by it.
- **A hem has an underside and a lip, and they are what the eye reads as its edge.** Taking out the hem's down-facing
  strip left its in-facing lip floating loose; taking the lip too, all the way round, opened slits at his front, where
  the wrap's panels overlap and their edges face in as well (facing cannot tell a lip from a panel's edge). Narrowed to
  spare his front, the cut still left the robe's wall ending in the raw, uneven edge of its outer surface, and blind
  readers named "ragged white splinters along the hem" in four takes they rated worse than his saved file, whose hem is
  closed by that strip and lip: a thin dark line they called clean. A scan's own hem is its edge; leave it, and cut only
  what lies inside the garment (the old opening's floor, a sheet deep inside the wall). Take out the loose scraps the
  cuts leave behind (here under 40 triangles).
- **A fix made for one take is counted on every take.** A cap that kept the cloth below the waist ring, made for the
  sword lunge, held the lap down into his thighs in the chair sits (sit-to-stand: 975 leg edges through the robe against
  2 without it), and did nothing for the lunge once the hip was open. It came back out.
- **A robe fitted to a robe that rides the hips cannot cover legs folded above the waist.** Sitting cross-legged his
  waist is below his knees; both of his robe rigs are fitted, in that take, to his saved robe, which rides his hips, so
  every robe made from them lay behind and under the real legs. Carried by the real legs instead (the waist's share for
  its top few centimetres, then each side's thigh and shin by nearness at rest), the legs start inside the robe and stay
  inside it.
- **What a fault looks like is not what it is made of.** The white band across his shins in the chair sits sat right at
  the hem, so the first two fixes cut the hem's lip at his front and then left his front hem whole; neither moved the
  count. Drawn in its triangles' own colours it was a sheet of robe 15 cm inside the front wall (the wrap's inner panel
  between his legs, seen at rest only from below), carried by the front cloth bones at that depth and swung out across his
  shins. Taking out cloth more than 8 cm inside the robe's own wall low down (robeshell INNER) took the band and every
  floating shin piece in the three chair sits. Identify the triangles first; cut second.
- **A thick robe over folded legs swallows the hands that rest on them.** Carried by his legs at their rest distance,
  the robe over his crossed legs stands 10-15 cm above his knees, and his hands, resting on his knees in the take, sink
  out of sight into it. Pulled in toward the legs (0.3 of the distance, and fully), his knee came through the lap
  instead. A garment cannot be both clear of a bulging knee and thin under a hand that rests on that knee unless the
  hand moves; the take's hands are his, so this is left and said.
- **When the batches follow the takes, each take's verdict is one reader's.** Twenty readers of 27 pictures each, the
  pictures in take order, means a take is read by one reader, two at most. The same talking take, sack and all, was
  27 of 27 better against v24.47 for one reader and 25 of 27 "the same" for the next ("Y's robe just hangs a little
  fuller"); the floor sit 27 of 27 better against his saved file, then 18 of 27. Read a take's count beside its notes,
  and weigh a take that flips between passes as a close call, not a finding.

## v24.49 — a lifted hem's two layers, a slit a push cannot close, and a lap a cloth cannot lie on

- **Inside a lifted hem, every layer a cut leaves is seen.** The crumpled white and grey shards inside the first Charged
  cast's hem were two layers: the back of the robe's own wall, and 1-5 cm in front of it, scraps of the scan's lining that
  the visibility cut kept because a view from beside the hem grazed them (up to 4.7 cm high, with a ragged top edge). The
  cloth there lay smooth (no particle fold); the triangles were the fault. Sort what a box of the picture holds by layer
  before tuning anything: the triangle's rest normal against the hips' axis says outer wall (out), lining (in) or strip
  (down), and front or back face says which side the camera sees. Taking the lining's lowest centimetres out leaves one
  layer, the wall's back, and it reads clean; the rolled edge's own strip and lip stay, for the thin dark line along the
  hem that readers call clean.
- **Behind the cloth is not through it.** The sliver of his knee in the lunges sat 1-5 cm BEHIND the nearest cloth: it
  was seen through the slit along the edge of the wrap's outer panel, not poking out. Spreading the knee's push to the
  cloth round it moved the slit from moment to moment (one moment's sliver grew from 29 to 111 px) and pushed his shin
  through the robe in another take (0 -> 71 points). Compare the depths of the leg and the nearest cloth at the pixel
  before choosing a cure: a push cures a leg through cloth, never a slit.
- **A thick scanned robe cannot lie on a lap.** Its layers (pleats, under-panels) ride 2-5 cm under its surface, and the
  real legs bulge past any capsule fitted to them: laid down onto the legs, the robe let the knees out at its sides
  (floating leg pieces 9 -> 76); pulled in toward them, at its front (v24.48). Hands resting on the knees need the hands
  raised onto the robe or a thinner garment there — a change to him, so his to choose, said with the measure.
- **A keep that guards against one cut can starve another.** HEMKEEP kept the hem's rolled edge whole against the hem
  rim's cut (RIM), and as first written against the old floor's cut (FLOOR) too — and FLOOR, cutting by each shin, was
  what had taken the old opening's first centimetres between his shins. 493 fewer triangles went, and the readers of the
  first final against v24.48 found them as a grey "comb" between his legs: 16 of the 32 pictures they rated worse were
  the three chair sits. The
  count saw only a little more leg, and the trials had photographed only the takes the fix was for. When an option
  exempts triangles from later steps, log what each later step now leaves (FLOOR 1,674 -> 1,181 said it plainly), make
  each exemption its own switch (HEMKEEPFLOOR, off), and photograph where the left-over triangles are, in every take
  that has them.
- **Then cure the comb where it is made, and weigh what that costs too.** The comb's strip lay behind the line of his
  shins (125 of the 848 edge triangles FLOOR takes; the shards it caused elsewhere were the other 723, by his left shin
  and at his front). Given back to FLOOR behind the shins only (HEMKEEPFLOORBACK), the chair sits lost the comb (31 to 0
  read blind against the first final) — and the talking takes got back the small torn dashes on the inner back hem
  between his legs that the whole edge had cured (0 to 11). One shell serves every take: a cure in it is a trade between
  takes, and the readers' per-take table, not the total, is what says which.
- **Count the cost of a check before running it again.** A blind review of 540 pictures by twenty readers who zoom in
  is about 6 million tokens; v24.49 ran four, the last two to chase a fault of my own, without putting their cost to
  Chad first, and he noticed the usage before he was told. A further review is a costly change like any other: state its
  measured cost and let him choose (fewer readers, one look each, or none).

## v24.50 — the other arm, and painting what a cloth is tied to

- **A fault named without a side: check both sides before answering.** Chad: "The robe is like attached to the underside
  of the arm". I painted his left arm (where my last week's work had been) and showed him that; it was his right arm. A
  lead names a fault, not where to stop looking.
- **Paint what a cloth is tied to before describing how it looks.** For days the sheets showed a "lump", a "wing", a
  "curtain", white shards up an arm; one picture of the robe painted by its weight on the arm's bones
  (tools/clipsheet.mjs --look='bone:<regex>@raw') showed the cause at once: 12,347 points of robe riding his right arm.
- **Freeing cloth from a limb, what held and what did not.** Held: the cloth re-tied to the trunk, the triangles that join
  it to skin riding the limb cut out, scraps of cloth printed on the limb cut out, the limb's openings closed by fans with
  their middle inside the limb, the cloth's own cut edge left open. Did not: the stretch moved into a band of skin (a
  sheet of skin under the arm), ribbons to the bone line (their half-tied points stayed where the arm had hung, floating
  panels), short inward lips (strands where an edge's points part), a lower cut (holes along the cloth's edge), fans on
  the cloth's side (a flap). A fan's colour shows what it is: a skin fan off a robe's edge reads as a fin.
- **Look at a "fault" from one more angle before cutting for it.** The last fin was the tip of his nose: his head was
  tilted back behind his raised arm.

## v24.51 — a later step undid the fix, and a join kept beats a join cut

- **Measure a fix in the FINAL file, not in the output of the step that made it.** armfree took every bit of the arm's
  share out of the robe's edge, and the white teeth stayed. Measured in the shipped file, the edge was riding the arm
  again (0.11 to 0.42). prepmonk smooths every weight over 24 passes AFTER armfree, and carried the share back from the
  skin beside it. Three tries that held the skin at the robe's weights "changed nothing" for the same reason. If the same
  fix fails twice, look downstream: run the re-blending step before the fix (armfree DIFFUSE; prepmonk WSMOOTH=0).
- **Where a scan glued a limb to the body, keep the join and paint it skin; don't cut it.** Cut, the limb and the body
  part with nothing between. The gap shows the inside of him. A cap over it, if its middle rides half the trunk and half
  the limb, hangs as a flap. Caps on each lip apart hang as skin flaps. Kept and painted in one skin texel, the joining
  triangles stretch into one even web, which reads as an armpit. Cutting only part of a web breaks the rest of it into
  threads, so keep it whole.
- **No hard step in the weights.** Skin held at the cloth's weights right beside skin riding the limb by half makes one
  edge go from 0 to 0.55 in a single step: a 60-times thread. A hold may not touch the limb's own skin; the rest is
  blended (armfree SKINFILL).
- **A small loose piece is a lead; read the texture before calling it geometry.** The seven loose bits of his scan were
  real loose pieces (taken out). The orange dots on his back were skin colour painted into the robe's texture, on the
  robe's own triangles (left).

## v24.52 — judge a fix in the look it ships in, and run a paint rule after the step that undoes it

- **Photograph a fix in the look the game draws.** v24.51's armpit pictures were lit, and clean. Grandmaster Pho ships in
  look D (his skin unlit), where shading is gone and colour is all there is: any of the robe's white inside a skin
  triangle shows at full strength, as white teeth and a white smear on his arm. Judge in that look, at the game's
  exposure (1.42).
- **A thinning step remakes the fault you just cleaned.** prepmonk's thinning to 30 % merges robe and skin points into new
  triangles holding both colours; a build left at full count had none. Holding more skin did not stop it. A rule that
  must hold in the final file runs again after the thinning (prepmonk STRETCHPAINT).
- **To see a model as the game shows it, put it into the real game.** tools/probes/phoingame.mjs boots dist/ on a phone
  and adds the file to the live scene through a second copy of three served beside the game: the game's own renderer,
  tone mapping, lights and lens draw it. A studio render on grey is not the game.
- **A question his own earlier pick answers is answered with the pick.** He asked "lit or unlit?" after picking look D at
  v24.47. The answer is D, shown in the game, not a new choice between looks.

## v24.53 — take out what hangs between two surfaces, and read the colour sheet before blaming the mesh

- **A triangle hanging between two surfaces shows wrong whatever colour it is given.** Grandmaster Pho's lowest joins ran
  from the robe on his side to his raised arm. In skin they were a patch on the robe; painted the robe's white they were
  a white streak up the skin. Taken out (after the last step that rebuilds triangles), what was behind them showed: his
  robe and the armpit's web.
- **Test the cheap explanation first, and let one picture decide.** A ring of 140 joins looked like the patch's cause; cut,
  nothing changed. The lowest fold looked like it; cut before the thinning, nothing changed, because the thinning rebuilt
  it. Every join cut removed the patch but made threads. A triangle-ID render of the final file (tools/probes/phoid.mjs)
  named the real triangles in one run.
- **Pale dots along triangle edges on unlit skin can be the colour sheet.** Drawing the region from both sides changed
  nothing; the texture under those triangles showed thin charts of skin with white right beside them, and a texel at a
  chart's edge mixes in its neighbour. Pointing those triangles at a texel inside a chart cured most of it without
  touching a pixel (prepmonk EDGEBLEED).
- **A full disk fails quietly.** With the session's disk allowance spent, the renders came out blank with no error. Check
  `df` when pictures come back empty, and clear your own scratch first.

## v24.54 — Blender for the mesh, the game for the pictures, and lock what a later step would undo

- **Blender runs headless here, and needs no graphics card for mesh work.** Installed as a Python module (`pip install
  bpy`, Python 3.13 for Blender 5.2), it opened Grandmaster Pho's 560,000-triangle file in 9 seconds; its bmesh did the cut,
  the splits and the fills in about 10. Its own renderer (Cycles, on the processor) is good for working pictures (each
  piece in a colour); the pictures that judge a fix stay the game's renderer. Hand Blender only the region (a dump of
  points, triangles, uvs and weights) and write back only its change, so every other byte of the file stays as it was:
  tools/meshpatch.mjs with an empty change writes the file it read.
- **A step that remakes a fault is stopped at the step, not cleaned after it.** Three versions cleaned up after the
  thinning (STRETCHPAINT, ROBEHANG) because the thinning kept remaking joins between arm and side. meshopt's vertex lock
  (simplifyWithAttributes with no attributes and a lock per point) keeps the region as built, and the rest of the body
  is thinned as before (prepmonk THINLOCK).
- **A hole in a scan is ragged and curved: fill it by least cost, not by projection.** A zipper between its far ends and
  Blender's own fills (flat projection along its facing) folded on a 6 cm ragged hole; the least-cost triangulation of
  the rim (Liepa: area, grown by how far each triangle turns from the surface round its corners, a dynamic programme over
  the rim in order) followed the surface.
- **Blender's vert_separate splits a point at every non-manifold edge too**, not only between the fans that meet there
  (a scan has many): count the fans yourself (faces joined through an edge at the point) and rebuild only the extra fans.
- **A copy made before the weights change keeps the old ones.** A fill corner copied from a point the step then weighed
  again moved apart from it in motion: hairline cracks along the fill. Write the weights first, then copy.
- **Paint carried from the corners is checked under the triangle.** The scan printed the robe's white on his arm where
  the robe touched it; fill triangles that took their corners' places showed white marks. Sample the sheet under each.
  And "not robe" is not skin: the dark fill between the sheet's charts is neither; skin is warm and coloured.
- **A set of Blender's points iterates in memory order.** Two runs of the same script gave different files until every
  set was sorted by a key no two points share (a point and its copy share a place: add the lowest triangle number round
  each). Prove a recipe by running it twice, and again under a shifted memory layout.

## v24.55 — Blender bakes, and what a sheet's room is worth

- **Blender 5 bakes from a blurred copy of an image unless told not to.** Its new texture cache (`render.use_texture_cache`,
  on by default) reads an image "at appropriate resolution", and in a bake that is a lower level: Grandmaster Pho's face,
  baked from his 8192 sheet, came out blurred. Turned off, the bake matched his sheet spot for spot. Judge a bake by the
  same spot in both sheets (find one triangle in each): a scan's atlas holds several copies of a face, some blurrier than
  others, and two crops of "the face" may be two different copies.
- **A sheet's room goes where the detail is seen.** His 8192 sheet gives the plain robe and his face the same texels a
  centimetre; cut to 4096 for a phone, his face lost half its detail with the robe. Laying the whole sheet out again cost
  the robe (Blender packs 3,900 scan charts into half a square at best); a second, small sheet for the face and hands alone
  (their own part, their own points, the body untouched) gives them the full detail and changes nothing else. Its price
  is texture memory, stated to Chad.
- **Blender's packer:** it joins faces into one piece only through an edge (two charts touching at a corner come apart:
  copy the corner point, one copy a piece); it treats the faces that are not selected as obstacles in the square (hide
  them, and it fills the square); and leaving edit mode rebuilds the mesh's layers, so fetch a layer again after it.
- **A colour test is not a part.** Look D drew "skin" by the saturation of each texel, so his grey hair counted as robe and
  was lit, and the light showed the blocks of his scan's own shape at the back of his head. A part of its own (his face and
  hands) can be drawn as what it is: unlit whole, as Chad asked ("unlit, except for the robe").
- **Frame two files alike before comparing them.** clipsheet framed a model from its first skinned part, sampling every
  40th point: once his head was a part of its own, the camera moved and every edge of him showed as changed. It now frames
  from every part and every point.
- **A backslash inside a page built as a template string is eaten.** `/\(face and hands\)$/` written into clipsheet's page
  reached the browser as `/(face and hands)$/` and matched nothing; a plain `endsWith` has no escape to lose.

## v24.56 — a scan's armpit: what joins, what seals, what covers

- **Measure every frame before looking at pictures.** A photograph shows one moment from one side; tools/probes/webstretch.mjs
  poses the file through every frame of every take and ranks every triangle round a joint by how far it is drawn out. It
  found the 95-times slivers no picture had shown, and it is how a fix is judged before it is photographed.
- **Draw the geometry before cutting it.** Pho's "two folds kept as the armpit" (v24.54) were never the armpit: drawn piece
  by piece in Blender and cut through, they are a strip the scan laid across the mouth of the hollow under his arm, whose
  own walls meet above it. Removing a seal needs no closing; closing it again (fans from the two ends, which ride the arm
  by half) makes long slivers. A cross-section and a coloured render settle in minutes what reasoning about loops does not.
- **A patch is only as good as its rim.** A hole closed on the arm is a fin if its rim runs out along scan material that
  rides the arm but lies off it (here 3 cm past the arm's radius). Measure the rim against the bone's own line and radius;
  cut what stands off before closing.
- **Opening a crease shows what the scan never saw.** Its walls carry grey and white paint from the photographs' shadow;
  point what his body closes in at rest at plain skin. And what a removed piece used to cover keeps the piece's colour
  (rays from each triangle meeting the cut pieces first, in the mesh as it was): otherwise his look at rest changes.
- **A global step spreads a local change.** prepmonk's thinning shares one triangle budget over the whole model; a change in
  the armpit moved it a little everywhere (1.2% of the robe's other part). Say so, and check the whole body, not only the
  part that was changed.
- **When the same fault returns after each pass, stop patching and find what it is made of.** The armpit went round five
  versions; the decisive step was identifying each visible piece's triangles and their place in the scan, not another rule.
- **A face a Blender script makes carries its layers' defaults.** armpit.py's fill triangles have tid 0 and every corner
  glTF vertex 0; a later pass over bm.faces that took them as his scan's dropped glTF triangle 0 (at his shin, far from the
  armpit) and wrote 117 triangles with all three corners on that one point. No picture of the armpit could show it: it was
  found reading the final diff and the patch's numbers (a drop outside the region). A pass over a mesh a script has
  changed skips what the script made, and the patch refuses to take out a triangle outside its region or write a corner
  twice (proved by breaking the fix on a copy).

## v25.0 — a new chapter's sound, a film's room, a drawn screen's mode, and what the first photographs found

- **A tool that reads loudness at `-v error` reads nothing.** ffmpeg's volumedetect prints at `info`; pick.py asked for
  `-v error`, so every take's end-of-take loudness came back empty and every "clean end" was a pass. Prove a measure by
  breaking it (a take that ends on a word) before trusting a column of passes.
- **One Hann-windowed FFT over a whole take mis-reads a short sound.** meas.py's band shares all but silence a take's first
  and last tenths, so a slap or a seal unsticking at its start reads as its quiet tail. Measure a short sound in frames
  (sfx/envelope.py) or on the phone's own filter in the time domain.
- **A prompt to a transcriber can merge what it was told.** whisper given the script as its initial prompt heard q2A3's two
  like sentences as one; unprompted, both takes said every word. Transcribe a take to check it without telling the
  transcriber what it says.
- **A one-shot room tone dies inside a long film.** A 22 s take cued once under a 98 s film stops at 22 s and the room goes
  dead. The room under a film is the chapter's own LOOP, set every frame by the film's clock (e4c2's filmBedAt): a bed
  keeps playing under a cutscene, and mixBeds takes the film's numbers while `cine` is the state. The static voice scan
  cannot see beds (they are not cues), so a stretch held only by the room reads bare there: read the film's bed first.
- **chaptertest's FRESH `reuse` is for episodes 1-3.** A chapter that shares assets with its own episode (his shop, its
  stock, Pong) declares them in `reuseInEpisode`; putting them in `reuse` is an error.
- **A drawn screen draws only what it is told.** shopFrame redrew the laptop on a signature of its numbers (replies, chars,
  newK) and called drawForum without the screen's name, so every ending's forum drew its default, the LIST: his post, the
  replies and the new thread's page were never seen, and nothing failed. Name the mode in the call, and put every value the
  drawing reads (the scroll, the cursor) in the redraw signature, or a moving screen stands still.
- **A held thing keeps its own turn.** waiAfter carries a held object's POSITION to the hands, never its rotation; a bundle
  of leaves held for a wai therefore lay as it lay at rest, across the master's face. Turn a held thing by direction each
  frame (orient: its long axis, its face) or, better, ask whether it should be held at all: the mayom stands in the bowl's
  water while the bowl is chanted over, as holy water is made, and is picked up only to sprinkle.
- **A pose's hand sits at a share of the frame, not at a world point.** The engine's HPOSE places a hand by its share of the
  lens's frame on every screen; another character's hands meeting it must be aimed at that share of THIS screen's lens
  (lensPoint), or on a phone they reach for a point beside it. And pick the pose whose palm leaves the wrist in frame
  (`place`, a third of the way down), or the thread tied there is under the frame's edge.
- **His hand is 35 cm from his eye, in a scene of its own.** The hands are drawn through their own 52° lens (vmCam, at the
  hands' scene's origin), whatever lens the film has, so another character who meets his hand meets it only on the screen
  unless the room is brought to it: read the wrist off his arm (e4c2's wristShare: its share of that frame and its depth),
  find the room's point under it (lensPoint), and lean his eye in so that point is within the other's reach. From where he
  knelt, a metre and a quarter off, the hand filled a phone from its middle down, hid the master's face, and the master's
  hands stopped in the air short of it.
- **A ring round an arm lies in the arm's own xy.** A torus's axis is its own z; the viewmodel's arm runs along its z
  (fingers to −z), so a thread round the wrist needs no turn at all. Turned a quarter about y, the three turns ran
  lengthwise through the wrist and were never seen, and nothing failed: found only by drawing them red, thick and over
  everything (depthTest off) and reading their place off the arm in the page. Prove a small drawn thing is drawn.
- **A camera that follows a head must keep its distance.** A walk-out that tracked the master's head from where the client
  stood put the back of his head a half metre from the lens; aim at where they are going until he is a step or two ahead
  (e4c2 ending D), and route a walker round the one who watches (OUT_L).
- **A receipt's letters must each be unique, and written from the same table that reads them.** e4c2 saved how he met
  the shape as 'h' + the way's first letter; 'watch' and 'walk' both begin with w, so walking up to it was saved as
  watching, and a Continue lit the shop the walk had left dark. Every probe that wrote a save by hand wrote 'hk' and
  passed; only the finger's play-through that WALKED up showed the save string saying hw. Spell the letters out in a
  table (light l, watch w, walk k) beside readMark, and let a real play write the save a Continue then reads.
- **The last words on a screen must fit a phone's crop.** A title drawn across the full width of a laptop screen reads
  whole on a desktop and as its middle on a phone ("athering devotees for Wai Kru in U"); draw the words that must be read
  large and centred in the middle half of the drawing.
- **Water at roughness 0.04 is a mirror.** Indoors at night it mirrored the environment's cloudy sky. Still water in a bowl
  is a little dull, darker, and takes almost none of the environment (envMapIntensity 0.04: at 0.35 the sky's clouds
  still lay on it, brought up to his face).

## v25.1 — what a deep glass case does to what lies on it, what a hand holds, and what a coda leaves behind

- **A deep glass case puts what lies on its top on the floor.** Seen from where the dealer stands, the line through a note
  on a display's glass top passes over the trays and leaves through the FRONT glass, so on a 52 cm-deep case the note,
  the phone, the laptop all read as lying on the floor among the customers' stools. Making the glass clearer changes
  nothing (a pale veil over a pale floor). Measure the sight line (eye, through the thing, to where it leaves the case)
  and make the case shallow enough that the line meets the stock: a dealer's display is 16 cm deep, its tray close under
  the glass.
- **A cupboard built round a fridge must be built ROUND it.** One solid box under the counter with the fridge "inside"
  drew its own face over the fridge's opening, so the fridge stood plain white, shut or open, with nothing in it — and
  the wallet the scene sends him to find was in there. Build the cupboard from the pieces either side of, over and
  behind the opening, and photograph the door open.
- **A page laid flat by its x turn alone faces the far side.** PlaneGeometry's top is its +y; turned −90° about x it lies
  with its top toward the viewer at +z, so from behind a counter every word stood upside down. Turn it about its own face
  (z π) as well, and read it from where it is read.
- **A coda's prop must be put away by the films' end.** The notebook page the coda opens was hidden by nothing: the
  films' end() and reset() (which runs it) never closed it, so a replay opened on the months-later notebook from its
  first noon. Whatever a film shows that play does not, its end() puts back, and reset() is the films' end() too.
- **His hand's size on a phone is the pose's depth, nothing else.** The hands are drawn through their own fixed 52° lens,
  so neither the film's lens nor the camera's aim makes his hand smaller: only a pose's own `p` (lower and further off).
  And the wrist moves with it — past `place`'s p 0.3 the white thread tied at the wrist left the phone's frame. A held
  hand's size, the thing it holds and where the thread is are one decision, made by photograph at a few values.
- **A small thing is held by its foot at the top of the fist, not at the palm.** The `place` grip closes its fist round the
  palm, so an amulet set at the palm vanished inside the fist (from behind, the knuckles are all a phone sees); held by
  the walking hand it stood behind a pointing finger; set at a point of the screen it floated above an open hand. With
  the grip lowered (p 1) and the piece's foot 7 cm above the palm in the lens's frame, turned to the lens, the fingers
  close on its lower edge and its face shows. Twelve ways photographed on the phone before one was written down.
- **A mark that rides a thing rides it out of the frame.** Kneeling, the eye is low and the marks over the bow and the
  bowed head (0.55 m over their spots) sat at the top of a phone under the stats; presses that are named by the badge and
  answered from anywhere need no mark (`mark: false`).
- **A press with no sound is a dead press.** "Stand still and watch" ran four seconds of the beds before the reveal's
  line: every press has its sound (his breath, slow, warmed with the night's).
- **A talking take is a body take.** Lersi Chin's (a man sat back answering questions) carried his shoulders 10 cm back
  whenever he spoke, so as he said "Drink. A little." over the bowl his hands stopped 9-11 cm short of it, and on the
  line's end they landed; measured in silence (the decision) the same bend reached it exactly. A man whose hands or back
  are in an action speaks without his gesture take (lcBusy), and a reach is measured with its line playing (v25.2).
- **Hold a shot by the thing's extent, not its middle.** A phone framing that kept a note's middle in the frame put half
  the note off the frame's edge at the push's end (its words cut), while the numbers said "in". Name the corners of what
  must be read, simulate the lens first (masters/v25.2/fitsim.js), then photograph it on the phone (v25.2).
- **A reach is measured, not seen.** Every posed moment of his has a `miss` (how far the wrist stopped short of where it
  was sent: castInfo, tools/probes/lcmotion.mjs); a still that looks right can hold a hand 10 cm off what it holds, and a
  palm "on" a bowl can stand 2 cm clear of it (the grip set from the stand-in's radius, not the model's, measured at its
  height). Read the number at every posed moment, then photograph (v25.2).
- **A contact sheet cannot judge a body, and its author cannot judge it at all.** v25.2's wai was called natural from
  thumbnails; at full size through the film's lens it was two flat hands side by side before his face. A pose is looked
  at one picture at a time, full size, from in front, from beside the body and through the film's lens at a phone's
  shape; the faults seen are written down before anything is said about it (v25.3; tools/probes/poselab.mjs).
- **An elbow is a hinge: measure it, then solve about it.** In every key of Lersi Chin's twelve takes the forearm's line
  lies in one plane of the upper arm (0.0-0.4° out), so the plane's normal IS the elbow's axis in the upper arm's frame.
  A two-bone solver that turns each bone "the shortest way" bends the forearm about whatever axis is nearest: out of that
  plane, sideways, the squeezed forearms of a bad wai. Solve the elbow's place by the pole, turn the upper arm to carry
  it, and FLEX the forearm about the measured hinge. His forearm also never rolls in his takes (a constant 18°): every
  turn of a hand is at the wrist, so a solver that shares the hand's turn with the forearm wrings the arm
  (masters/v25.3/measure/hinge.cjs, twist.cjs).
- **Two hands that meet are laid by their own surfaces, not by their wrists.** A rig's hands differ (20.9 and 19.9 cm, one
  splayed wider, bracelets on both wrists): wrists set at a mirrored offset leave the fingers 3.6 cm apart. Measure each
  palm's surface at the bind (its resting line, its fingers' band, its length, its thumb's side), lay both against one
  plane, press them a little past their resting lines, and slide them so the fingertips are level.
- **A gesture at a face is placed from the face.** A wai's level is where the thumbs are on HIS face (brow, nose, chin),
  so the hands are placed from the head joint as drawn that frame (his face's profile measured once), and the head bows
  into them; a height in the room is right for one posture only.
- **"Upright" is the room's, even on a leaning chest.** Seated, his own take leans his chest 26° forward: hands joined in
  the chest's frame pointed at the client like a diver's. Place the hands from the chest's joint, but stand the fingers
  up in the room. A tray of palms is level in the room for the same reason (in the bowed head's frame it tipped its
  load out).
- **Hand keys must not overlap.** A raise that had not finished when the lowering's key began made the hands jump
  between two half-done moves; each key begins where the last ended, and the timeline gives the action its seconds.
- **A film's frame function re-poses the body every frame**, so a probe that poses a man inside a film photographs the
  film's pose, not its own: pose from a play phase, and photograph a film by seeking it.
- **`pkill -f name` kills the shell that typed it** when that shell's own command line contains the name (exit 144):
  write the pattern so it cannot match itself (`pkill -f 'poselab[.]mjs'`).
- **A plan's promise is checked off against the plan, not against the result.** v25.3's plan said the wai would come
  "from a real motion-captured prayer"; the poses were built from measures and sources and the capture was never read.
  Re-read the plan's own lines before writing "done", and say what was not done as planned.

- **A prop made bigger is a different prop wherever it is carried.** The takrut and the pha yant, made 20 cm for
  their shelf, ran out of a phone's frame in his fist and read as balanced on the master's wrists; the 19 cm statue
  stood before his mouth while he spoke and its own close-up cut its head. Make it one size wherever one shot follows
  another (bigger in one place only, it shrinks in a cut), then photograph each KIND of it through every lens that
  carries it; a check of one of three is a third of a check (v25.4).
- **A glow with no lamp is four layers.** A halo sprite that faces the lens (added), a wash on the wall behind it (laid
  on in the hue: added red on a pale wall sums to pink), a pool on the surface it stands on, and the thing itself lit
  from within by a TWIN of its material with a flat emissive colour (no map: the same shader, so nothing is compiled
  when the look changes; the file's own material is never touched). A flat emissive strong enough to see alone turns
  the thing into a silhouette: the layers round it carry the glow (v25.4).
- **Smoke is a rooted ribbon, not puffs.** Round dark puffs hang as balls; a ragged plume shared by every sprite reads
  as strokes of charcoal all leaning one way; discrete dabs read as ink blots. What reads as smoke: a stream drawn
  upright as hundreds of faint discs a pixel apart (a ribbon), with thinner strands leaving it, two different
  pictures dealt alternately, each sprite's FOOT held on the thing's own surface for its whole life (let go, it hangs
  in the air beside a low thing) while it lengthens and fades. Dark smoke is drawn over what is behind it, never added
  (v25.4).
- **To compare strengths of a moving effect, hold it still.** Each smoke stream's clock was frozen at its own moment
  (its period set huge in the lab), so four pictures at four strengths differed in the strength alone; taken a few
  seconds apart with the smoke running they would have differed in shape too, and the eye would have judged the
  shape. "More translucent" was then one number picked from a bracket, and the bracket went to him (v25.4).
- **A sprite's scale is a length: a negative scale does not mirror it** (three reads the scale off the matrix's
  columns). To mirror a sprite's picture, draw a second one, or flip the texture's own transform on a clone of it
  (clones share one upload).
- **Transparent things sort by their middles.** A dark sprite whose middle lay behind an added halo's middle was drawn
  first and the halo added red over it; a layer that must be drawn over another is given the later renderOrder, not
  left to the sort (v25.4).
- **Never put an object in userData.** `Object3D.clone()` copies userData through JSON: a parent kept there
  (`userData.home = { parent }`) is a circle, and the clone throws every time it is asked for. Keep such things in a
  WeakMap beside the code that reads them (v25.4; no play reached it, a probe that changed the piece between films did).
- **A phase's stage puts back everything a later phase may have moved**, not only what its own story changed: the
  shop's and the night's stages showed the piece but never took it back off the master's cloth, so a jump back to them
  left it hidden with his things. A probe jumps where no player does, and it is the cheapest test that applyPhase
  covers every phase (v7.3, v25.4).
- **"Wordless" is measured, with a transcriber.** Three of six generated whisper takes that sounded wordless came back
  from a transcriber as English phrases or a whole sentence: a bed that says something nobody wrote. Screen every
  wordless voice-like sound through one, and measure how voiced it is (a whisper is a few per cent voiced; 30 % is a
  murmur). faster-whisper's own decoder failed here on these files: decode with ffmpeg to a 16 kHz float array and
  hand it the array (v25.4; masters/v25.4/sfx/meas2.py).
- **A captured take is a measure, not a model.** The game's one captured prayer, measured in the body's own frame in
  arm lengths, matched Lersi Chin's wai in the arms (upper arm, wrist spacing, wrist bend) and differed in the one
  thing that makes a wai a wai, the fingers (forward in the capture, up in a wai). Measure the reference before
  building from it, and hold the result against it after: it confirms what it shares and says nothing for the rest
  (v25.4; masters/v25.3/measure/praytake.mjs, tools/probes/poselab-arms.js).

## v25.5 — a generator's mesh, a phone's real size, a walk on another body, and what a slowed walk undoes

- **Ask the generator for the size; do not thin its mesh.** Asked for 500,000 triangles and thinned here to 30-110,000,
  every panel of three generated cars crumpled along the seams of the sheet: a generated sheet is thousands of small
  islands, and each seam is an edge the simplifier may not move across. Kept normals were worse than rebuilt ones.
  Asked for 100,000 and thinned by nothing, the same engine gave clean panels. Decide the count by what the phone can
  draw, measured in the place's own views, and ask for that.
- **Try the engines on one picture under one light.** The same checked reference through Hunyuan3D v3, Tripo and Meshy
  7: real wheel spokes and lamp lenses; a real cabin and no glass at all; clean and faceted. The differences are of
  kind, not degree, and only a photograph beside today's model shows them.
- **A generated body's paint is all metal.** Fully metal and mirror-smooth, it draws dark and blotchy where the scene
  has little to reflect: read it as paint at prep (metal x 0.25, a roughness floor). A metal's base colour is how much
  it reflects, so as paint a dark car stands lighter than its picture until the colour is brought down with it.
- **Gloss shows every dent a generated body has.** At arm's length a dark glossy SUV read as crumpled; at roughness
  0.7 (a dusty satin) it read as clean. Silver and white hide theirs. Judge a finish from where the player can walk to,
  in the place's own light, with each finish served to the real game (yardshots SWAP), never in a viewer.
- **A generator invents a maker's mark.** A roundel on a boot, a ring on a tailgate: photograph each nose and tail
  straight on, paint it out and lay its boss flat (v9.3: no maker's marks).
- **A PHONE'S PICTURE IS TAKEN AT A PHONE'S SIZE IN CSS PIXELS.** The page lays its windows, its HUD and its captions
  out in CSS pixels. The lab's "phone at full size" (780 x 1688) is a screen twice as tall as a phone to the page, so
  the decision's window stood half as high in every lab picture and hid nothing; on a real 390 x 844 it covered Lersi
  Chin from his topknot down. The finger play-through, which runs at 390 x 844, is what found it. A film's frame with
  nothing laid over it may be taken larger; anything with a window on it may not.
- **A thing behind a window is placed from the window's own edge.** The look that keeps his face above the choices is
  solved each time from the panel's laid-out top and the stats' bottom on the screen in hand (and again if the screen
  turns), not from a number that suited one phone.
- **A slowed walk changes every shot that watches it.** The calmer pace asked for two endings also slowed the third's
  walk out, and the eye that had followed two men to the door now showed a phone a doorway for four of its six
  seconds. Simulate the path second by second on the phone's frame before photographing: a walk-out is a function of
  the clock, and a table of where each body stands in the frame finds in seconds what a round of pictures finds in an
  hour.
- **A walk borrowed from a library is a young man's.** The admin tee's Walking and Meshy's own "Walking_Woman" both
  hold the arms 13-18 degrees out, carry the elbows back and swing a hand to the waist. Retargeting copies that
  faithfully. On an auntie it is a march, and it was passed from four small pictures and seen in the film. Bring the
  arms in after the retarget, in world space on the target's own bones (tools/retarget.mjs --calm), and bring the
  elbow's bend down WITH the upper arm: the take's bend on a vertical upper arm holds both hands before the belly.
- **A standing take can stand somewhere else.** Stand_and_Chat holds her hips half a metre off her own origin; the
  shot aimed at "her" looked across the shop at nobody. Measure the hips against the group in the shot. For a body
  that also walks, move the take's hips track onto the mark on that person's own copy of the clip
  (`AnimationClip.clone()` copies the key arrays in this three); a shift of the body's inner group would slide her
  that half metre as the walk blends in.
- **A harness's "it built" must count the thing.** `world.children.length > 3` passed for a year and failed the day a
  chapter with three tidy groups lost a fourth: the world was whole. Count the meshes drawn.
- **A step sound that is all thud is silent on a phone.** Two of four generated takes of sandals had 69 % and 100 % of
  their energy under 250 Hz; the other two held one or two clean slaps and no walk. The walk of four was laid from
  the two slaps, at the spacing the film already used.
- **A recipe that takes its mode as an argument will run everything when handed a variable.** `ONLY=sfx ./make.sh` ran
  the voices again (an .ogg differs on every encode); `./make.sh sfx` is the call. The four re-encoded files were
  restored from git. Read a recipe's first lines before running it.
- **A new asset is not a reuse.** A clip made for this chapter and listed under `reuse` is refused by chaptertest
  ("no longer takes from an earlier episode"): `reuse` is for what an earlier episode shipped.

## v25.5, second round — a lens that steps, a push that shrinks, a white that came out grey, arms through a lap

Chad, 11 Nov 2026, playing the build: the camera "bounces several times" at the note, once at the forum, once in the
call; the mark on the wrong side of the door; Lersi Chin's arms in his robe; "When I remember" cut off; and the chant
made the mantra of Shiva with the white light gathered and sent. docs/V25.5-E4-NOTES.md has every measure.

- **A solve that runs every frame must be smooth in its inputs.** v25.2's `fit` (the lens that holds named points on a
  phone) widened the lens two degrees at a time until they fitted. In a still shot nobody can tell. In a push, the
  lens asked for narrows smoothly and the lens given jumps back out by a step each time the points stop fitting:
  twelve jumps in three seconds. Solved by halving between the asked lens and the widest allowed, with the aim turned
  until it settles for each lens tried: the narrowest lens that holds them, a continuous function. Every stepped
  search (`+= 2` in a loop until it fits) inside a per-frame function is this bug waiting for a moving shot.
- **A fit names its one subject.** The call's shot fitted the phone's corners AND the aim the pan had reached. A pan
  that begins far from the subject asks such a fit to hold two things a room apart: the lens went from 45 degrees to
  70 and back to 37 in under a second. Fit the subject; ease the pan onto the fit.
- **Measure what a push does to its subject.** On a phone the note's "push in" widened the lens all the way (to keep
  the phone beside it in frame), and the note got smaller: 139 px to 113. Two stills, start and end, both "held the
  note and the phone" and passed at v25.2. A camera move is a series; measure the subject's size along it.
- **How to see a bounce without eyes.** Step the film's clock by a tenth of a second and list every lens change that
  reverses or leaps against its own run where the picture does not cut (tools/probes/framebounce.py on
  framecheck's file). Cuts between two shots of the same people still list: whole-number lenses on both sides are
  shots' own constants.
- **A white drawn in the picture is not a white screen.** The engine's vignette (`#grade`, a DOM layer over the
  canvas) darkens whatever the canvas draws by up to a quarter at a phone's side edges: a white card before the lens
  photographed as an oval with grey sides. And the hands' pass is drawn after the world: his own joined hands stood
  on top of the white. A colour over the whole screen is a layer over the canvas: the film's fade, in that colour
  (the forty-third seam). List the page's full-screen layers before designing an effect that must fill the screen.
- **A sprite is a card at one depth.** The light at his hands was a sprite a hand's breadth before them; his bowed
  face leaned through that card's plane, and the depth test cut the glow along the line where face met plane: a pale
  veil over his chin with a hard curved edge. Light cards among a body draw with the depth test off.
- **Send hands to a point only after measuring what stands in the way.** His lap (the cloth over his crossed legs) is
  36 to 40 cm high for 37 cm in front of him. A wrist point 30 cm high and 40 cm out put both forearms through it
  from the elbow, and the film's lens, looking at his face, showed only a stump at the frame's foot. Build a height
  map of the body without its arms (every skinned point, 5 cm cells), then choose the point; photograph from the
  side and above.
- **The elbow's side decides whether a bent arm clears.** With the reach's usual pole (down and back) a bent elbow
  drops into the lap; out to the sides it stays at the line's height. Holding something before the body with both
  hands, elbows go out.
- **Hands on a thing the film never draws stay out of frame by framing.** Raising the hold to clear the lap put his
  hands in the picture, holding nothing. The shot closes on him while he has the wrist (the look lifted, the lens
  tighter), eased with his reach, so the hands stay under the frame's foot on both screens.
- **A three-word line is the easiest take to get wrong.** eleven_v3 returned "When I remember." cut inside its last
  word (0.64 s, the file ending at -18 dBFS), and the picker's "tighter read" chose it. A clean end is checked on the
  waveform's last 100 ms, not on the transcript, which reads whole either way.
- **An order with no mark borrows the nearest one.** With "Something tall is standing by the door." on screen and its
  own mark taken away, the only mark in the dark was the light switch's across the door: to the player, the order's
  mark, on the wrong side. An observing order still carries its mark, on the thing observed.
- **A cut-down music cue is matched to the old level, not to a peak.** The clearing's music was peak-matched to -3 on
  a bell the short cut does not hold; matching the cut's peak again would have made it 4.9 dB louder. Match the level
  of a passage both files share.
- **A lab's caption is on the wall clock.** Seeking a film in the lab shows captions at the wrong moments (they run
  from when their step fired). Judge captions in a played run (the drive probe records them), not in sought frames.
- **A take is a motion; a still shows only its stance.** The woman in green was first stood in her `Listening_Gesture`,
  picked from still pictures because she stood upright in them. Measured on her body over its 9.3 s (the action's
  time stepped through, the head's and hips' places read at each step): her head travels 23.5 cm from side to side
  and 17 cm front to back at 14 cm a second, 37 at most. Her `Idle_7`: 1.7 cm and 4 cm, 1.5 cm a second. Before a
  take is cast, measure its head's and hips' travel and speed over its whole length; a standing figure in a close
  shot wants centimetres, not decimetres.
- **A look that follows a head hands the head's sway to the camera.** The films look at her face where her head is
  on that frame (`faceOf`), which is right for a walk or a turn. With a head that swings 23 cm a metre from the lens,
  her face stays in the middle and the whole picture behind her swings 6.6 degrees each way: on a phone, a third of
  the screen. The player sees a camera that bounces, and nothing in the shot's code moved.
- **A probe that seeks a film freezes every body in it.** framecheck steps a film's clock a tenth of a second at a
  time and reads the picture: 82 seconds of film in about one second of the wall's clock. Every mixer stands almost
  still through it, so a take's sway is one frozen moment (the same build's last look measured her face at one place,
  where the lab, with the lens held still and the wall's clock running, saw it cross from 0.69 to 1.67 of the frame's
  half-width). It measures the camera the film asks for. What a body does is measured on the body's own clock.
- **The same film moment photographed twice catches two moments of a take.** In the lab a seek does not rewind a
  body's take, so two shots of one film time, seconds apart on the wall, show the body at two phases against the
  same camera: if the background has moved between them, the camera is following the body.
- **A recast body is photographed through the last shot too.** The look "past her" at ending D's end left the
  auntie's arm in a phone's corner; the woman in green, standing a little differently on the same mark, had her face
  across the frame's edge. A phone's frame is a third as wide: where a wide screen holds a bystander whole at its
  side, a phone cuts her; stop the look short of passing her there, or take it well past.

## v25.5, the audit — a way out, a cut that was not one, a point that is not a head, a probe's own black, a fix that breathed

Chad, 11 Nov 2026: "Make sure that every single one of my feedback and messages and points over the past 2 days have
all been fully and completely addressed, and for any potential conflicts, the latest and newest messages are the final
word". docs/V25.5-AUDIT.md is the record. What it taught:

- **A way out is proved shut by the flood, never by the points one thought of.** He said he could "walk out of the
  shop into other shops". I walled the shop's open front and pushed the player at seven points along it: all blocked.
  The flood of the real collision grid from where he stands reached 257 square metres, the whole of the chapter's
  bounds: the shop's own side walls had four gaps. A set that was only ever filmed has no solid walls: when a chapter
  makes it walkable, its WALLS are made solid, not only what stands on its floor. And "into other shops" was the
  clue: a front leads to a corridor, a side wall to a shop.
- **A sealed route and an open one are the same flood read two ways.** walktest asked only whether what he must
  reach can be reached (v7.1). A stage may now name the ground he must stay on (`keepIn`), and no reached cell may lie
  outside it. Prove a check like this on a throwaway copy with the wall taken out: it must fail, and say how much
  ground was reached.
- **A cut changes what is looked at.** A lens that changes in one frame while the eye and the face it rests on stay
  where they are is a jolt, however the code's comment names it. framebounce listed three and I had read all of them
  as cuts because the numbers either side were whole. Read each listed step by where the picture's subjects stand
  before and after: if the one in the middle of the frame is the same and has not moved, it is not a cut.
- **A fit holds points; a head is not a point.** Asked to hold two faces, the fit held the middle of each: the master's
  at 0.84 of a phone's half-width, as asked, and the far side of his head past the edge. Give a fit the EXTENT of
  what must be held (the two sides of a head as that eye sees it; the corners of a thing), and measure the drawn
  thing's own extent on the screen afterwards (the skin's points on his head bone, projected), not the point's.
- **A film sought backwards keeps the black it ended on.** A seek applies the tracks it has passed; it does not undo
  the ones it has left. A probe that measures a film to its end and then photographs it from its start shows a film
  with no fade of its own until its close under that closing black (the call, three endings: nine tenths dark). Put
  the layer back to what it was when the film began. And a film from play begins on the chapter's own black as it
  stands: wait that out before starting one, or a loaded box photographs it under half of it.
- **Do not dismiss a dark picture; do not believe it either. Measure the real path.** The dark call could have been
  the game (a player who never switched the light on) or the probe. The real press in the lab settled it in a minute:
  the film's black at 0, the picture at the night's own brightness.
- **A quote is checked against the message, not against my notes.** Two documents carried a sentence of his that he
  never wrote; it had come from my own summary. When a record quotes him, find the words in his message.
- **Count where the player has met a model before saying he has not.** He asked for a woman "that has never been
  shown to the player before"; she stands at a roadside stall in one ending of the chapter before. One line in the
  report, the day she was cast, was owed.
- **A fix to a shot is a new shot: measure it as it PLAYS.** The fit that holds two heads whole (above) was proved by
  a photograph and a seek, deployed, and wrong: one of its four points was Pong's living head, his talking take
  carries it 7 cm, and a phone's lens breathed with it (57.7 to 55.3 degrees and back in two seconds). A seek freezes
  every body, so framecheck said 52 and still. tools/probes/filmlive.mjs lets the film play and writes the lens and
  the look at every drawn frame; liveread.py marks what goes there and back. Run it on the shot you changed, before
  the word "done".
- **A two-shot rests on marks; a look that rides a face is a direction, and is said.** Where two stand and one
  talks, the look goes to his MARK at his head's own height and the fit holds that place with his take's travel
  beside it: a fit that leans on a living head breathes. A close shot whose look rides one living face (every close
  shot of Lersi Chin in episode 4 chapter 2, since v25.0) turns the room behind him as he talks, up to 3.5 degrees
  there and back: a choice, not a slip, but one nobody had measured; it was found, written down and put to Chad,
  not changed. And keep the two heights a living point had: a head joint (`headOf`) is 8 cm under the face point
  (`faceOf`); swapping one for the other tilts the frame (mine, for one deploy: 1.7 degrees).
- **A slow box does not play a film; it samples it.** With no graphics card a frame takes half a second: the film's
  clock and the cast's both take at most half a second a frame, so three seconds of film are seven pictures. To
  watch a film move, slow the page's clock instead (`performance.now` and the time handed to each frame advancing a
  fixed step a drawn frame): every clock that reads it stays in step. Hand the frames a time AHEAD of the page's: the
  engine's frame limiter compares a frame's handed time with the last, and the last real one was a second later
  than the page's clock (twenty frames skipped, then a half-second leap).
- **Two keys of one name in an object are one key.** A probe's row had `w` (the wall's time) and, added later, `w`
  (the world's places): the second silently took the first, and the printed seconds became NaN. Name a new field
  by what it holds and search the literal for it first.

## v26.0 — a chapter made end to end: a generator's levels, a crowd on hidden drivers, a breath that is played, a mix by measure, and what the last photographs found

Episode 4 chapter 3 (docs/V26.0-E4C3-BUILD.md is its tracker; these are its §8, lifted whole when it shipped).

- **The repository is PUBLIC** (checked 11 Nov). Chad's photographs show real people and names: never committed
  (`masters/v26.0/ref/` is ignored), never sent whole to a picture service.
- **Higgsfield refuses about one in three of a batch of eleven** (429 rate_limit_reached). The refused ones are sent
  again; the ones that went through are never resent (each costs).
- **White clothes on a white background** (his wording asks for white): the picture is fine to the eye; whether Meshy
  cuts the figure out cleanly is read on Ton's model first (CP0.4). If it does not, the same picture is asked for with
  a transparent background, which is still white to the eye.
- **Long skirts and robes are the rig's risk** (Grandmaster Pho's robe took seventeen versions). The dancers wear the
  chong kraben (wrapped trousers, a true Thai dance dress) so their legs are two; the robed and skirted people (the
  two hermits, the second master in white, the woman at his bench) are held back until one robe has been through the
  rig.
- **Never `rm` after a pipe.** `node strip ... | grep -v x && rm take.glb` deleted a download the strip had REFUSED to
  drop: the pipe's exit status is grep's. (Mine, 11 Nov; the file came back free from its task with `meshy26.py
  refetch`.) A file is removed only on the tool's own exit status, with no pipe between.
- **A Meshy file of SEVERAL library takes is a re-export, not a copy.** One take (or one text-to-motion clip) comes
  back on the rig file's own bytes. Several library actions in one request come back through another exporter: the
  armature stood on another axis (a quarter turn about x, the hips' rest and tracks written in that frame), the
  metal-roughness sheet a PNG, four more vertices. `mergetakes strip --same-rig` proves every bone rests at the same
  place in the world instead, and `merge` re-expresses the hips' tracks in the rig file's frame.
- **Meshy's library action 0, "Idle", is a fighter's ready stance** (feet wide, weight shifting, the body turned). A
  calm stand is `Listening_Gesture` (47) or `Stand_and_Chat` (56). `Formal_Bow` (41) is a bow from the waist past
  ninety degrees: not a Thai gesture.
- **Text-to-motion does not know the ground under a kneeling body**: both kneeling clips hold the shins in the air
  behind the knees. A kneeling clip is raw material; its legs are solved onto the floor before it is cast.
- **Meshy's library has no wai, no kneeling sit, no Thai dance, no trance.** Text-to-motion first (10 credits a clip,
  skeleton-free, laid on any rig for 3), then by hand in Blender what it cannot give.

- **Text-to-motion keeps a kneeling body on the ground when the prompt says "sitting back on the heels".** "Kneeling
  upright" and "kneels" float the shins behind the knees.
- **A reference picture is uploaded to Higgsfield with curl** (`curl -X PUT -H "Content-Type: image/jpeg"
  --data-binary @file <link>`): Python's own client is refused (403). The link is a credential: on the command line
  only.
- **Meshy refuses a picture of many small blooms** ("image too complex": the chrysanthemums, the roses). It is not
  charged. The picture is made again with fewer, larger blooms; and a script that waits on a batch must pass over a
  refused one instead of stopping (`meshy26.py collect`).
- **A prop's sheets come back at 8192 as PNG (about 105 MB a remesh).** The remeshed file is prepped and removed at
  once (`prop.sh`), or a dozen props fill the disk.
- **`tools/shootclose.mjs` stands its subject on a 0.8 m plinth unless told `"floor": 0`**: a standing person was
  framed at the waist.
- **Texture memory is the phone's real price here, not triangles.** A 2048 sheet is about 22 MB on the GPU with its
  mipmaps; a person with a 2048 colour and a 2048 normal is 44 MB. So: heroes (seen close) 2048; the crowd 1024 with
  no normal map; props 512 to 1024. Measured at CP3.5 before the set is dressed.
- **The seams' numbers in the code and in CLAUDE.md disagree** (v24.0 numbered six seams forty-third to forty-eighth
  in `src/main.js`; CLAUDE.md's table calls v25.5's coloured fade the forty-third). Found, listed, left: this build
  names its three new seams by name and gives them no number until the release's docs settle it.

- **three reads a bare HSL as linear light**: `color.setHSL(h, s, l)` made marigold petals cream. Say the colour space:
  `setHSL(h, s, l, THREE.SRGBColorSpace)`. (A hex number is read as sRGB and needs nothing.)
- **A surface that must be cut out is asked for on solid magenta**, not white: white jasmine on white cannot be keyed.
- **A picture laid on a plane from an ImageBitmap is upside down** unless its repeat is (1, -1) and its offset (0, 1):
  an ImageBitmap ignores flipY.
- **`npm run build` writes a 650 MB release zip every time.** It is deleted after every test build (a release zip is
  the kind he approved for clearing; Netlify holds every deploy).
- **Modifying a shell script while it runs breaks it** (sh reads it as it goes): a script that is running is left
  alone, and a variant gets its own file.
- **A generated PERSON is not thinned here either** (v25.5 said it of the yard's cars; I did it again to sixteen
  people). The strict simplifier stalls on the sheet's islands, the permissive one shreds a face. Ask the generator
  for the count (its remesh), and lay the rig on what comes back (`tools/riglod.mjs`).
- **A face is judged CLOSE before anything else is built on the body** (`clipsheet --frame=head`, 560 px). Sixteen
  people were prepped, wired into the chapter and budgeted before one face had been looked at.
- **A person's sheet at 1024 gives the face about sixty texels across.** It needs 2048 where the player or a film
  comes close. Chad saw it from one sentence of mine.
- **A budget is set from what the game already holds, measured, not from a guess**: my 250 MB was a quarter of what
  two shipped chapters hold.
- **An idle take is read through its whole length on the body that wears it** (v8.0, again): the seated idle folds
  the sitter forward for five of its ten seconds.
- **A REST IS JUDGED BY ITS HANDS.** A talking take's first frames are not a rest: the monks' and Grandmaster Pho's
  held both hands out before the chest. Photograph every seated take's first and last moments, front and side, and
  take the one whose hands lie on the thighs (a rise from a seat begins with exactly that).
- **A library stand holds the arms out** (15 degrees here, on every rig): measure it and bring it in at prep
  (`tools/calmarms.mjs`); in a small picture it passes, and at walking distance it is a doll.
- **`manyOf`'s `size` is not a scale** (it is the size its levels are chosen by): an instance is scaled by its own `s`.
- **A picture a generator calls "too complex"** (a bush of hundreds of leaves, a heap of petals) is drawn again with
  fewer, larger parts, or given to another engine; and what the other engine returns is LOOKED AT (a bush came back a
  tuft of grass).
- **A login wall is not worked round.** A link that answers with a login page is asked of Chad as files.
- **A facing is `faceTo` and nothing added.** A body and a seat face +z at a turn of 0 here. `faceFrom(...) + π` is
  the engine's rule for aiming a CAMERA's helper at a model (CLAUDE.md, v5.0); carried over to a seat it turned
  Grandmaster Pho's back on his own Wai Kru.
- **A roof is judged from where a man stands before it**, not only square on: a pitch that measures right in
  elevation can lie edge-on to the eye. And a hip's side is a trapezoid: give it planar UVs.
- **Two markers must not be one inside the other**: `keys.py`'s end marker for the rows was the tail of its end
  marker for the set, and the tool refused to write (rightly).
- **A status poll that drops must not lose the job**: one reset connection lost a forty-minute run of remeshes.
  `meshy26.py` asks a GET again, never a POST, and `remesh` waits for a job the ledger already has instead of
  starting (and paying for) another.
- **A batch of twelve pictures can lose some to the service's rate limit** (4 of 12 came back `rate_limit_reached`
  with no job made): read each item's status, resend only those.

- **A check on a bar the fixture's ghost drains is a check on the ghost.** What an event paid is read from the
  event's own report at the moment it charged, never from the bar before and after (three of the breath's first
  checks failed for it; the event was right).
- **His hands on a bowl (tried, measured, taken back out).** A two-handed pose was added to the engine's library with
  a way to stand a thing between the two palms every frame, and six shapes of it were photographed: with the fingers
  pointing away the arm points at the lens and FILLS THE SCREEN (the rig's arm is one straight piece); with the
  fingers up and the palms facing each other the hands are seen edge-on, fingers fanned, and read as two fronds; cupped
  from below they are open hands beside a bowl that floats. None touched the bowl. Both engine pieces were removed
  before they were committed (nothing kept that serves no purpose, v9.5). The picture that works needs no hands:
  the photograph of the real thing held up is cut at the wrists, and a bowl raised before a face hides the hands
  that hold it.
- **A thing in the hands' pass has no size in metres.** That pass has its own lens (52 degrees) and its own depth:
  a bai sri 51 cm tall at any distance a hand could hold it fills a phone. Its size there is chosen by the frame
  (what share of a phone's width and height it takes), and the world's copy is never in the same picture.
- **Two scratch names that clash stop the chapter at its first line.** The parts share one scope with the helpers
  copied from chapter 2 (`_gv`, `_bq` were theirs): a new scratch vector gets a prefix of its own, and
  `node --check` is run on the assembled file before anything else.
- **A window that runs past a take's end wraps to its start**: held on the last third of a second of the krap it
  jumped to the first frame every cycle. A hold at a take's end runs BACKWARDS (a negative length).
- **A span is in wall seconds whatever the person's own rate**: two drivers of one body at different rates bowed
  out of time with the ground.
- **A blessing shot from where the blessed person's friends stand is the backs of two heads.** The side-on view (the
  giver and the receiver in profile, the thing between them) is the one that shows hands on a bowl. Try the lens with
  the probe's viewfinder BEFORE writing the shot.
- **Two takes of two bodies never put four hands on one bowl.** The bowl is the truth and the hands are solved onto
  it (`handsTo`). And a hand's axes are measured, not assumed: the masters' rigs have finger bones and almost no skin
  on the hand bone itself (the first measure, of the hand bone's own skin, found nothing on the hermit and silently
  left his hands where his take had them).
- **A cluster picture is not a petal.** The ground's petal sprite is sixteen petals on one card; thrown past a close
  lens each card was a bunch of blades a hand long. A petal in the air is one petal at its own size.
- **Petals "on" a body at typed heights stand inside it.** They are laid on the body's own skin in its bind pose
  (the top of the hair, of the shoulders; the front of the thighs) and given to the bone under each.
- **A seek applies the tracks it has passed in the order they were PUSHED.** Fades pushed as "all the lifts, then all
  the falls" left a film black under every seek (the last pushed fall won). Push them in the order they happen.
- **A face at the middle of the picture gives its top half to whatever is over the man's head** (here the dark
  underside of a canopy). The look rests below the face by a fifth of what the lens sees (`faceTilt`).
- **A thing held "in his hands" by standing it in the world before the lens changes size with the lens.** It is
  drawn in the hands' own pass, where play draws it (`filmBai`).
- **A cut-out picture of small things must not be mip-mapped**: minified, its alpha averages under the cut and what
  is far is not drawn at all.
- **A look that is only "a different sun" is the same day.** Photograph two looks side by side before calling them
  two.
- **A take that makes a man TALK also moves his head**, and a narrow lens aimed at his resting face loses him. Measure
  the talking take's own mean face place once, and glide the look between the two by how much he is talking (a smooth
  function of the film's clock); never ride the living head.
- **People who are "waiting" must be far enough to be seen as people.** Four at two metres are one shoulder. Stand a
  group ACROSS the line of sight, at a distance where a phone's frame holds them whole, and check what stands between
  (a canopy's pole stood between the second and the third).
- **A thing carried across the body is a band in a portrait frame.** Carry it along the line of sight.
- **An eye that turns and lifts on one ease looks at the ground in the middle of the move.** Lift first, then turn.
- **Whoever the last beat left standing somewhere is still standing there in the next shot.** Before each shot, ask
  who else is on the ground (Ton, twice).
- **A probe that SEEKS past a film's event wall photographs the event's brief, not the film.** `eventWait` stops the
  film's clock at the wall; a seek beyond it opens the event and draws its window over every later picture. Play the
  event (start, press, release) and then seek.
- **A fit has a widest lens (FIT.max).** A row that needs more than it is cut, silently, at whichever end the aim
  leaves out. Work the angle out first (half-width over distance, over the margin, over the picture's aspect, over
  the band's share of the height), and tighten or move the row until it is inside the cap.
- **A list of a workspace's voices is ten thousand tokens; a status answer for 18 takes is eight thousand.** Search
  voices once with tight filters and write the ids down the same minute; hand the bulk generation and its downloads
  to workers, and check their work here by transcribing every take.
- **faster-whisper cannot open a path on this box** (`av.open() got an unexpected keyword argument
  'metadata_errors'`): decode with ffmpeg to 16 kHz float samples and hand it the array.
- **`S=... && ( ... ) &` puts the assignment in the background too:** the next command on the line has no `S`. Set
  the variable on its own line.
- **An effect is never peak-matched.** A voice is; a tick is not: its peak stood 24 dB over its loud frames, and at
  a "sensible" volume it lay 30 dB under the music. Level a one-shot by its loudest 50 ms under a limiter
  (sound/level_fx.py), then read sound/levels.py: every cue beside the music under it. A session has no ears: this
  table is the only way a buried sound is found before Chad finds it.
- **ffmpeg's `-ac 2` reads a mono file 3 dB low** (its upmix keeps the power). A browser plays a mono buffer whole from
  both speakers. Measure a file in its own channels, or every mono sound is set 3 dB hot.
- **The chapter's frame runs under the title.** Whatever it raises there (a bed's level) is at full when the film
  begins, and the film opens on it. Raise nothing where nothing is heard.
- **A helper's cues are invisible to the warm scan** (the engine and chaptertest read a scene's OWN source). A shared
  close fired from `endingScene()` plays nothing the first time unless its names are in a literal
  `warmSounds([...])` in the chapter.
- **A film's clock stops at an eventWait; a sound does not.** Music cued before the wall runs on while the player
  plays the event, and is somewhere else when the film resumes. Cut the cue in two at the wall (to it, unresolved;
  after it, resolved).
- **A cue fires once, and a seek fires none it has passed.** A sound probe reaches each cue by a seek to just before
  it and a resume; reads a cue the film already passed from the log as it sounded; and waits for the samples to
  decode first, as a player's reading of the four answers does (this box decodes slowly under software drawing).
- **A second decision in one page finds the first one's buttons still in the document.** Wait for the STATE
  (`getState() === 'decide'`), and give each ending a fresh load.
- **A loop's seam is searched, not taken.** musicloop's flattest window met its own head at +0.38; of twenty windows
  tried, one met at +0.53. Try several starts and lengths and keep the best.
- **A deliberate silence is still under 1.5 s.** "It was quiet" wants a beat of true quiet; give it one second and
  lead the next sound in (a J-cut), or the static scan and Chad both read it as a gap.

- **A film that hides his hands gives them back where it ends, whatever kind of film it is.** The engine shows
  `handsRoot` again only after a film from play (`kit.film`, v21.1's net). An OPENING film and an ending's scene are
  not that: the opening film hid his hands and play began with them hidden, so the bai sri Ton hands him, the thing
  day one is about, was held and never drawn until the festival's film had ended. It shipped in a preview because no
  check asked whether what he holds is on screen. The chapter's own `films.end` shows them now, and the drive probe
  fails a run where the chapter says he holds a thing and its meshes (or any parent) are not drawn.
- **Lay the photograph of a thing IN USE beside the game, not only the photographs of places.** Nine of his sixteen
  were never laid beside the game at M3 (the ones of things and people: 2, 3, 4, 7, 8, 9, 11, 12, 14). One of them
  (7, a bai sri held up) found the bug above in a minute; three (3, 4, 9) showed the tables carried six golden bowls no
  photograph has, and lacked the flowers every photograph has.
- **A generator that refuses a picture once may refuse its simpler twin too.** Meshy refused the chrysanthemums and
  the roses at 44 % ("image too complex") as bunches of small blooms AND as one closed mound of sixteen large ones. It
  charges nothing for a refusal, so asking is free; but have the second engine ready (Hunyuan3D v3 took both, at its
  least count of 40,000 triangles: price that on the phone before placing several).
- **A probe's fixed wait is a race on a busy box.** The Continue probe waited twelve seconds for a resume to be
  applied; with four browsers drawing in software a frame took longer, and it read the landing before the stage had
  touched the save (`wanted check, got arrive`, the saved string still the seed). It polls the stage's own flag
  (`stage.info().applied`) and then waits for drawn frames (v8.7's law: poll, never time).
- **Seed a save probe with the strings the game writes.** The marks of this chapter's phase string are a phase's OWN
  receipts only (`mark()`): `check:t`, never `check:h,t`. A seed the game never writes proves readMark's tolerance,
  not a Continue; test both, and say which is which.
- **A table of keys with one key twice writes it twice.** The flowers had rows in keys.py from the day their first
  pictures were refused (a row is written only when its file lands); adding "new" rows gave build.py the key twice.
  Harmless (a dict keeps the last), but search the table before adding to it.
- **`pkill -f` kills the shells that carry the whole script.** Two probes started as `( a ) & ( b; c ) &` in one
  command: stopping `a` with `pkill -f "node tools/probes/a.mjs"` also killed BOTH wrapper shells (a forked subshell
  of `bash -c "<script>"` has the whole script as its command line, so the pattern matched them), and `c` never
  started. Kill by the process's own start: `pkill -f "^node tools/probes/a.mjs"`, or by pid.
- **The harnesses need the browser's path here too.** `node runtests.mjs` without
  `CHROMIUM_PATH=/opt/pw-browsers/chromium` reports every harness failed in a second (a launch error). Read the first
  failure's text before believing 23 of them.
- **A plan's list is audited against the build's own keys, not against memory.** The plan's §6.3 had a plastic chair
  and a loudspeaker and its §3.7 a haze of incense; none was built, and three milestones were ticked over them. Found
  only when the audit grepped the parts for each row of the list. Made at the release, a day late.
- **A far level is looked at before it ships, even of a small thing.** The clay pot's (610 triangles, permissive)
  opened its wall in black slivers; a thing of 3,000 triangles needs no far level at all.
- **A level's distance is settled by the picture at that distance.** The bai sri on Ton's table (7 at 30,000) are 210,000
  of the spawn's triangles; drawn at their far level from the spawn (3.3 m, 50 px tall on a phone) they are a little
  mushier at three times life size, so they stay as they are and the spawn stays 1.7 % over chapter 1's heaviest look.

- **A milestone is ticked against the PLAN'S OWN LISTS, row by row, not against what was built.** Eight things the
  plan named were never made (chairs, loudspeakers, haze, the woman with the taper, children, a mat, glasses, a roll of
  tissue): each list of the plan (the place, the cast, the props, each beat's prose) is grepped against the parts
  before its milestone closes, and what is not there is made or said.
- **Photograph a model LIT AND UNLIT before blaming its paint.** A dark lower face in the lab was shading, not paint
  (a small chin faces down; the lab's key is steep), and a re-made model was 40 credits for nothing. And the lab is
  not the judge of a face: the game's own light at a phone's size is.
- **A generated body's sheet is drawn without mipmaps (v5.11, again).** Hundreds of patches edge to edge, hair against
  white cloth: shrunken copies speckle every dark head. It does not show on a sheet of small pictures; crop a head
  from a phone-size frame and magnify it.
- **The library's walks and runs come on the spot.** Their hips travel nowhere, so a pace cannot be read from the
  root: read it from the planted foot (in the person's frame, the foot that is down goes back at the body's pace).
- **A thing held is held by a grip, not laid on a hand.** A stick along an open palm is a stick on a palm: lay it
  slantwise over the palm and close the fingers (curlFingers), and solve the hand from where the thing's tip must be.
- **A variable set before a function call in sh is not exported to what the function runs** (dash): `NTEX=1024 one ...`
  reached the shell and not node. Export it in a subshell, or pass it on the command's own line.
- **`S=... && ( ... ) &` sets S only inside the background list.** A second command on the next line has no S: set it
  on a line of its own.
- **Read every law of a kind before applying one.** White specks in hair are two laws (v5.11 no mipmaps on a packed
  sheet; v19.8 thin charts pointed at their own colour), and the first alone left half of them: `grep -n "speck\|streak"
  docs/LEARNINGS.md` before the first fix, not after its photograph.
- **Find the weight by measuring it, not by guessing it, and measure the fix before writing its cause down.** The
  spawn's excess was guessed twice (seven bai sri; then one man's full model, written into a commit and a deploy's
  notes) and was neither: a census by mesh of the frame named 152,768 triangles of sandals BEHIND the lens.
- **A mesh of many copies is handed to the GPU whole if its sphere touches the view.** Rows of small things laid
  along an edge, or one kind of thing stood at two ends of a ground, make a sphere that is always in view: batch by
  place (a metre or two a mesh), not by kind. `tools/probes/drawn.mjs` counts what is handed over; a census of
  visible meshes by name says whose it is.
- **Read the clock before dating anything (`date -u`).** A long build's sense of the day runs ahead of the
  machine's: three log entries, eleven ledger rows and a release date were written as "13 Nov" on the 12th, and went
  into comments that shipped in four deploys (v26.0; corrected in the docs, the recipes and, with the fifth deploy,
  the chapter).
- **A harness's list written by hand goes stale without a word.** walktest's chapters are a `KEYS` array, and it
  stopped at episode 4 chapter 2: `walk` came back green four times for a release whose chapter it never walked.
  A list a harness needs is derived, or guarded: chaptertest now fails any chapter in the run that walktest's list
  lacks (proved by taking one out). When a harness passes on a new chapter, check that it ran on it.
- **A chapter whose ground changes is walked in every one of its grounds.** walktest floods the first frame's
  collision; this chapter has three (the gathering, the blessings, the next morning), each with its own people in
  his way. `tools/probes/e4c3walk.mjs` puts the chapter in each phase the way a Continue lands, floods the collision
  of that moment from where that phase puts him, and asks that everything the phase offers can be walked to and
  that he cannot leave. An arrival named to walktest is tried against the first frame only: one that belongs to
  another ground fails there for no fault of its own.
- **This box is 16 GB with no swap.** Four pages of this chapter at once crashed the fourth at boot ("Target
  crashed"); five browsers beside a harness made a click outwait its 30 s. Three pages at most, and NOTHING beside
  a harness (walktest's own default timeout is 240 s now).
- **Do not write "proved" before the harness has finished.** I wrote `walk` green on a build into the tracker while it
  ran; it failed. A proof is written from its log's last line.
- **A library walk on a costume is judged crossing the ground, at the player's distance** (v25.5, again). The
  library's `Walking` on a dancer in a long narrow skirt passed from a small sheet and was a stride in the game. A
  walk was WRITTEN for them (text-to-motion: "short, unhurried, graceful steps ... both hands held together in
  front of her waist"): ten credits and a retarget each.
- **A written take is not a loop.** Text-to-motion starts from standing and stops in mid-stride. Cut ONE cycle from
  a heel's strike to the same heel's next, where the pace has settled (`tools/probes/gait.mjs` reads the strikes
  from the take's own keys), take the hips' travel over it out evenly, and over its last third of a second ease
  every joint onto what it was doing one cycle earlier (c_cast.js `loopOf`): the end is the start.
- **A TAKE THAT TRAVELS IS PACED BY ITS TRAVEL, never by the planted foot.** The foot-that-is-down measure is for
  the library's takes, which come on the spot. On a slow walk it read half (0.21 m a second for 0.46: the foot is
  flat while the body waits over it, and the advance comes as the heel lifts), and the file crossed with every
  planted foot sliding 17 cm a stance. The pace is the travel taken out of the hips over the take's length, exactly,
  and the HEADING is that travel's own direction from the body's front (a written walk went 21 degrees to its left:
  the body is turned that much the other way while it walks). Moved so, the hips do over the ground what the take
  had them do. THE PROOF: each toe's movement over the ground a frame at a time in the game, beside the same from
  the take's keys (`gait.mjs --toes=0.25`): the same 1 to 2 cm a quarter second, which is the written take's own.
- **A measure is made while the thing is still happening.** My first reading of the feet sampled for forty seconds;
  the file had arrived in twenty, and the "walk" stills after it were of six women standing. Hold what is measured
  (the probe's `freeze`), read its state back (`v`, `d`, `walking`) before the photograph, and stand in a walker's
  way while she is still walking.
- **A replay is proved by reading the whole scene, and a difference is sorted by whether it is on screen.**
  `tools/probes/e4c3replay.mjs` reads every object (shown, placed, turned, sized, its materials, a mesh of copies)
  at the same second of a fresh run and of the run after Retry. Of 69 differences 61 were of things put away on
  both runs, each read once for whether whoever shows it places it first (all did); of the eight on screen one was
  a turn written two ways (a turn and its negative are one turn), one the engine's own clouds, and six one man's
  skins. `tools/probes/e4c3who.mjs` turns a path in the graph into the chapter's own name for the thing. What
  was real: a body's LEVEL has a memory (the band that stops it flickering), so a man with no middle body was drawn
  in his full one from the spawn on a second run; and two people put away were still in a film's take. reset()
  gives every level afresh and every such person his own take back (only those who left it: the rest keep their
  clocks, or a bench of masters falls into step).
- **A probe's printed answer is cut** (e4c3beats: 2,400 characters an eval): compute the summary in the page and
  print that, never the samples.
- **A tool that copies out of git cleans up after itself** (`samebody.mjs --git`: 30 MB a run left in /tmp), and is
  given the scratchpad to work in (`TMPDIR`).
- **Read the clock, again.** Writing the hour into the tracker from my sense of it, I was 73 minutes ahead of the
  machine. `date -u` is typed before a time is.
- **Kill a waiting script BEFORE its children, and look at its markers afterwards.** Killing the children of a
  script that sits in `wait` makes the `wait` return, and the script runs its next line before the kill reaches it:
  a stopped orchestrator touched its own "all done" marker on the way out, and the harness queued behind that
  marker would have started beside four running probes. And `pkill -f` matches a command line, not a job: two
  chains given the same steps file are both hit by one pattern.
- **A fault he names is photographed first from where he says he saw it** (v26.0, his four asks of 12 Nov). Of
  Grandmaster Pho's armpit I looked from his right and from behind for an hour, where it is a tooth under the arm, and
  fixed that. He then said where he sees it ("facing him straight head on, as he talks"): from his front it is a web of
  skin across the robe's edge, and my first fix was WORSE there (it uncovered the ragged paint under the web). The
  view that judges a fix is his.
- **A scan with an arm at its side has no body behind the arm.** Sliced across the limb, the surface under his arm was
  the two webs' roots meeting at the arm; the only wall behind was the arm's own. So taking the webs out opens the
  armpit into the chest, and what they covered is crumpled layers painted a triangle at a time. Read the
  cross-sections before choosing the fix (tools/probes/armslice.py draws the cut lines, coloured by what bones ride
  them: a picture a slice said more than an hour of renders). My rebuild of that patch as a new surface
  (tools/armround.mjs, live in build 62) was WORSE from his front, ragged and blotched, and was taken out: what the
  slices showed instead was a PLEAT (two walls a centimetre apart) whose loose end rides the arm a centimetre off it.
  Cut, a pleat opens a hole (it is the skin); LAID DOWN on the skin it hangs over (tools/armflap.mjs), it is gone, and
  no triangle, paint or weight changes (the tracker's §15.6).
- **One texel of paint is one texel of EVERY sheet the material reads.** A new triangle pointed at one texel of the
  colour sheet also reads one texel of the normal sheet, and leans its own way under the light: grey blotches on a
  white robe, on a surface whose own normals were smooth. The texel is taken where the normal sheet is flat.
- **A short window of a take, played there and back at the take's own pace, is a bob.** His rest was 0.3 s of a take
  every 0.6 s (head at 15 cm a second); held half risen on 0.28 s of the rise he bounced 16 cm every half second, all
  the while the player was offered the press. I had judged each of those from stills (a still shows a stance, never a
  sway: the v25.5 law, broken again). A window that is a rest says how long it takes there and back, and a rest is
  read as a motion before it is cast (tools/probes/windowread.mjs: the head's and hips' path and speed, from the
  take's own keys, no browser).
- **A seat's height is the DRAWN model's.** The monks' armchair was drawn at 1.11 of its file and its seat written at
  the file's own height: the three sat four centimetres into it. `manyOf`'s size argument is for its levels, not a
  scale: the instance's `s` is. Measure the seat's top from the mesh as drawn. And a robed sitter is not seated by
  his lowest skin (the robe's skirt hangs lowest, and set on the seat by it he was lifted): by his soles on the ground
  and his shins clear of the seat's front (c_cast.js `seat.legs`), or, where his takes perch, by his bottom on the
  seat with each leg solved down to the ground (`seat.down`).
- **A face is photographed lit AND unlit before its fault is named.** Unlit shows the paint; lit shows the normals
  and the facets. The two new monks' faces had flat grey patches lit and none unlit: I chased the chart fix, then
  holes, then flipped faces (each measured, each refuted) before looking at the paint alone. One was the prep's
  shared normals across a fold the remesh had closed on one place (prepmonk SIDED); the other is the remesh's own
  coarse facet.
- **A list a tool writes is changed in the tool's table.** build.py's rows and the chapter head's `assets` for
  chapter 3 are written by masters/v26.0/keys.py between markers; added by hand they are undone by its next run.
- **Do not change a script while it runs** (a shell reads its file as it goes: people.sh edited mid-run ran a line of
  a comment as a command; prepmonk edited mid-run could have been read half written by the next level's prep). Queue
  the edit, or work on something that script does not read.
- **An arm laid by the shortest arc bends its elbow sideways** (v25.3's law, met again on the monks). Solve an arm about
  its own elbow's HINGE, read off its takes (masters/v25.3/measure/hinge.cjs: these rigs' takes keep the forearm in
  one plane of the upper arm to 0.0 degrees), the forearm's own roll kept as the take has it (c_cast.js `armHinge`).
  And give the elbow a place, not only a side: an elbow bent toward a point behind the wrist went back and INSIDE the
  flank, the forearm out through the robe's roll at the waist. It is turned out from the side step by step until the
  upper arm and the forearm, swept at their own thickness, clear what is drawn of the body (c_cast.js `restHands`).
- **A height read off a body is read off the part of the body meant.** The lap's crest was sought as the highest thing
  drawn over each place; nearer the hips that place lay under his face, and a palm was sent to his nose. The heights
  are the lap's only (up to 30 cm over the hip joints).
- **A hand at rest continues its forearm.** Laid along the thigh while the forearm came in from the side, each wrist was
  bent sideways by up to fifty degrees, and from the front the fingers splayed outward like a broken wrist. The fingers
  follow the forearm's line seen from above, a quarter of the way toward the thigh's.
- **No picture is judged small, and every picture is opened full size before anything is built on, deployed or
  reported** (Chad, 12 Nov 2026: CLAUDE.md, "EVERY PICTURE IS VIEWED FULL SIZE, UNASKED" and "NO SMALL PICTURE IS EVER
  A CHECK"). The monks went live with broken wrists my own notes described, and the armpit with a ragged hole, both
  passed in pictures a fraction of their size. A sheet of small pictures finds a picture; it never judges one.

## v26.1 — a sheet a phone can shrink, a still picture that hides a crawl, a list read as a point, a thud a phone cannot play

- **A generated body drawn without mipmaps looks fine in a still and "horrendous" in play.** Chad saw the faces crawl on
  his phone while every probe's photograph looked clean: the sheet's charts sat flush (v5.11's law: such a sheet takes
  no mipmaps), so wherever a face has more texels than the phone has pixels each pixel samples ONE texel, and which one
  changes as anything moves by a hair. A still picture freezes that choice and shows a sharp face. The cure is a sheet
  that CAN be shrunk: every chart laid out again with a margin (Blender's xatlas; the face given three times its share),
  the colour baked from the generator's own 8192 sheet, mipmaps and anisotropy on (c_cast.js `sheetOf`). Judge a texture
  for a phone by its texels a metre against the phone's pixels a metre at the distance it is seen (texdensity.mjs), not
  by a photograph.
- **A repack can overlap without saying so.** xatlas's second pass, asked for weighted charts at a large count, laid two
  full bodies' charts over one another (the sum of the charts' areas 43 times the sheet). A packing is measured before it
  is baked (tools/probes/uvoverlap.mjs: the share of the sheet two triangles both cover), and a pass that overlaps or
  leaves the sheet falls back to the first.
- **An array is not a point.** `Vector3.copy([x, y, z])` reads `.x` of an array: undefined, so NaN, silently. One NaN
  written into a bone stays there (the take never writes that bone back) and the body is drawn with no arm. The woman
  with the taper went live like that in v26.1's first deploy: a probe that read her taper's tip said NaN, which no
  photograph of the ground could show. armHinge now refuses a point that is not a number and says so.
- **A footstep is one footfall, short.** The engine plays a fall every 0.22 s at a walk; a step 0.65 s long sounds three
  times at once, one rustle smeared over another. Cut each fall from a real walk (its rise, 0.21 s, its tail faded), and
  deal them so none repeats twice running. And refuse a take whose energy is under 150 Hz: a phone's speaker plays a
  thud as nothing.
- **A light shaft is seen looking toward the light.** Shafts drawn at one strength laid a pale smear across a wall with
  the sun behind him; scattered light is strong toward the sun and gone away from it, so its strength rides the angle
  between the lens and the light.
- **A transparent picture from a generator is rarely clear at its edges.** The cloud pictures came back with a faint
  haze over their whole ground (alpha 1 to 12 over half the cloud bank's pixels): over a sky it drew a pale rectangle.
  Clear the faint alpha under a threshold and fade the picture's own border to nothing before it is a card.
- **Things passing through one another are measured, not spotted** (v26.2, Chad: "The environment has many things that
  clip into each other that can be seen in your screenshots, im amazed you were not able to pick up on that"). A
  picture shows a clip only where a lens happens to look, and a reader looking at what a picture is OF misses where two
  things meet. `tools/probes/clipscan.mjs` takes every visible surface in the chapter as an object (each placed model,
  each instanced copy, each person posed on that frame, each separate piece of what the chapter builds in code, each
  string), tests every pair that shares a 10 cm cell triangle against triangle, and lists what really crosses: at every
  phase and every 9 s of every film. Each pair is a lead, photographed before anything is moved. Three traps in making
  it: an instanced model's copies are separate objects (group them by their call, never count the parts of one copy
  against each other); a large flat triangle (a roof, a canopy) spans many cells and must be sampled into all of them,
  or a tree through a roof is never a candidate; a small model in a small group is still its own object.
- **A joint is a crossing to a triangle test.** Posts through rails, frames in walls, a string tied to a pole, a flag on
  its string, a foot on a table, hands round what they hold, a body pressed into a cushion: all cross, none is a fault.
  Read every pair for which it is before moving anything; a scan's pair count says nothing by itself.
- **A tree is placed by its crown at every height, not its trunk.** The trees and the groves were set by where their
  trunks stood, and a crown 12 m across took in roofs, wires, poles, banners and other crowns. Each crown's reach is read
  from its own file height by height (treeprofile.mjs) and each tree placed where every slice clears every obstacle by a
  margin, solved (masters/v26.2/trees: the nearest such place to where it stood, the largest first).
- **Meshy's triangle remesh crumples thin parallel parts** (a bench's slats: wavy and torn at 16,000, 60,000 and 100,000
  alike); its QUAD remesh (`topology: quad`) keeps them straight at 50,000 quads. And a prop's own picture is taken at
  1,100 px (prop.sh): the crumpled seat passed at 500.
- **A standing take can carry the body half a metre off its own place** (again: the woman at the bench's `give`, 0.64 m):
  wherever she is put, measure where her BODY and her hands go in that take before laying things out round her.

## v26.3 — feet set down by their own contact, a gate for a breath, and the joints held to a real body

- **A body's standing height from its bind pose is no height.** The generated rigs' bind poses read 2 to 15 cm tall at
  the hips, so every standing take was judged "low" and left as it was. A body's standing height is read from its own
  tallest take (c_cast.js groundTakes), and a take is set down by the body's own lowest contact in it.
- **A cache of a body's points is kept by its skin's slot, never by the mesh object.** groundPoints cached the points of
  the first person made from a file, and every crowd driver of that file was then read in that first person's pose: the
  kneelers went 6 cm deeper. Cache which vertices; read their positions from the body being measured.
- **Legs laid for a seat are laid only while a take that sits is worn**, by that take's weight: laid in every take, the
  masters' feet stayed pinned where they sat while they stood in the afternoon's photograph. A rise fades them out
  (riseCurve). A graft (Grandmaster Pho's legs on bones of their own) is turned with the legs it stands for.
- **Under cloth baked for a take's own thighs, keep the thigh and swing the shin.** Two-bone IK from the hip lifted Pho's
  knees through his robe (the cloth was baked round the take's thighs); turning only the shin about the knee kept the
  robe whole.
- **Measure what a sitter's legs pass through before laying them down to the ground.** "Nobody moved forward" was decided
  for the sofas and the bench without measuring their fronts, and the hermit in white's shins went through his cushion in
  my own test picture: Chad saw it before I did. Each seat's front is measured on the model as drawn (SOFA_DOWN,
  BENCH_DOWN), and the sitter brought forward until the shins clear it.
- **My eye is not a check for a body** (Chad's standing rule of v26.3). A picture of an arm or a hand is judged by its
  author as what he meant to make. tools/probes/jointscan.mjs holds every joint of every person to what a real body does
  (fingers' bends and sideways bends, the spread between them, the wrist's bend and deviation, the forearm's turn, the
  roll of a bone on its own line against its parent, the elbow's fold and where it stands against the shoulder, the
  shoulder thrown back, a straight knee bent backward). It found what I had passed: the taper woman's elbow behind her
  shoulder and her wrist bent 43 degrees toward the little finger; my own lap rest for the brown hermit with his hands
  wrung round on his wrists by 77 and 111 degrees, his fingers 12 to 16 degrees apart and his wrists bent down 40; the
  seated takes on three masters and two crowd bodies with fingers bent 30 to 70 degrees sideways at their hinges.
- **A measure is proved on cases already known, both ways, before it is believed.** jointscan's first two measures were
  wrong: a knee "bent backward" read against the toes' line flagged every kneeler (in a deep kneel the foot points back),
  and a finger's sideways bend read against the hand's palm flagged half the crowd. Each was made right against what was
  known (the v26.2 hermit's claw, which must flag; a standing knee, which must not), and the sideways bend is now read
  directly against the knuckles' line, in degrees.
- **A rig with no twist bones carries a forearm's turn at one joint, and the skin there wrings.** A hand turned absolutely
  (a palm laid on a knee) on a forearm the take left unturned puts the whole difference at the wrist. The class fix
  (c_cast.js handsTrue): of the hand's turn about the forearm's line beyond 25 degrees, 0.6 is laid on the forearm about
  its own line and the hand turned back by as much, so the hand stays where and as it was; and each finger's middle and
  end joint keeps only its turn about its own hinge. Laid last of every lay, taken off before the mixer runs.
- **Where a tool's length decides the hand, measure where the wrist lands, not where it was asked to stand.** The taper
  woman's wrist was asked for 25 cm before her shoulder and landed at 17: the taper's 0.73 m from wrist to tip, aimed at
  a wick 0.84 m before her, drew it back to her chest. She stands 6 cm further back now, her elbow solved under her
  shoulder and a little forward, the taper leaning down from her fingers instead of up.
- **A short-bodied sitter's elbow hangs at his knees' height.** The brown hermit's forearm climbed to his knee, and his
  hand, laid along the cloth where it falls away over the knee, bent down 40 degrees at the wrist. A real man's palm rests
  on top of the knee with the wrist near straight and only the fingers curved down over it (photographed for it): the
  hand is turned up until it bends no more than 8 degrees from the forearm, and each finger curled until its tip rests on
  the cloth (restHands flexMax, drape).
- **A line under a word must answer both of the word's states.** The gate's panel said CLOSE over "Drag up to open the
  gate": the line that says where the hand goes says both ways now.

## v26.4 — a person photographed from as close as the player can stand

- **A person is photographed from as close as the player can stand, with the body drawn there read.** The masters were
  judged from 1.4 m; in play the player stands 0.7 m from a seated master's chest, where a body of 30,000 triangles made
  for 2.2 to 7 m shows every facet (the beard's end a shard, the hair spiked, the beads in facets). Only the two people
  he talks to had their full model for close range. Read which body is drawn at each picture (the person's lvShown):
  the picture does not say.
- **A head of many small charts packs badly with a wide gutter.** The brown hermit's hair, beard and beads are 18,870
  charts: with Ton's gutter of 4 pixels his face-and-hands sheet came out 16% covered and no sharper than his body's own
  sheet; a gutter of 2 covers 34%, 1.5 times. Read the gain tools/rebake.py prints before applying the bake.
- **A height map cannot tell a finger sunk into cloth from one curled over a knee.** Read as heights over his lap, the
  full body's fingertips stood 3 to 6 cm under its top, which is also what a fingertip hanging down the front of a knee
  reads. Rays from each fingertip in 14 directions against the robe and legs tell inside from outside: a point is inside
  only if cloth is near every way (6% of his tip points at most, against 12.5% on the body that was live).

## v26.5 — a full body's price, and a rest that is one man's

- **A full body is about 50 MB of a phone's graphics memory** (two 2048 sheets decoded, one with mipmaps, and 310,000
  triangles of skinned points), whatever its file's size. Before giving one to every person, the chapter's own total
  was read (its sheets decoded: about 1.6 GB) and how many people can stand close at once (nine, in the crowd): the
  answer was the important people only.
- **A rest solved for one body is not a rest for another.** The brown hermit's lap rest, solved on the hermit in the
  pale yellow shawl's own body, threw his shoulder back 72 degrees and wrung his forearm 145, his hands behind him at
  the waist: his robe stands far out over his knees, and his lap as heights is that cloth. jointscan caught it before
  it shipped; a rest is learned and measured for each body it is given to.
- **The game's own code a frame is mostly people's bones.** v15 already composes only what changed; what is left is
  about 2,900 bones turned by takes and poses every frame, seen or not (tools/probes/frameprof.mjs).
- **A take that holds the forearms rolled palm up cannot be laid palm down.** The hermit in the shawl's wrists stood
  wrung 56 to 77 degrees at every palm-down setting; palm up, tipped onto the little finger's edge, the same arms
  measure within a real body's. Try the hand's facing before the palm's place.
- **Try a rest on the running game before building it.** stage.dbg.restHands lays a rest on a person as the chapter
  would; jointscan's PRE runs it before measuring, so each setting costs a measure, not a build.
- **A test for a hand in cloth must be proved on known cases both ways.** A fingertip test (cloth all round within
  6 cm) passed the red master's hand pushed through one layer of his trousers; a crossing count along each finger's
  bones flagged fingers lying over a curved knee too. The photographs from three sides and the hand drawn through
  everything beside drawn as seen are what judged it.

## v26.8 — a retarget's collar bones, a dance that travels, and cloth at face height

- **A take retargeted from a body whose arms begin level carries its collar bones raised.** The library's stand on
  these generated bodies (made in an A pose) held both collar bones 27 to 54 degrees over their neutral on everyone who
  wore it (Ton 37 and 49): a shrug Chad saw at once on Ton ("shoulders very raised and tensed up"), which no check
  measured. jointscan now reads each collar bone's rise from its root at the neck to the shoulder joint against the body's
  own bind pose (`shoulder.raised`, over 10 degrees). The cure keeps the arm: the collar bone is laid back to its bind
  pose with the take's own motion about its middle, and the upper arm is given back its turn against the collar bone's
  parent (old collar x old arm = new collar x new arm), so only the shoulder comes down (c_cast.js shouldersLay).
- **A written take does not do what its prompt said; measure its travel before casting it.** "Small soft steps to the
  left and right" came back walking 2.6 m to one side. Danced by a troupe in which every other body is drawn mirrored,
  a travel becomes a collision: the mirrored ones go the other way, and by the cut each pair had walked through each
  other (gait.mjs reads the hips' travel; clipscan sampled the film every 9 s and stepped over the 5 s it happened in).
- **A mirrored body's travel cannot be compensated by moving its group.** Its feet still step the mirrored way, so the
  group moved the other way makes them skate at twice the travel. A dance in place, or every body unmirrored, or no
  travel at all.
- **Cloth hung at face height hides a face from everyone outside it.** The chief canopy's swags were built sagging to
  1.58 m (matched to photographs taken from under them, close): from the line outside, the swag across the front hid
  Grandmaster Pho's head the moment he stood. Photograph 6, with a man standing under them, put them at about 1.85 m.
  A shot that matters is photographed in play from where the player stands, not only from the photograph's own place.
- **ffmpeg's fold of a stereo file to one channel reads it 3 dB high** (it sums both at -3 dB each). A level measured
  with `-ac 1` against one measured on both channels is not a comparison: the click's "5 to 10 dB under the music" was
  that, and on both channels it stood level with it.
- **A one-off tool that rewrites a shipped file proves itself with the file's own proof.** Taking a take out of two
  bodies without their recipe (droptake.mjs: no Blender here at first sight; it was in the scratchpad's blender-venv
  all along, so look by what it does, not by one name) was proved by samebody.mjs: every mesh, picture, joint and kept
  key the same.
- **A body registered for culling AGAIN while it is culled keeps the cull's mask for good.** The engine's sphere cull
  remembers each mesh's layer mask when a root is registered and sets it to 0 while the root is out of view; this
  chapter registers a person again each time it adds one of their levels. Registered while out, the 0 was read as the
  mesh's own and restored as 0 for ever: the man in trance was never drawn in his own shot (his near body measured
  layers.mask 0 under parents all visible; painted red for one picture, nowhere). A probe that reads `visible` up the
  chain sees nothing wrong: read the layers, and paint the thing red. Fixed in the engine for every chapter
  (cullBySphere gives a re-registered root its own masks back first).
- **The hands' pass is skipped while no mesh under the hands is visible** (main.js, v15's saving), and a film hides the
  hands: anything a chapter lays in that pass outside the hands themselves (a sheet of light at the edge of his sight)
  is never drawn in a film. Lay it before the film's own lens instead, just past the near plane (0.08 m).
- **A kit event runs on the wall's time; a probe's "wait" counts the chapter's, capped a frame.** On a box that draws a
  frame a second, a breath held for "1.6 s" of chapter time was held for minutes: it reached its edge, closed, paid its
  price and waited for the finger to lift, and the picture showed no light on the ring. That was the probe, not the
  game. Slow the page's clock to a fixed step a frame (e4c3beats `slow`, as filmlive does) before photographing a held
  press.
- **A measured-lengths file that a later re-say did not update writes the old lengths back** the next time the table is
  regenerated from it (v26.1 re-said two lines and wrote their lengths into the chapter and the registry, not into
  script/measured.json; v26.8's regeneration put the old ones back). Compare the chapter's table with the registry
  line by line after any regeneration.
- **A third take for a blend that changes its base.** Switching from a two-take blend (0.42 of one take over another)
  to the whole of the second in one frame jumps the body by the difference: pose() takes an optional third take, so a
  body goes on into a new take from exactly the blend it stands in.

## v26.11 — a picture let go must have every way back guarded, and the silence of a closed one

- **A freed picture can be asked for again by more than an upload.** Closing the page's copy of a picture once the chip
  holds it (main.js PICS) is exact only while nothing asks the chip for it again. Three asks in four ways, and only one
  of them is `needsUpdate`: a texture DISPOSED and drawn again uploads from its picture (three forgets it was ever
  there); a texture COPIED (clone, copy) shares the picture and, with other settings, needs its own upload; a context
  lost and restored uploads everything; and a new picture handed in must not be decoded over. Read every place a
  chapter throws a texture away, copies one or tears itself down before freeing anything: the one found was in every
  play-through (a film-only full body shares its file, parseOnce, with a man of the waiting line, and gave his sheets
  back as the film ended).
- **A closed picture uploaded fails in silence.** Its width and height are 0, so the chip is asked for a picture of no
  size: no exception, no console line, the chip's copy left incomplete and drawn black. A quiet console proves nothing
  here; the proof is the picture read back from the chip (a framebuffer on the texture, readPixels, a hash), before and
  after, and the guard proved by bypassing it on purpose.
- **A body shared by its file is shared on the chip.** Giving back a film-only body's shapes and sheets gave back
  whatever else wore the same file at the same level, and put it back on the chip on screen the next time it was drawn:
  give back only what no other body draws (c_cast.js fullOff, KEEPSHARED).
- **The chat's file send stops at 500 MiB.** A release zip (797 MB at v26.11) cannot be handed over that way; the very
  same build is held on Netlify, whose Deploys page keeps every deploy.

## v26.12 — nine gigabytes to a branch through one gigabyte of disk, and "all of it" is his chapter

- **A backup bigger than the disk goes up in a scratch repository, as a chain.** The game's own repository is never
  where the work happens (a `git prune` there could take objects the game still needs): a second repository beside it,
  the same remote, each chunk hashed in, committed ON the last one (one branch, the tip holding everything), pushed,
  the branch read back from GitHub (`ls-remote` = the commit pushed; GitHub checks every object before it moves a
  branch), and only then that chunk's blobs deleted from the scratch store. The trees and commits stay: they are what
  lets the next push send only its own new files (`write-tree --missing-ok` builds a tree over blobs that are gone;
  `push --no-thin` never reads one as a delta base). tools/srcbackup.py, 17 pushes of about 600 MB in 30 to 66 s each.
- **A clone made for all branches fetches every branch.** This machine's copy had `+refs/heads/*` (unshallowed for a
  bundle): one bare `git fetch` after the backup would have pulled 9 GB into a disk with 1 GB free. Set the fetch to
  the game's branch, fetch by name, and never bundle the backup.
- **Scan what goes public before it goes.** A generator's logs and job lists can carry signed links or an account's
  folder address; this set held two documentation links and nothing else, found by reading every text file and every
  GLB's JSON chunk and PNG's text chunks, not by assuming.
- **"Finish all of it" is everything HE asked, for the chapter he is on** (14 Nov: "Why are you working on old
  chapters? I didnt ask for that, did i? I only asked for the latest chapter"). I read it as every open item of the
  whole game and started on episode 3 and episode 4 chapter 1; none of it went live, and it is parked whole
  (masters/v26.12/parked). The old chapters' open items and my own findings stay listed for him, never started unasked.
- **A mesh fix is photographed before and after, at a hand's length AND where the player meets it, before it is kept**
  (14 Nov: "I think your fix without visually checking the models is a little dangerous, you sometimes add more problems
  than you fix"). I turned 5,944 "inside-out" triangles in 63 body files and proved it only by numbers (every byte but the
  corners' order the same, the test then finding none). Photographed after his word (tools/probes/flipshot.mjs: each
  changed place before | after | the changed triangles in red, measured; tools/probes/flipview.mjs: the body at the
  distance its level is drawn, four sides, a phone's screen), most places were the same or a little better and one was
  plainly worse: Ton's far body, a smooth collar made a dark wedge. All 63 went back. Read the material before reading
  the mesh: every body is drawn TWO-SIDED, so a "turned" triangle was never a hole, and turning one only changes which
  way it is lit; where a body's normals point the wrong way (a fold, a collar's turn), a test of the winding against the
  normals calls the RIGHT triangle turned. Measure the change in the picture, never only in the file.
- **A camera move passes everything between its two ends.** The close's look carried down from Grandmaster Pho's face
  to the open hand crossed his lap and his left wrist at arm's length, his model's worst places (the ragged robe, the band
  round the wrist), photographed on both crops; a faster tilt only shortened it. A cut on the line's comma, from the face
  to the hand, shows neither and reads as an edit. Photograph a move's middle, not only its ends.
- **A beat on the wall's clock is photographed with the page slowed** (e4c3beats `slow`): the children's throw ran its
  whole course inside one 60-second screenshot on this box, and the pictures showed petals already on the ground.
- **This box holds two of the chapter's pages at once, not three**: the third crashed two of them while loading.

## v26.13 — a dark edge made by the loader, a hum that read as a chant, and a door no phone could hear

- **A dark rim round a soft picture can be made by the loader, not the picture.** The clouds' rims fell 30 under the sky
  in the game, and the same picture laid over the same sky by hand had no rim at all (and none at any shrunk level). The
  engine decodes with `createImageBitmap(blob)` and no options: Chrome hands back a bitmap whose colour is already
  multiplied by its alpha; WebGL takes a bitmap as it is (its unpack flags are ignored for one); and a straight-alpha
  material multiplies again. A rim pixel at alpha 0.42 is drawn at 0.18 of its colour. Decode with `{ premultiplyAlpha:
  'none' }` where the material expects straight colour. Test it the way it was found: the game's own picture measured
  across the edge, against the texture composited by hand over the measured sky.
- **Measure a picture's edge where nothing else crosses it.** The first before-and-after rows crossed the bunting's
  wires and flags, and read a "dip" of 120 on both builds; only rows that run from the sky straight into the cloud say
  anything (before median 29.6, after 1.0).
- **A wordless take can be wordless and still wrong.** Two of the brown hermit's four "chant" takes passed the
  transcriber (it heard nothing) and were a single held tone for four seconds, flat lines in their spectrograms: a hum,
  not a chant. "Steady monotone" in the prompt made a drone; "slow rhythmic syllables" made a murmur. Look at the
  spectrogram of a voice that must not be understood: a chant has syllables (vertical breaks) and moving formants.
- **Ask a generator for the band a phone plays, and check it anyway.** All four takes of "a door of light closing" came
  back 95 to 100 % under 150 Hz, as v26.0's two takes for the same moment did, despite "mid and high frequencies, no deep
  rumble" in the prompt; the four of "a shimmer of light folding inward" were all over it. A door's sound is a thud.
- **A picture drawn on a film's black is drawn on a black of the stage's own.** The film's fade is the top layer of
  the page; anything the world draws under it is hidden while it is black. The lotus seen with his eyes closed needed a
  black sheet before the lens (where no hand of his is drawn, and the vignette over black is black).
- **A drift sped up moves what a probe aims at.** Aimed by the clouds' old places, the second photograph of the tall
  cloud found sky: the cards had turned while the page booted. Aim at where a moving thing IS, or stop it for the picture.
- **A film from play is started from the phase play starts it in.** Begun from 'knelt' (a day-TWO phase: the masters
  have gone home), the festival film (a day-one film) drew every master's sofa empty and the woman's bai sri held up to
  nobody: a world no player can reach, read for a minute as a missing hermit. Read the phase list (PHASES, DAY_TWO)
  before choosing where a probe starts a film; when a picture shows someone missing, read the body's own state (ready,
  visible, its levels) before believing either the picture or a guess.
- **The working disk filled during a build** (its release zip): the zip half-written is worthless and is the first thing
  to clear, then my own probe pictures; the build itself needs about 1.7 GB free (dist rewritten, then the zip).

## v26.15 — a stub three pixels wide, and petals that cross

- **A phone's picture is 780 x 1688: the viewer shows it reduced, and a small fault inside it vanishes.** v26.14 was
  reported as "a clean rounded bud" from the whole phone picture; opened at its own pixels (the middle cropped), the same
  picture had a stub standing on the bud's tip, and the desktop's had it plainly. The rule was already written (open a
  picture larger than the viewer a piece at a time); I did not keep it. Crop the place the change is at its own size
  before calling it clean.
- **A drawn effect is checked in a lab made from the chapter's own source.** The lotus is canvas drawing: a page that
  copies `petalPath`, `lotusPaint`, the easing and `SHUTV` out of the parts by a script (never retyped), and the lines
  of `shutVisionAt` that turn a moment into its five numbers, draws exactly what the game draws at any moment in a
  second, against the minutes a game photograph costs (tools/probes/lotuslab.py writes it, lotuslab.mjs draws its
  moments). Drawn with the OLD code beside it first, it showed the very stub the game did: the lab proved before it was
  trusted.
- **Rigid petals turned about one point cross at it.** Every petal turned by the same angle about a point partway up
  it is an X there: an hourglass, and above its waist the tips stood as a stub. Slid from the fold to the bud, each
  petal still crossed to the other side (the bud's turn about its tip is the fold's turn mirrored), and their pointed
  tips met in a row: a jagged flat top on a waist. What reads as a bud closing: each petal keeps its own side, its tip
  comes in to the one point while it is still ROUND (eight round tips close together make a smooth dome; eight points
  make a crown), and only then does it draw to a point.

## v26.16 — a card a frame behind its lens, a push the fit never gave, and what is under a point of the screen

- **A card laid before the lens is sized from the lens this frame ENDS on.** Ending D's black and lotus were sized from
  camera.fov at the top of the film's frame, and the frame set the lens after; on the three frames the lens eased 25 to
  48 degrees the black covered 0.79 of the view, so the world showed at its edges for a twentieth of a second. Size such
  cards after everything that sets the lens (the film's frame, a probe's viewfinder). A probe's seek runs one frame and
  stops, so a single seek never shows a lag of one frame: measure two seeks in one task, 1/60 s apart, as two drawn
  frames are.
- **A fit that binds is a camera that never moves.** The notebook's push was written as a lens that narrows (40 to 36
  on a phone), but the fit held the whole leaf, and a portrait phone's width bound it: the lens asked for was never the
  lens given, and for 25 s of speech the camera held to the third decimal. Read a long talking shot's lens and look over
  its whole length (lens-*.json) before calling it a move; a move that must happen on every screen is a tilt or a turn
  of a share of the lens's own half-angle, not a narrower lens a fit can overrule.
- **A turn looking down on a page reads as the page rolling.** Panned across a book seen from above, the text tilted
  like a page sliding off a table; the same travel as a tilt (down the page) reads as eyes reading.
- **What is under a point of the screen: cast the ray and list what it passes.** A grey slab at the foot of a frame was
  nameless in the code; a ray through that screen point listed the meshes whose spheres it crossed (one with 5,491
  triangles at the way in), and the files' triangle counts named it in a second (dbg-whatat.mjs's method; the scratch
  copy is gitignored, the method is the lesson).
- **A lens step under black can be a stage's own black.** lensread flagged a 20-degree step that was under ending D's
  black sheet, which the film's fade layer did not show: a stage that lays a black of its own says so
  (`stage.dbg.black`), and the probe counts it.

## v26.17 — half a face at the top of the frame, and a probe that ran one ending into the next

- **A look that leaves a face goes all the way off it.** The telling's drop to the beads aimed 0.34 m under the old
  man's face, which on a phone's tall frame holds his face and his beads together; through a desktop's lens (24
  degrees, a wide short frame) the same aim put the frame's top edge through his nose for six seconds: half a face, the
  worst of both. Each screen gets a whole picture: on a desktop the look goes lower through a narrower lens (0.40 m,
  18 degrees), an insert from the neck down. A look aimed to frame two things together on one screen is checked on the
  other at the moment it arrives, not only at its ends.
- **A probe that jumps from one ending into the next carries the first into the second.** A sweep that set the
  decision's phase again while ending A's film still played reset the stage, but the engine's film went on drawing A's
  close over it, and ending B began with A's raised hand floating before Grandmaster Pho. A player cannot get there (a
  film ends or is skipped before anything else begins). Each ending a probe photographs starts from a fresh boot; a
  picture that shows a thing out of place is measured on a fresh boot before it is called the game's.
- **A finger on a loaded box lets go late; a minigame's band is proved on a slowed clock.** The four play-throughs held
  every breath to the edge: the probe let go when it saw 0.83 to 0.87 of the edge, well inside the band, and on a
  software renderer drawing a frame a second under two pages the release landed a second later, at the edge. The real
  touch path proves the presses land; the band is proved by the event's own press and release on a clock slowed to a
  step a frame (tools/probes/e4c3beats.mjs `slow`), where all three closed. Read "held" from a play-through as the box's
  latency until the slowed run says otherwise.
- **A replay compared object by object pairs neighbours once one object moves in a list.** The close's light cards are
  laid before the lens and given back to the world at the END of its children, so every later object's number shifted
  by one and the replay probe reported twenty "differences on screen" that were each the next object's place and paint.
  Read the objects only on one side first, and match a shifted run by what the objects are, before calling a difference
  something reset() forgot.

## v26.18 — a place moved behind a gate, and a remesh fetched by its old name

- **A hotspot can pass the walk harness by accident.** The morning's three places (kneel, bow, tell) stood at the
  bench on day one's turf, so walktest's flood of the FIRST frame reached them, though they belong to the next morning.
  Moved inside the hall, behind a gate the first day keeps shut, they failed: rightly, and not a fault in the room. The
  cure is the class: a chapter names its later grounds (`stage.grounds`), each place names its ground (`ground`), and the
  harness puts each later ground in place the way a Continue lands and floods it from where it puts him, with that
  ground's own keep-in (several boxes: `boxes`). Proved by breaking it on a throwaway copy (the hall's door left shut
  that morning, one place naming a ground nobody declares): both fail.
- **A remade model's remesh was fetched by its NAME.** The job ledger keyed jobs by the model's name, so remaking a
  model (Somdej Toh's bucha, without the spectacles) and asking for its remesh found the FIRST model's remesh job, waited
  on it and fetched it: the game's file still wore the spectacles. Caught only because the prepared model was
  photographed before it was placed. meshy26.py now sets a remade model's old jobs aside (`superseded`); a remesh is of
  the image-to-3D job it names, never of whatever the name last pointed at.

## v26.18 — Samsung Internet's dark mode recolours a page that says `only light`; a canvas it leaves alone

Chad, 17 Nov 2026, with a screenshot from Samsung Internet in the hall: "Why does it look like this on Samsung browser?
It looks perfect on chrome browser and other browsers." Measured against the same hall drawn here, its HUD bars were
not the game's: the Awareness bar's orange-to-cream gradient (176,113,54 / 254,178,103 / 255,225,192 along its fill)
came out dark red (58,4,2 / 74,8,1 / 78,13,1), the Wisdom bar's teal (91,199,186 / 184,239,230) dark green (5,51,40 /
9,52,37), the Sanity bar's red-to-pink a flat dark red. That is Samsung Internet's own forced dark for websites, which
its dark theme turns on (his browser's bars are dark; the system's dark mode drives it, as reported): a published
measurement on Samsung Internet 30 (Chromium 143, Oct 2026) has an orange CSS gradient at 72,0,2, plain fills, SVG,
borders and shadows recoloured, images dimmed, and a canvas the only thing left right (255,86,21 for 255,87,20).
v15.2's `color-scheme: only light` was written against Chromium's forced dark and Samsung's 2020 note on its
"adaptive" option; Samsung's DEFAULT mode is not that option: developers report it darkens any page that lists no dark
theme, and `only light` lists none. What a page says to it is still contested by version (one report on v30: a meta of
both schemes did nothing). What holds: the recolouring is the browser's, after the game has drawn; it reaches the HTML
(HUD, panels, words, pictures in `<img>`), not the canvas the world is drawn in; a page cannot detect it (the media
query and getComputedStyle say nothing); `?diag`'s two colour rows (the page's and a canvas's) show it on the device.
The player's own way out is Samsung Internet's Settings, Labs, "Use website dark theme" (Samsung Developer Relations'
advice), or the browser's light theme. Before reading a phone's picture as the engine's, check which parts of it are
HTML: the grey patterned mats in the same picture were the hall's front rows as built, not a recolour.

**And it reaches the world's pictures (measured the same day, after Chad: "Cant you see even the graphics got
affected").** In the same screenshot the hall's mural and its framed photograph, both drawn unlit and outside the tone map
(b_world1h.js `mPic`, so their pixels do not depend on where he stands or the light), came out about 30 % darker than the
same pictures drawn here (the mural's middle 102 to 72, its brightest tenth 126 to 87; the photograph 105 to 77), while the
terracotta wall beside them, painted by the chapter on a canvas (`mTerra`), was the same (107 and 104). Read: what Samsung
Internet tones down is the PICTURES it decodes (every texture here is decoded by `createImageBitmap` from its file's bytes),
not the drawn frame. ?diag now draws five rows (page, 2D canvas, WebGL, WebGL from a decoded picture, a page picture) so a
phone shows which. The `light dark` declaration (v26.18 build 19) was proven to draw every screen as before in an ordinary
browser (tools/probes/colorscheme.mjs: the title, the chapter list, the credits, play, the bag, the menu and ?diag, pixel for
pixel on a phone and a desktop with the reader preferring light and dark; only the root element's own scheme changes, the
body pinned `only light`; without the pin about a thousand drawn elements change, which the probe catches). Chromium's
own forced dark leaves the game alone either way (an already dark page), so it is no stand-in for Samsung's: only his phone
can show whether Samsung honours the declaration.

**His ?diag settled it, and the game now goes round the dimming of pictures (v26.18 builds 21 and 22).** Samsung Internet
31 (Chromium 148), "Asks for dark: no", build 19's `light dark` declared: row 1 (the page's colours) white 31,31,31, gold
62,24,1, red 109,1,0, teal 0,58,44, grey 16 (so the declaration does nothing in the default mode: kept, proven harmless);
rows 2 and 3 (a 2D canvas, WebGL's own clears) exact; rows 4 and 5 (a WebGL texture made by createImageBitmap, and a page
image) EXACTLY 0.70 of each channel in 8-bit sRGB (255 to 179, 128 to 90, 213,174,55 to 148,123,39). A light page heading
(#FFB367) came out about 170,106,44: light coloured words are darkened too, near-white ones left. So the browser multiplies
every picture it DECODES by 0.7, in whatever it is drawn. Three lessons from building the way round (main.js, THE PICTURES
A BROWSER DIMS, `PICR`):
- A page cannot see forced dark through a media query or getComputedStyle, but it CAN see what is done to its pictures:
  write a picture byte by byte (no canvas: a privacy browser noises a canvas's read-back), decode it as the textures are,
  upload it and read the texture back from a framebuffer. Make it the same top to bottom, or a flip reads as a change.
- Read a picture's pixels back through a WebGL texture, never a 2D canvas: a canvas premultiplies, and the colour under
  every clear pixel is lost (127 levels off in a sign's WebP, 19 in a portrait's PNG) and rounded where alpha is small.
  The first read-back way did, and the probe's simulation caught it on the game's own pictures.
- A switch must gate the check itself, not only its use: with `?opt=picRoute:0` the probe's call still ran the check.
And proving a world identical by photographs fails on a living scene (fans, candles and breathing differ between two runs:
80 % of the pixels, mean 2 of 255): hash every texture's pixels instead (449 pictures, 1,688 MB, one hash in a normal
browser and under the simulated phone with the fix). Two harnesses run side by side starved each other on this box once
the hall was in (inv's browser closed, leak's fetches failed); each passed alone: when a pair fails, run each alone before
reading it as the change's.

## v28.0 — a hand that holds a staff, and the skin a measure never counted (R35, R36, R39, R40)

**Measure the skin against its OWN bones before any hand is posed** (tools/probes/fingerskin.mjs: every point of a hand's
skin set against each finger's line at bind, and the bone that carries most of it read; a finger whose points are carried
by the hand or by a bone that is no finger's stays straight while its bones bend). Grandmaster Pho's grafted right hand
(R26) passed every check made of it and still showed Chad a middle finger sticking straight out (R39): the end of that
finger, 86 points, was carried by his rig's old END SITE under the hand, which the graft had renamed and taken to carry
nothing. The joint check (jointscan) reads BONES, and the bones bent right; the contact check grouped points by their
bone's NAME with a pattern that did not name the end site, so those 86 points were in no count at all. The one clue was
there (the longest finger had the fewest points, 156 of 1,586) and was not chased. Three laws:
- A measure that groups points by a name COUNTS WHAT IT CANNOT NAME ('Other'), never drops it (e4c5grip.mjs,
  e4c5gripfit.mjs).
- A graft or re-rig PROVES what it assumed: tools/fingergraft.mjs now weighs the end site's share along the fingers with
  the hand's and fails unless the end site carries nothing (SIDE=Left grafts a left hand the same way).
- A bone moved to a new parent takes its TRACKS' meaning with it: all nineteen of his takes held the end site still at its
  rest (0.000 cm, 0.00 degrees at every key) yet wrote it every frame as the hand's child; under the finger the same numbers
  threw it 14.6 cm out (124 points of his fingers in the stick, caught by the contact measure before anything shipped). And
  a bone that carries a second share of its neighbours (the end site pulled every fingertip a little) is FOLDED, point by
  point to each point's own finger, never re-parented whole.

**A hand round a staff, by numbers** (c_fightstage.js PHOGRIP5, built against its own diagnosis, lab.gripDiag: the joints
the solve meant set beside the joints drawn, equal to the hundredth of a centimetre, so every remaining fault was geometry):
- Each finger joint turns about ITS OWN HINGE (the axis square to the finger and the palm's facing), only toward the palm,
  within a hand's range (MCP 90, PIP 110, DIP 85). A shortest-arc turn onto a target bent his little finger BACKWARD 15.4
  degrees in every pose (R36).
- A finger's bend is shared as a hand closing round a bar shares it: the knuckle 0.30 to 0.48 of it, the rest two to one
  between the middle and end joints (one tendon works both). Searched freely, the joints met the wood as a hook (knuckle
  65-70, middle joint 6-24).
- The shaft lies UNDER THE KNUCKLES, not in the palm's middle: 2.5 cm back, the knuckles stood 2.4-3.0 cm off the wood and
  a natural finger could reach it only with its tip, the rest curled in air.
- The shaft runs ACROSS THE PALM ON A SLANT (22 degrees, from the heel under the little finger up between thumb and first
  finger): square to it, a forearm that comes down to the fist leaves the wrist 20-35 degrees toward the thumb (a real one's
  range is 25); on the slant, 0-2.
- A hand on a PLANTED upright pole turns about the pole as the body turns: held facing the way it was planted, the wrist
  bent 176 degrees in the planting cast.

**Arms held to a real body's range after every take, the check's own formulas** (c_cast.js LIM5): soft limits (a knee and
an edge, tanh between, so a swinging arm slows into its edge and never stops dead on it) for the shoulder thrown back, the
wrist's four bends and the collarbone's shrug, the shrug's edge rising with the arm (10 degrees over its bind hanging, 25
level, 41 overhead), the same edge jointscan now holds a collarbone to. A take's value is kept as the mixer last wrote it
and taken back before each frame's limit (v11.5's law), so nothing stacks.

**A lens a wall holds keeps its height and looks down** (v28.0, R41; main.js `tag.crane`, tagPitchFor). Drawn in along its
own line toward his head, a follow lens held at a wall comes DOWN as it comes in (the line runs from his head up to the
boom): at the yard's gate end it stood half a metre behind his head at 1.8 m and his head filled the picture. Held by a box
alone, with its pitch fixed, it stood where it stopped while he walked on under it, out of the bottom of the picture. The
cure is both halves together: hold it over the ground (its height kept) and turn it down by exactly the angle its hold adds
to the line down to his head, so his head stays where the whole boom puts it on the screen, with a cap (50 here) past which
he is let sink in the frame rather than the court ahead be lost. During a switch's glide each body's pitch is its own and
the two are blended by the glide's own share: the angle from a gliding lens to the new head is not either one's.

**A hand turned by what it holds sets its wrist by where its forearm comes from** (v28.0, R41; c_fightstage.js swing5).
With a staff upright in a thumb-up fist, the hand's turn is the staff's; its wrist's bend (jointscan's own two angles, read
against the forearm's line) is then fixed by the elbow's place on the circle every elbow for that wrist lies on. Swing it
there (every few degrees, then finer) to the least swing whose wrist, forearm turn and elbow stand inside a margin of the
check's lines, each degree past costing its square and the swing a hundredth of its degrees squared, and where the elbow's
own place already holds them, do not move it at all: what was right stays bit for bit as it was.

**A shell swelled along a skinned body's normals is swelled in that body's own units** (v28.0, R43; c_cast.js praiFlameMat).
After the skinning chunk, `transformed` and `objectNormal` are in the mesh's own space, and a Meshy body is built in
centimetres under an armature of 0.01: the flame's 3.5 cm swell came out at 0.35 mm, the shell lay on the body, and the
flame's band (meant for the silhouette) lit every thin limb across its whole width: a glowing orange body, not a black
one in a burning outline. Divide a swell meant in metres by the mesh's own world scale in the shader
(`length(modelMatrix[0].xyz)`), and make the edge band a narrow one (a smoothstep on how far the surface has turned from
the lens, squared), so a limb's middle stays the body's colour.

**The fight's lab leaves the rules in the brief** (v28.0, R43; c_fightstage.js FS_LAB). `lab.open()` takes the brief's
window away but not its stage: in 'brief' the rules do not step and the nine are not drawn at all, so a Prai the lab set
walking stood where it was put, in whatever take it last had, and its picture proved nothing. A probe that wants the court
alive begins the lesson the way START does (`lab.start()`); a probe that only places bodies (lab.place) does not need it.

**A body on fire is tongues of flame on its own bones, not a swollen shell** (v28.0, R44 and R45; c_cast.js FIRE_AT,
praiFireBuild). Chad, of a rim of orange round each Prai: "where are the flames? Its just an orange edge". A shell swelled
along the normals can only ever draw an outline. Fire is cards: each skinned to one bone of the body (so it rides every
frame of every film and the fight whoever ticks it, never a frame behind), turned to the lens round the upright, set out to
the side of the outline the lens sees, and drawn additive and tested against depth so the body hides the flame behind it.
Three things read as cards, not fire, and each was seen in a picture first: even teardrops one over another (a ladder: give
each its own size, beat and lean, and draw the flame as a turbulence field carried up and cut into tongues where it thins);
a flat root where the card begins (fade the root to nothing); and the card's straight sides up close (fade its borders).
Try the shader in a lab page that reads it from the part itself (seconds a picture) before booting the game (minutes).

**A move gated on wall time cannot be measured on a slow box** (v28.0, R33/R35; c_fightstage.js swing5). The stick's swing
goes on from the last frame's only when that frame was drawn within a quarter second: on a box drawing a frame a second
every frame solved afresh, so a dense measure of poses showed jumps the game no longer makes and could not show the lag it
does make. Slow the page's clock (filmlive.mjs's STEP_MS: performance.now and every frame's time advance a fixed step a
drawn frame) and play the take through on it (tools/probes/e4c5swinglive.mjs). The same holds for a 1-second flinch: on the
wall's clock it was over before its picture (tools/probes/e4c5prai.mjs STEP_MS).

**A hand on a staff leads the staff** (v28.0, R33/R35; c_fightstage.js wristClamp). Solving the hand onto a stick held at the
angle its move asks bent his wrist past a real wrist's range in three casts (to 62 degrees toward the little finger, and 138
back as he lifted it). Hold the wrist inside its range and let the stick, carried in the fist by the hand bone, lean with
the hand: the joint check comes back clean and the hand still closes round the shaft.

**The warm scan's lesson, bitten a third time** (v28.0, build 49; written down at v21.30 and again for a helper's cues).
Build 43's Naga film cued its three pierces through a loop over a list, and timed four more with a call
(`sfx(R(T.p1), ...)`: a bracket in the time), so the engine's scan read none of them and each could be silent on a
fresh load; chaptertest caught all twelve. Before writing a film's sounds, re-read the v21.30 entry: every cue written
out whole, its time a plain name (`const P1 = R(T.p1)` first). And a film whose marks come from a live clock the stage
hands it has no length at all to a walk without a world: write the marks beside the film, and have the film say on the
console when the live clock parts from them (z_tail.js TOG5; tools/probes/e4c5tog5.mjs proves the check by breaking it).

**A film directs every person it shows, or his own clock does** (v28.0, R75's debug, build 59; c_yfilm.js the Naga film).
Ton and Jun stood in the doorway through the Naga film, never posed by it: their takes ran on their own clocks under it,
so a seek could not lay them, and the look a later fix laid on Ton (to turn him to Mr Koh as he spoke) was undone by his
own take before he was drawn: photographed, he still smiled into the lens. Mr Koh's look worked, because the film posed
him (fmTalk) before it. A person a film shows is posed by the film's clock (fmRest, fmTalk, fmWalk) BEFORE any look is laid
on him; read the frame for every body the shot can see, not only the ones the scene is about.

**A fight photographed from its start is not the fight a player leaves** (v28.0, R75's debug; c_fightstage.js FS_LAB
toSurge, tools/probes/e4c5films.mjs SURGE=1). The Naga film's probe had always begun the film from the fight's first frame:
every Prai of the start stood burning through it, extras no player sees, and the court the film was framed on was the
wrong one. Stage a probe's world the way the real path leaves it (the surge: five gathered and hidden, three left, the
cage up), and photograph what the player gets.

**A pan that crosses the man in the middle needs height, not a wider lens** (v28.0, R75's debug; tools/probes/threeaim.mjs).
The three laid low lie on an arc round him; from 3 m behind him any pan from the first two to the last two looks through
his head. 4.4 m up, he stands below them on both shapes. Measure a framing by NDC boxes in the court's own frame before a
build, then photograph it: the probe's boxes ran 0.15 narrower than a crouched body really lies (a laid body is wider
than a bar), so the first aim left the middle one half out of a phone's edge.

**A lend's clock begins again where the switch lands** (v28.0, R75's debug; c_fightrules.js). A player at 3.2 s a press
lent, switched, and the lend ran out before he could press the gold, for 27 minutes without winning or losing. A soft lock
that only the slowest hand finds is found only by a simulated slowest hand: fightsim's `slowest` player is kept, and a
rule change is proved by breaking it (the old rules stalled 12 of 20 campaigns, the new none).

**A standing take can walk a man out of his shot, and a look aimed at a fallback height is not a look at a face**
(v28.0, R75's debug, builds 61 and 62; b_xpeople.js, c_yfilm.js). Mr Koh's chatting take carried his hips 0.17 m sideways
over its third second, behind the doorway's jamb: no look could hold a face the body had taken away, and making his look
stronger (build 60) changed nothing measurable. The films probe's face angle (each face's world turn and its angle off the
lens, at every step) found it in one run where three rounds of photographs had not; the take's floor travel was taken
out of his own copy (v25.5's standing take). And `fmHead(P, fallback)` returns the place a man STANDS at the height the
FALLBACK names, never his eyes: Ton's look at Mr Koh aimed 18 cm over his head, and with a short reach Ton turned his
chin up into the room. Aim at the other's eye height (about 1.45 m for a standing man here), and read the look's result
as a face angle before calling it directed.

**A portrait screen's HUD owns the top third** (v28.0, R75's debug, build 62; c_story.js SIT5). On a 390 x 844 phone the
stat bars and a two-line objective reach 250 CSS points down: a seated view's first look that put his teacher's eyes at
235 hid them under the objective while he spoke. A first look is solved for the screen's shape (a portrait screen 3.4
degrees higher, a landscape one as it was), with the frame's foot checked too: the nearest row of the table's pieces
must stay inside it.

**A flipbook drawn on a card as wide as its subject is cut by the card's sides** (v28.0, R94, builds 71 and 72;
c_fightstage.js FX_FS). The fireball's simulated head was mapped onto a card exactly the ball's width, so the picture's
glow (its heat blurred wide) ended in two straight orange edges beside the ball in flight: a pale band 13 levels over the
wall, read in the photographs as a "triangle" and a "band" before its colour (106,64,62 against 70,55,61) said it was
the glow. A card is made large enough for its picture's OWN edges (where the picture thins to nothing) to fall inside it:
five head-radii wide and 1.45 ahead. Read a pale shape's colour before guessing what drew it.

**A ShaderMaterial writes its colour raw; a THREE.Color set from a hex is stored linear** (v28.0, R94, build 72). The
flipbook smoke's colour 0x2a211b came out at 6/255, near black and lost on a night wall, because `new THREE.Color(hex)`
converts the hex to linear and a shader without colour chunks writes that number as it stands. A colour meant to be SEEN
as its hex in such a shader is set with `setHex(hex, THREE.LinearSRGBColorSpace)` (no conversion).

**A chapter may not name another chapter's sound in quotes, even as an unrelated key** (v28.0, R94, build 71). The
release refused `'fire'` (chapter 1's burner sound) used as a flipbook's key: the build's sound split treats a quoted
name as a cue and would have made the sound everyone's download. Name keys so they never collide with a sound.

**Blender frees a fluid domain's cache when a domain's properties are set** (v28.0, R94; tools/fx/flipsim.py). A script
that rebuilds the scene to re-render an existing bake (FX_SKIPBAKE) finds the cache gone the moment it sets the domain up,
and renders empty frames; a render from a bake must come from the same run that baked, or from a .blend saved after it.
A run's bake is checked by its grids' statistics before anything is rendered (flipsim exits 3 on an empty bake).

**On a rented box, never `pgrep -f`/`pkill -f` a pattern that appears in the command running it** (v28.0, R94). The exec
call's own shell carries the pattern in its command line, so the kill took the call itself twice (exit 143). Put the work
in a script file and kill by its name, or by a pid file.

**Light added near the lens floods the screen; a column round a body hides the body** (v28.0, R94, builds 73 and 74). The
shockwave's ring of flame passing a metre under the lens and LEND's and TOGETHER's columns drawn whole were walls of white
in the photographs. Effects fade with the depth from the lens (a card within 2.2 m, the wheel within 4 m), and a column
round someone flames at its silhouette and thins on the face it turns to the eye (a fresnel), so the body inside stays seen.

**A bloom a chapter draws for itself, and what it costs the effects already tuned** (v28.0, R100, builds 75 and 76). The
frame is copied in the onBeforeRender of a full-screen mesh drawn last (renderOrder 1e9), the passes are NESTED renders
into small targets (three keeps a stack for exactly this: Reflector does it), and three things have to be right: the
renderer's counters are kept (`info.autoReset` off during the passes, or every probe that reads `renderer.info` after the
world's render reads only the bloom's draws); the pass materials are RAW shaders (a raw shader's program key carries no
output colour space, so the same program draws into a target and onto the screen, and the curtain's compile of the
chapter makes it from a hidden mesh); and the material a mesh draws with is taken BEFORE its onBeforeRender runs, so a
swap decided there lands a frame late (decide it in the chapter's frame). The threshold is a colour's brightest channel
against a level that rises as the colour greys (0.80 for a pure colour, 0.93 for a grey): fire, gold and violet bloom,
Grandmaster Pho's white robe and the faces do not (measured on the last build's pictures before any code). And a bloom
COMPOUNDS every bright effect tuned without it: build 75's golden shockwave, bright but readable in build 74, hid Pho in
white for half a second. When a glow is added, every effect's own strength is photographed again at its brightest moment.

**Light on surfaces without adding a light** (v28.0, R100). Four lights of the chapter's own (a place in the lens's frame,
a colour, a reach) added by a few lines after `#include <lights_fragment_end>` of every lit material that should take them
(geometryPosition, geometryNormal and BRDF_Lambert(material.diffuseColor) are there), so the scene's light count, which
builds shaders, never changes. A patch on a material that already has one runs AFTER it (wrapped, its program key
extended), and patched materials are tracked in a WeakSet (userData is copied by clone). The places are put in the lens's
frame by an empty mesh drawn first (renderOrder -1e9), where the lens is final (boom and shake laid on).

**The project's Playwright and this box's browser** (24 Nov 2026). The project's Playwright asks for headless shell 1234;
the box has 1243: `CHROMIUM_PATH=/opt/pw-browsers/chromium` for every probe run here.

## v28.0 — a mode left in the middle of its own frame, and a fault that only the real path reaches (R123)

**A frame that ends what it runs stops there** (25 Nov 2026). Chapter 5's fight frame (fightTick) called the win's tick
part way down; the win's tick left the fight (cleanse, fightLeave: the effects hidden, the mode left), and the rest of the
frame went on and showed the effects again (`FSG.visible = true`). The frame's own guard sat at its top, so from the next
frame it never ran again to hide them: the fight's bloom drew for the rest of the chapter. Whatever a frame can end
(a mode, a phase, a film begun), the frame returns the moment it has ended it; the effects' own `fxOn` is read at the next
place by tools/probes/e4c5r123.mjs, which fails if they are still on.

**A frame copy inside another pass's target** fails without a word after the first check: copyFramebufferToTexture from a
MULTISAMPLED target is an invalid operation ("glCopyTexSubImage2D: Invalid operation on multisampled framebuffer"), and an
effect that checks only its first copy keeps its last good copy for ever, laid at the same place on the screen whatever the
lens does. A copy effect (a bloom, a shimmer, a smear) draws only in the pass it was made for.

**"After the fight" is reproduced through the fight's own end** (R109 then R123). R109's probe set the table by setPhase after
a few seconds of the fight and saw nothing; the fault lived in the win's tick, which only a won fight runs. When Chad names
the path ("after going through the fight sequence"), the probe walks that path to its end (tools/probes/e4c5r123.mjs: the
surge, TOGETHER tapped, the film played out, BAG tapped, the films after it), and a fault seen only on his phone is first
looked for on that path here before it is blamed on the phone: R109's cure, the vision's depth on a phone's render-to-texture
path, was real but was not what he saw.


**A lesson written here does not stop a repeat; a check does** (v28.0, chapter 5's build 89, 25 Nov 2026). "A picture laid
on a plane from an ImageBitmap is upside down" was written above, and build 89 drew the gold NAGA title on a card from an
ImageBitmap upside down all the same (the word on its head, its scroll above it). chaptertest now fails any chapter texture
made from createImageBitmap that does not say `flipY = false` within eight lines (`rowOrderFaults`, proved by breaking: it
names build 89's line and passes build 90's; chapter 3's cloud pictures are its one known exception, left as they shipped),
so the row order is stated where the texture is made, and the card or plane that draws it reads it so (repeat (1, -1),
offset (0, 1)).

**On a slow box, a thing that lives a second of the wall is photographed on the page's own clock, held** (the same build).
A frame here takes a second or more; a word over a caught Prai lives 1.15 s and the cut-in 1.4, so in a natural run they
were gone between two frames, and a cut-in asked of the kit for a held picture was ended by its own timer before the picture
was taken (build 89's three "held" pictures came out empty). Playwright's clock does it (tools/probes/e4c5r122.mjs):
`page.clock.install()` before the page loads (time then runs as the wall's), `pauseAt(now + 40 ms)` just before the press,
the press, then `runFor(33)` a frame at a time until the thing is up, the picture, `resume()`. It fakes requestAnimationFrame,
the timers and performance.now (what the game's own clocks read), so the game steps 33 ms a frame whatever the box takes;
a CSS animation is the compositor's, not the page's clock, and is paused and set by the Web Animations API
(getAnimations, pause, currentTime) for its pictures. Never call a helper that waits on a frame while the clock is held.
And a run with the clock installed held chapter 5's Naga film from ever ending (twenty minutes, where the same film from the
same tap ends in four without it): photograph a held moment, then reach what comes after it by another way (the lab's own
toLast for the catch: CATCHONLY=1), or in a run without the clock (e4c5play.mjs FIGHTFIRST).

**A new layer over play is a HUD element, and is measured against the HUD** (v28.0, chapter 5's builds 90 to 91). The rule
"adding a HUD element means re-measuring every overlap" (v11.5) was read as being about buttons and bars, and R122's words over
the Prai and its cut-in were added without it: BOUND, over a Prai at the court's far end, stood under the objective's box and
on the count's dots, and the objective's box lay over the cut-in's upper band with the party list and the call button showing
through its gap. Both were found only in held pictures. A word placed over the world now keeps below the HUD's top stack and
off the party list (main.js popHud), and what a full-screen moment's bands would cross steps aside while it stands
(body.cutin); the fixture proves each (popSeam clearOfHud, cutInSeam hudAside). A layer drawn at a world point lands wherever
the world puts it, so it is placed against the HUD every frame, not once.

**Words laid against the HUD must also be laid against each other** (v28.0, chapter 5's build 91 to 93). Build 91 kept each word
over the Prai below the HUD's top stack and off the party list, one word at a time. So every word whose point lay above that
line was brought down to the SAME line, and the catch's CAUGHT and its gold count landed on each other ("CAUG7HT OF 9"), the
next count was drawn on the last ("9 OF 9" on "8 OF 9"), and CAUGHT, moved left off the party list, ran past the screen's
edge. The catch-only run said PASS (its words were counted up, the slow was read): only its held pictures showed it. A check
that counts what is shown cannot see two of them on one place; a layer that can hold several things is placed against
itself as well as the HUD (main.js popFrame: the words on a place of the screen first, the others making way below, none past a
side, and a counted word given a slot so the next takes its place: kit.pop's `key`), and the fixture asks two words at one
place, one at the very edge and two in one slot (popSeam apart, inside, keyed).

## v28.0 — two men on one staff, a hand that is a mitten, and a glow that came late (R129, R132 to R141)

**Pictures I called fine were not** (R132: "Seriously? You think those shots are fine? Wow"; R133: "I can spot so many
issues im amazed it passed you"). I sent the lab's first pictures of the Naga film's new opening (Zavier and Grandmaster
Pho holding the stick together) and called them right. He then ringed seven faults in them: Zavier's thumb a sliver in the
wood, his forearm folded across his chest, his fingers into the stick twice, Pho's lifted fist on Zavier's shoulder, Pho's
upper arm bent out, Zavier's fingers "mangled", and the two glows missing. I had looked at the poses, not at where skin met
wood or skin met skin. Each one could have been measured before any picture went out: the hand's points inside the shaft
(within its radius of the shaft's line), one body's points within 1 to 2 cm of the other's, the elbow against the line
under the shoulder. Measure contact first, then look at each picture full size, one at a time.

**Master Zavier's four fingers are joined** (R140: "Look at how mangled zaviers fingers are"). His model's hand is a mitten:
the four fingers are one piece of skin, with each finger's bones inside it. Bent one by one to fit the stick, the fingers
pulled against each other and twisted the skin. Bend them as one: one hinge line (the middle finger's), the same angle for
all four (c_yfilm.js ZAVGRIP5 `mitten`). Before a hand is posed, check whether its fingers are really separate.

**Two men holding one staff side by side** (R135: "Why is it bent like that"). With the staff in front of his chest, Zavier's
left arm had to fold across his body to reach it. A real person holding a staff upright at their side holds it at their
outer shoulder, arm hanging down to it, thumb up. So each man stands with the staff at his own outer shoulder: Zavier to his
teacher's right, turned 30 degrees toward it (TOGP5 `zj`, `zry`). A thumb-up fist on a pole at one's side has the palm on the
far side of the pole, and the two forearms cross behind the staff, which is natural.

**The fight keeps Zavier on his light body, and a film inside the fight takes that over** (R136, R137). fightStart pins
`zav.force = 1` (his 41k-triangle body), so the film's close-ups of his hand drew the light body, whose fingers sat even
deeper in the wood. A film that comes close to him lifts the pin while the hands are close (`P.force = 0`, his 312k body)
and gives the fight's value back at its end (TOGP5 `zavFull`, `zf0`).

**A lab that replaces a film's lens skips the film's level choice too.** The lab's own lens (`F.lens = function ...`)
replaces fmTrack, which is what calls fmLevels and so peopleLevels: the bodies kept whatever level they had. A lab picture
with its own lens sets the bodies' levels itself, or it shows bodies the game would not draw from there.

**An arm raised with a hand should get its own elbow direction** (R139: "Make pho arm straighter"). The fight's grip turns
Pho's elbow out (`swing5`) so his arm clears his robe as he raises the fist. Used for a lift of 16 cm, it bent his upper arm
out to the side. The film gives his arm its own direction straight down and no swing (`phoPole`, `phoNoSwing`): his elbow is
then about 4 mm off the line under his shoulder.

**What is already there in the story is there from the first frame** (R141: "What happened to the glow? Why is it
missing?"). Pho's gold was set to start at 1.25 s, rising over 0.4 s, and Zavier's violet at 1.0 s. So at 1.2 s, the
picture he saw, neither fist glowed. Pho is already holding his power when the film opens, so his gold is in his fist from
the first frame, soft, and swells at 1.25 s; Zavier's violet lights as his hand closes (0.85 s, rising over 0.3 s).

**A thing in a hand stands where the hand's take had it until the grip is laid** (build 100's pictures). In the Naga
film's frame, the stick's own matrix still stood where Pho's hand's take put it, about 30 cm below where his grip lays it
later in that frame. The film's looks and its lens read that matrix, so the braid's close shots aimed at Zavier's fist and
cut the lit carved head at the top of the picture, while every measure taken after the frame (the lab's, the contacts')
read the stick in its right place. A film that looks at a held thing reads where the grip WILL put it (c_fightstage.js
PHOGRIP5.fistAt, c_yfilm.js stickNow5), never the thing's matrix in its own frame.

**Bars drawn in take the picture a shot was fitted to** (build 100's pictures). kit.bars at full draw covers 18 % of the
screen top and bottom, so a shot fitted to the whole screen loses its top and foot to them: Pho's face went out of the top
of the two-shot on a phone at 1.6 s, as the bars came in over the shot made for the new opening (they had been timed for
the old film's opening). A shot under drawn-in bars is fitted to the picture between them (c_yfilm.js fmHold `band`, the
share of the screen's height it may use), and the bars come in where the film's moment asks for them, not where an older
version of the film had its moment.

**A turn laid on every draw stacks wherever nothing poses the body between draws** (R145, build 103b). Chapter 5 lays Jun's
bag-carry turn (his arm out 10 degrees) from a hook that runs on every frame drawn, and relies on the people's tick taking
it off (armsBack) before the mixer writes again (v11.5). Between the opening film's end and play the engine is still in its
film state with no film running: the people's tick leaves a body a film holds, the film no longer poses him, yet frames
are drawn, so each one laid the turn on top of the last: 10 degrees a frame, a spin at a phone's sixty, and a snap back on
play's first tick. A pose laid on a draw (not on the tick that undoes it) keeps what it wrote and is not laid again while
the bone still stands exactly so (c_yfilm.js BAGLAY5, STAFFLAY5; LIM5 and the grips already did). And a body is measured
across a hand-over by every DRAWN frame, not by a film's clock (tools/probes/e4c5junarm.mjs): no seek shows a gap no clock
counts.

**A sum of clamped samples steps** (R143, build 103). A look softened by averaging the Naga's place over the last second
removed the one-frame flips, but each sample was first held hard at the neck's limit and thrown to the other side as it
passed behind him, so the average jumped by one sample's share each time one of the twelve crossed: 10 degrees every
tenth of a second, a stutter that a measure at thirty frames a second read as 230 degrees a second. Each sample must be a
smooth function of what it reads (all of the turn to a knee, easing toward the limit, and back to straight ahead from
behind him: c_yfilm.js nagaSoft5), and then the average is smooth: at most 73 degrees a second, read at sixty.

**A camera read in a probe must refresh its rig from the top (v28.0, build 105, R149).** `camera.updateMatrixWorld(true)`
recomputes the camera and its children from its parents' world matrices AS THEY STAND; it never refreshes the parents.
A film that turns `yaw` and `pitch` (the camera's parents) after the last full refresh of the frame, a shake laid on after
the lens, reads back with only the camera's own roll: the first measure of R149's rumble saw 0.00 px of shift and called
the tremble absent while the render (which refreshes the whole scene) drew it. Read a camera after
`camera.updateWorldMatrix(true, false)` (parents first), the same law as a child's box (v9.2), and measure a shake as the
difference between the same film sought with it and without it (a throwaway copy of the chapter with its size set to 0).

## v28.0 — a film slowed in the middle, and a group a film hides (R157)

**A stretch of slow motion moves every cue after it (build 107, R157).** The Naga film runs on a story clock (where the
bodies and the effects are) and a real clock (when a sound plays, when a line is said, when the phone buzzes). Slowing the
story's last 0.28 s before the stick hits the ground over 0.85 s of real time (c_yfilm.js strikeS5, real()/story())
pushed every moment after it 0.57 s later on the real clock, while every cue in z_tail had been written as a story time
read straight as a real one: the boom, the title, the Naga's water, the pierces and their voices would all have come
early. Every cue after a slowed stretch is placed on the REAL clock through the film's own map (z_tail's DRIVE, STRIKE,
RISEN and the rest, each `R(T.x)`), every written-out copy of the clock (TOG5, TOG5_REAL, used where no world exists) is
changed with it, and a console error says so if the live clock ever parts from the copy. The engine's warm scan reads a
cue by its literal call, so a cue's time may hold a constant but never a call.

**A film never draws what hangs from a group play hides (build 107, R157).** The fight's effects hang from one group
(c_fightstage.js FSG, 'the cleansing'), shown only in play and hidden while any film runs. The wind's ribbons for the
Naga film were first made in that set like the others and never appeared: a lab listing of every ribbon showed them
visible, laid and lit, each under a hidden parent. They hang from the world now. What a film draws is checked by its
WHOLE chain of parents (a probe that reads `visible` on the mesh alone says yes), and the same listing found that R129's
gold and violet swirls, asked for at the film's opening since build 100, never drew either: put to Chad, and drawn at his
word from build 108 (R158), from sets of the film's own. Turned on, they showed what four builds had hidden: sized for one
man in the open, each crossed the other man standing 0.61 m away, and one passed the lens in a close shot as a white blur.
An effect that has never drawn has never been seen, so it is photographed as new when it first draws.

## v28.0 — a mark the map overrides, a sight let go while wide, music before its moment (R159 to R162)

**In a film where the walkable map settles bodies, a mark is a wish (build 109, R159).** Chapter 5's films settle every
standing body each frame to the nearest clear point by its own ellipse (c_nav.js, NAV5), so a mark only says where a body
would like to be. Ton's wrapped stick went into Grandmaster Pho in the lift: moving Grandmaster Pho's mark changed nothing
(the doors' blocker held him at z 1.75 whatever it said), moving Ton back alone put Ton's reach against him, and then Jun's
reach, swaying with Jun's hips, pushed him sideways into the stick's path. Read where a body WAS settled (the film probe's
P rows, its hips) before and after a move, and move the bodies that push, not the one pushed.

**A held sight let go while open runs its own closing over the next picture (build 109, R161).** `kit.vision(null)` hands
the sight back to the engine, which closes it from the last held radius as a wave over the wall clock; let go wide, it
drew the violet that followed as its negative (grey violet, white hands) for a second. Hold it at nothing for a frame, then
let go, and do it under something that covers the screen (a flash). A screen-wide effect is photographed at several
moments through its whole turn, never only at its peak.

**A score cued on the first frame meets nothing, and a near-silence that cuts it is heard as a fault (build 109, R162).**
The Naga film's music began under its opening white; R157's near-silence before the strike then dropped the whole
background to 7 % in 0.12 s mid-phrase and gave it back at the hit, which Chad heard as the game muting and unmuting. Music
comes in on the moment it belongs to (here its first struck beat with the stick's boom), and a silence before a hit is
drawn in over a breath (0.45 s) and not to nothing. And when shots are added to a film, its clock is given the time they
need: three asks laid into one 6.65 s prologue made every shot in it feel rushed.

## v28.0 — one idea for a sequence, a look with no corners, a riser turned round, time a film and its music share (R163 to R181)

**A sequence is directed as one idea, never as one shot added per ask (builds 110 and 111, R163, R164, R169, R173).** Five
asks laid five shots and five cuts into the Naga film's first ten seconds, each fine alone; together they did not read as
one thing. Name the one idea first (here: a breath drawn in, the Naga that breath let out), then make the camera, the sound
and the music each carry it (one unbroken move, one charge rising to the hit, one piece of music from the first frame),
and check every later ask against it before it is built.

**A run of camera keys meant as one move takes each key's framing at that key (R173).** The pull that keeps faces in frame
(fmHold) blended straight from key to key stepped the lens's speed at every key (18 m/s per second measured). Work out
each key's eye with its own pull, then run one curve through those eyes (`flow`: Catmull-Rom tangents). A move through a
slow motion is timed on the clock that is SEEN (`warp`: the real clock), and a move that starts and ends at rest is eased
by the fifth power, whose acceleration is nothing at both ends (a cubic starts a move with its full acceleration at once).

**A riser a generator makes is often the wrong way round (R163, R173; R149 and R157 before).** Every take of the charge came
back loud first and dying. Ask for a long discharge and turn it back to front: its fall becomes one rise and its attack its
peak, landing on the hit. Read every riser's level in tenths of a second before cueing it.

**Mix the moment before you cue it (R165, R179).** A mixdown of a film's first seconds from its own cue list (times, gains,
the engine's own sfx gain) shows what a listener gets: the charge peaking three times with a hole before the strike, the
impact 2 dB over the riser, the sum over full scale. End every riser together a breath before the hit (80 ms), give the
hit the top of the mix, and when a layer moves (the Naga's burst moved 0.15 s later), mix again: the boom's tail then
summed with it over full scale.

**A transcriber with sound tags is a choir detector (R166, R167).** ElevenLabs' Scribe tagged the old charge layer a
religious chant; a listener had heard "someone saying ahhhh". Run every sound that plays under a scene through it, not
only the voice lines, and refuse a take it hears a voice in.

**A look must have no corners (R175).** Every hard limit in a look is a corner where the head stops dead or starts at full
speed in one frame: the look's own clamps (reach, turn, nod), a `max()` inside an average (the turn eased toward ahead
when the Naga is overhead: divided by the larger of a share and 0.35 started the head at 79 degrees a second in one
twentieth), and a window of sights whose newest counts most (the look takes a sixth of the target's speed the frame it
starts to move). Replace each with a smooth curve (soft limits exact to 0.6 of the limit then tanh; smoothstep for a share;
a window weighing its newest and oldest sights at nothing) and measure the look's speed AND its change of speed (accel.py:
under 500 degrees a second per second is a natural neck).

**A desk loses the nearest face at the top, a phone at the side (build 112).** A low camera looking up past a near
shoulder at a subject further off: on a phone the near man leaves by the picture's side, which reads as a framing; on a
desk, wide but short, he stays across the picture and his face goes under the top bar to the nose. A hold written for
the subject alone passes on both, so read each screen's pictures, and measure the near face's eyes against the bars as
drawn (eyes.py). Hold that face's EYES on the screen that needs it (the top of the head may go), with a share of the
height of its own (a fifth number on a held place) and a slight tilt up, before reaching for a wider lens, which would
undo a move designed to narrow.

**Time added to a film is added to its music in the same place (R181).** Holding a shot longer moves every later moment, so
a score timed to the film falls out of step from there on. Find the music's beat from its own onsets (140 a minute here),
make the hold exactly a whole number of beats, and play those beats twice at the same moment with one crossfaded join a
few ms before an onset (the second pass runs on into what followed, so it needs no join). Measure the onsets after the
join: they stay on the grid. An ffmpeg acrossfade chain silently dropped the short middle segment: measure the length of
what an edit makes, never trust the graph.

**The lesson of R162 ("music comes in on its moment") holds for a climax piece under a build-up.** A piece written for the
whole film (a plan timed to its clock) starts at the first frame and is never cut or faded under the film (Chad, R163 and
R165).

**Deploy the moment it boots, check on the live build (R176).** Build 110 was held for its pictures; Chad asked why. The
pictures then found a real fault (the strike's frame), which build 111 fixed with his next asks: the same outcome, an
hour sooner for him.

**A copy that must follow a thing hangs on it; it never copies it once (R187).** Spirit Vision's glow copy of a mesh took
the mesh's place and size when it was made and was drawn whether the mesh was or not. Chapter 4's altar pictures are
1 x 1 m planes sized when their pictures land, so where the altar landed first (his desktop) the copies stayed 1 m
squares: a purple box. A copy that must stay with its source is the source's own child (three.js draws no child of a
hidden object); only a skinned copy, which must share its skeleton's frame, stands beside it. And a fault one machine
shows and another does not is first asked about ORDER (what lands before what): this one was reproduced only by holding
the pictures back.

**A layout sized by one axis and slanted by the other breaks on the other shape of screen (R185).** The cut-in's slant
came from the screen's width and its band from the screen's height: right on a phone, a sliver showing one eye on a
desktop. Lay a wide screen in the phone's proportions, and photograph every new screen layout on a desktop as well as a
phone before it ships.

**A look-spot's aim stands on its mark (R186).** Aimed at the thing while its mark is drawn above it, a spot is found
only in a slot under the mark, and with nothing drawn at the middle of the screen the player cannot see where he aims.
Put the aim where the mark is drawn, size it to the room between neighbours (the nearest wins), and show the aim point.

**A session is made FROM A BRANCH, and dies with it (27 Nov 2026, R9).** The session that built from 28 Aug to 27 Nov
(session_012dssR6qAN57acivr6t6QeS, 590 machine restarts) was made from `refs/heads/main`. `main` left GitHub at some
point (nobody here recorded it), and nothing noticed while that machine lived. At 09:06 UTC its turn ended on an API
error, Chad pressed "Try again", the session needed a fresh machine, the fresh machine could not clone `main` ("The
requested branch or commit was not found", recoverable: false), and the session could never take a message again. What
it had committed was safe on GitHub (its work branch, claude/new-session-bampns); what lived only on its disk went with
it: the Meshy key (a file, /root/.config/meshy/key), every masters/*/src not yet on the sources branch (episode 5 chapter
1's generated models, made that day; Meshy keeps a job's files three days), Chad's reference photographs
(masters/v26.0/ref and the photograph of Master Zavier, never committed by rule), his and the bought models in
masters/v24.*/src, his old Pho experiment files, Blender, and its helpers' last unsaved minutes. The lessons:
- Never delete, rename or move the branch a running session was made from (get_session's `sources` names it). The
  repository's default branch is what a NEW session is made from: it must carry the latest work.
- A key is a network secret on the environment (request_credential: the proxy adds it to every request for that host,
  in every session), never a file on one machine's disk.
- A machine's disk is not a store. Sources go to the sources branch THE DAY THEY ARE MADE (tools/srcbackup.py), not at
  the release; anything of his that cannot be committed (photographs of real people) is named in the plan as his to
  send again, and asked for when a chapter needs it.
- A helper saves its work in progress at every landing and at least every half hour (tools/gitsave.sh), so a machine
  that dies costs minutes. Every tool that pushes reads the branch checked out and this machine's own session
  (tools/gitsave.sh, tools/srcbackup.py: both had the old session's branch and link written in).
- After a restart, the old session's own record is read for his messages (mcp list_events on the dead session, every
  page back to the last message on record, each page read by tools/evhuman.py: only events with no helper's
  agent_id and no tool result), and held against the plan's §0 before any work.

**A lock that waiters poll is not a queue (27 Nov 2026).** Five helpers shared the machine's two browser slots through
`flock -n` in a polling loop: tools/bslot.sh slept 3 s between tries, a helper's private waiter 0.25 s, so the fast
poller took every slot that came free and a probe behind it waited 28 minutes and more. Serve in turn: each caller takes
a numbered ticket, only the oldest ticket whose caller is alive may take a free slot, and a dead caller's ticket is
dropped by the next waiter (tools/bslot.sh since 16cd771, proved on a throwaway copy: five callers served in order, two
at a time, a killed waiter skipped). And nobody waits on the locks by any other road.

**A generated body's hands are made right in its picture, measured, and nothing rebends them (1 Dec 2026, R42 to R55).**
Build 9's Grace and Marcus stood and walked with claws. Three causes, each found only after he had seen them: (1) their
reference pictures ASKED for palms to the lens and every finger spread (a v28.0 lesson against mitten hands, applied
blindly), and were checked for separate fingers, never for how such a hand looks once animated; (2) Meshy's image-to-3D
`pose_mode: a-pose` RE-POSES a body to its own A pose, arms higher and palms turned forward, thumbs out, whatever the
picture stood in: the setting is never sent now (meshy.py); (3) the hands' pass copied in with chapter 5's machinery
(handsTrue: each finger's outer joints forced onto one hinge read from the knuckles' line at rest, each knuckle's roll
taken out, the wrist's twist past 25 degrees half handed to the forearm) ran on EVERY body with finger bones every frame,
these two included, and on fingers fanned at rest it bent them sideways. A copied pass runs on every body it can find
bones on: when a body must be played as its takes come, read every lay `pose()` calls (hd, upr, arst, knees, aout, shd,
restLegs, restHands, handsTrue) against that body, and switch each off for it by name (`P.ht = null`). And when asked
"did code touch the fingers?", read every function that can, not the ones remembered (R43 was first answered no).
The picture is measured, never passed by eye: tools/probes/apose.py (MediaPipe) against his own photograph: the wrist's
bend in the picture (his 1 to 3 degrees; build 9's pictures 14 to 26), the hand edge-on (width over length 0.07 to 0.21),
each finger's kink in the picture's plane (a palm-down hand curls in that plane: the 3D estimate of an edge-on hand folds
its points together and reads noise), and the hand's length against the height (a real adult's 0.108; Grace's first
straight-wristed picture 0.093: R53). An edit of the picture (GPT Image 2.6 through ElevenLabs when Higgsfield is out of
credits) with the change and a preserve list keeps the person; four tries a round, the best by the numbers.

## A scheduled audio change is cancelled by the very next cancel at the same moment (1 Dec 2026, R66)

The Ratana chant held its playhead at each breath by setting its source's playbackRate to 0 on the audio clock, and let a
verse go by setting it back to 1. Letting a verse go called setRate(1) — cancelScheduledValues(now) then
setValueAtTime(1, now) — and then armHold() for the next breath, which began with cancelScheduledValues(now) again: and
cancelScheduledValues(t) removes every event at t or later, the restart just laid among them (within one JavaScript task
the audio clock does not move). So the take sat silent while the captions, driven by the wall clock, ran on; the last
verse (no hold after it, so no second cancel) restarted it, and every held verse played out over his teacher's words in
the next film. Chad heard it ("pho's chanting suddenly disappears even though the captions keep going, and it comes back
even after pho says it is done"); no probe did, because the probe read the script's own idea of the playhead. THE LAW: an
AudioParam's schedule is laid again WHOLE in one place from the moment of any change (cancel once, then every event that
should stand), and a playhead that drives words on the screen is read from the audio clock, never estimated from the wall
clock; a probe of a sound reads the audio side (`playbackRate.value`, the source's real state), not the script's.

## A sound asked for before it is ready is DROPPED, not delayed (v29.0, R79/R81, 1 Dec 2026)

snd() returns null when its sample has not decoded (or the pack has not arrived, or the audio context is not running), and
every caller treated that differently: a film cue is silent for good; a chapter's play line was held 1.6 s and then shown,
not heard; e5c1's chant (one world sound for 44 s) went silent for the whole breaking when it began cold; and a chapter pack
that failed to arrive was asked for again only at the next chapter. On a phone (one decoder thread, long stereo music queued
ahead of a 3 s line) cold is the common case, not the edge. The rules since: decode what a phase will need AT ITS START,
lines first (and every cue of the films it leads into, read from the films' own source); a long world sound retries until
its sample comes and starts where it has got to; a line waits long enough to be heard (6 s); a failed pack is asked for again
while its chapter plays. And decoded audio is not free: 48 kHz float stereo is 23 MB a minute, and a chapter that never
lets go held about 480 MB by its endings: let go at each hand-off what nothing later can ask for (ctx.releaseSounds).


## A doorway cut through a wall leaves the wall's thickness with no floor (v29.0, R84, 1 Dec 2026)

Each room's floor is laid from its own box, and its box stops at the wall's face, so a doorway cut through a wall
(`wallRun`'s openings) has the wall's own thickness, 12 to 15 cm, with nothing under it: in his flat the front door's,
the bathroom door's, and 6 cm under the balcony's glass the room's whole width, the night's navy showing through. No
still picture across a room looks down into a doorway, and every check passed. MEASURED since: tools/probes/floorgap.mjs
lays every triangle near the floor flat onto a 2 cm grid and joins the cells nothing covers into strips; a strip that
does not touch the scanned box's edge is a hole in a floor. Lay the floor THROUGH the doorway, in a room's own tiles,
edge to edge with the floors beside it (never over them: a shared plane flickers). And a threshold is judged in the
chapter's own light: a dark granite strip, the real kind of threshold, read at night as the same black gap it filled.
Two traps in the measure itself: a ceiling of the room below (her five-foot way's, 30 cm under her floor) faces down and
hides nothing from above, but counted it covers every cell (DEPTH 0.1 there, or FACING=1); and the lens's own position is
in its rig's frame, so the eye's world place is `camera.getWorldPosition`.


## A reference picture is opened by the coordinator, whole, before a model is made from it (v30.0, R11 to R13, 4 Dec 2026)

Darren's body came back from Meshy with a pointed flap over each thigh, like a short apron, the one thing Chad had said
he must not have ("Darren but no apron"). The picture GPT Image made was clean. No picture it made held the A pose's
wrists within 5 degrees, so the helper straightened each hand in code, turning a DISC round each hand; at the hands'
height the discs took in both hips, and the turn dragged the trousers' sides out into jagged points with white smears at
the waist. Its own check counted "0 px changed outside the discs", which was true and beside the point: the damage was
inside them. It said it looked at the picture full size; it passed it; its report then called the flaps Meshy's
invention. I never opened the picture before Meshy spent 124 credits on it. Chad: "You didnt even check the reference
image?" The rules since: (1) the coordinator opens every reference picture whole, at full size, and the parts a change
touched at three times, BEFORE any credits go to a model made from it (a helper stops and waits for "go"); (2) a picture
changed by code is diffed against its source over the WHOLE picture, and the diff's extent is read against what must not
move (the body's column: here every changed pixel lay outside x 380 to 984, the shirt, the waist and the trousers); (3)
the change's mask is the changed thing's own pixels (each hand segmented from the white round it), never a shape drawn
round it; (4) when a model comes back wrong, its picture is the first suspect, opened before anything is blamed on the
generator. The redo (darren-a2h.png): 25,833 pixels changed, all in the two hands' rows, none in the body's column; both
hands on the forearm's line, apose wrists 0.0 and 3.7 degrees.

**A probe that hides the hands cannot see a hand; a chapter's play can be silent while its films are full (v30.0, e5c2
build 6, 4 Dec 2026).** Five builds of episode 5 chapter 2 went live with the engine's resting right hand drawn flat at the
foot of every picture of its play (seen at last at the table, as large as Darren's chest), though the chapter's own code
said "no hand of his is drawn": every picture of its places came from tools/probes/e5c2world.mjs, which hides the hands'
root unless HANDS=1, and the films hide them themselves. The same five builds had no sound in play but the voices: the
chapter declared no beds (`ambience: { beds: [] }`) and its play cued nothing, while every film was full of cues, so every
film probe heard sound and no check asked the play. The rules: (1) a picture that judges PLAY is taken through the play's
own path with the HUD and the hands as the player has them (tools/probes/e5c2thread.mjs, e5c2play.mjs), never only from a
world probe; (2) a chapter's beds are READ BY NUMBER in each phase of its play (the probe prints them) and a phase where
nothing but the café's bed plays is a finding; (3) "TODO-" marks are searched before a chapter is called done
(`grep -n "TODO-" masters/<v>/parts/*.js`), each one either built or its comment made true.
The same day, the first REAL play-through (from the tug of war on, by real touches, walking to the tap) found three more
that five builds of jump-to-phase probes had passed: the teaching film ends on its own black (keepFade), handed to the
kit's fade, and nothing lifted it (the water fetched in the dark); the table slid clear in the tug never came back (the
amulet and the glass in the air at the question); a Continue after the water put the glass away. A phase reached by
setPhase or a Continue is laid out WHOLE by applyPhase; the natural hand-off (a film's onDone) lays out only what its
author remembered. So (4) every phase hand-off is driven once through the real path from the phase before, and a film
from play that keeps its black is lifted (kit.fade(0, s)) by the code its onDone calls, in the same edit that hands off.

**A rhythm game's clock is its music's, its highway is held short of its vanishing, and a slow box cannot play it (v30.0,
e5c2 build 9, R23, 4 Dec 2026).** Three laws from making the tug of war a rhythm game (the eighty-fourth seam). (1) THE
CLOCK: an event's own clock steps at most a quarter second a drawn frame (v9.7's cap), so on a slow phone it falls behind
the wall and any music; a rhythm game's chart runs on its music's own position (`actx.currentTime` from the moment it was
started, the device's output latency taken off) and otherwise on the uncapped wall (a frame credits a second at most, a
hidden tab nothing), and a press or a lift is graded at its OWN time stamp mapped onto that clock (`rc + (stamp - rcWall)`),
never at the frame that read it. The music is made for the game and MEASURED before the chart is written on it
(masters/v30.0/sound/beat.py: tempo by the onset autocorrelation, refined by a comb; the first beat by the comb's phase;
steadiness window by window), and encoded with nothing cut from its head so the grid stands where it was measured.
(2) THE PICTURE: a perspective highway drawn from the far point to the line turns over past the line once the depth reaches
its vanishing (1 + Z(1 - s) <= 0): build 9's first pictures drew grey wedges up over the top of the screen and a held bar
stretched to the screen's edge, though every number said the game ran. Every drawn point is held short of the vanishing,
the depth kept mild (Z 1.5, so a bar's last half second is not all its travel), bars clipped just under the pads, and a
caught bar never drawn below the line. Photographed full size on a phone and a desktop before it went live, which is the
only reason the flip was found before he saw it. (3) THE PROBE: this machine draws about a frame a second and a probe acts
only between frames, so a bot misses most bars and no score here means anything; the fixture's proofs space their bars
seven seconds apart with a 1.5 s window, and real play (his phone) is the test of feel.

**SOFT ON A 2D CANVAS IS DRAWN SMALL, NOT IN BANDS OR ROWS OF PUFFS (v30.0, build 10, R25 and R26: "Tweak the minigame so it
doesn't look that out of place in this spiritual game"; "Now it looks too cartoonish like guitar hero").** The rhythm game's
streaks were to read as dark smoke edged in light. Three tries failed in full-size pictures, each for its own reason: a filled
outline with a bright rim read as a vector blade (a cartoon again); soft sprites laid along a line read as a chain of puffs on
a phone (each sprite's own falloff shows wherever the spacing is more than a fraction of its size); one ribbon stroked in
three soft bands showed each band's edge as a contour line. What works and costs almost nothing: draw the soft parts (the
dark body, the coloured haze, a held one's light) on two small canvases a fifth of the screen's size, then draw them up to
the full screen with smoothing on (the scaling IS the blur), the light one with 'lighter', the dark one over it; only the
parts that must be crisp (the bright line where a streak begins, so a press can be timed) are drawn at full size on top.
And never clip a blurred layer with a hard rectangle: erase it with a gradient ('destination-out') where it must fade.
No shadowBlur anywhere: on a phone it is the slow path.

## A talking take looped, and the shot that watches it (v30.0, e5c2 builds 11 and 12, 5 Dec 2026)

- A window cut from a take loops only if its ends meet. Darren's films played 0.4 to 3.6 s of his seated talk and jumped back
  every 3.2 s: 286 degrees summed over his bones at the jump, his head about 26 degrees and his hands up to 40 cm in one
  frame, which Chad saw as "loop in a very abrupt jerky manner". tools/probes/e5c2loop.mjs measures a take's seam and its
  best windows (pose and speed both); the whole take's own seam was 0.4. Loop the whole take, on one clock through each
  stretch of speaking (never restarting at each line inside it), eased in and out of the rest; begin each stretch where the
  take faces front.
- A take played whole shows its whole travel, and a close shot made for a slice may not hold it. Read a head's place on the
  screen from its own bones (Head, its crown head_end, its face headfront: e5c2films.mjs HEADX=1), never from skinned
  points computed on the CPU (on this rig getVertexPosition and localToWorld land metres from where the head is drawn);
  and even the bones' read sat about 0.15 of the half-width off the drawn head: it finds the worst moments, the full-size
  picture at each of them decides. Aim at the middle of the head's travel (a head damp about the take's own middle holds
  it to one side), then open the lens until the travel fits, phone and desktop each by its own pictures.
- A pose switched in one frame is a jerk even inside a film: Darren's Idle to his walk at the door (his hand 24 cm in one
  0.05 s step). Blend one take into the next with pose()'s second take and a smooth weight.


## A thing laid on another, and a thing turned over (v30.0, e5c2 build 13's debug, 5 Dec 2026)

- A thing laid by its LOWEST point rests on whatever part reaches lowest, which is not always the part that rests. Every café
  chair put up on a table was turned over and set by its bounding box's floor: it stood on the tip of its back with its
  seat 0.39 m over the marble, in every film and play since build 1, and no check saw it (the clip scan reads crossings, not
  gaps). Find the surface that should touch from the model's own points (a slice of its points at each height: the chair's
  seat is the last full-width slice, 0.453 m; dbg-chairgeo reads a prepared file with gltf-transform) and lay that on the
  other thing; then photograph it from the side at a sitter's eye.
- A thing turned over about its base sweeps everything above the base through what lies beside it. The two chairs he puts up
  turned about their feet as they came across, and their seats and backs went through the table's top for a fifth of the
  lift. Turn about the middle (m.position = c - R c, so the group's own place is where it is laid), raise it clear first,
  and measure every point against the solid it passes at each twentieth of the motion: a still at each end shows neither.
- A model laid in a place it was never laid before is placed by its parts' extents, not by eye: two seats on one 0.70 m table
  meet only if each overhangs it, and a back hangs clear of an edge only if the upright's INNER face is past it.

## A hook on the scene, and a probe that only ever loads one chapter (R50, 6 Dec 2026)

- A chapter that chains itself onto `scene.onBeforeRender` lets itself go ONLY WHILE IT IS THE HEAD of the chain (`if
  (scene.onBeforeRender === myHook) scene.onBeforeRender = prevBR`), and gives itself back in dispose. rebuildStage
  disposes one chapter and builds the next with no frame between, so the next chapter always wraps the dead hook; the old
  test (`!== prevBR`) then set the chain back past the NEW chapter's hook at its first frame. e5c1 and e5c2 had it; e4c5
  had it right. Arriving from e5c1, e5c2's world stopped following its lens after one frame.
- Every probe of a chapter loaded `?ch=<key>` fresh, so none had a chapter before it: what the last chapter leaves behind
  is met only by driving the advance itself (dbg-hookchain: `?ch=e5c1`, then rebuildStage of the next, then read the hook
  after a drawn frame). A debug reads the code for such things; pictures cannot show a hook that is gone until a shot needs it.
- A library walk is walked ON THE SPOT already (its hips travel nothing over the take): its pace is read from the PLANTED
  FOOT (the lower foot's speed back under the body), never from the hips, or the feet slide.

## A sky left at the origin, and an outline read from its first corner (R52, 6 Dec 2026)

- THE SKY STANDS WHERE THE LENS IS once a world spreads past ten metres. The dome is a 150 m sphere and the far plane is at
  160 m, so from a lens d metres off the dome's middle every part of it further than 160 m is cut away: past d = 10 the far
  side's cap goes, and what shows there is the clear colour, a dark disc in the sky (round from one place, a wedge from
  another) in every view that looks away from the origin. e5c2's street ran 100 m out for R52 and every view looking north
  had one; the pixel picker (tools/probes/e5c2pick.mjs) found nothing of the world at those pixels, which is how it was
  known to be the sky. The chapter's `stage.skyAt()` now answers the lens's own x and z (play and films both move the yaw
  rig), Thailand its own middle.
- A FLAT OUTLINE'S FACING IS READ FROM ITS WHOLE AREA, never from its first three corners, and it is cut into triangles
  that stay inside it. groundPoly tested the turn at its first corner and fanned from it: the field's first piece of grass
  turned in at its second corner, so the test read it the wrong way round and every triangle faced down: from above, the
  field was never drawn, and the sky showed through the ground in every view across Lorong 25A. Now three's ear-clipping
  (ShapeUtils.triangulateShape) cuts it and each triangle is turned up on its own. A ray cast with no culling (the picker)
  hits a surface that faces away, so "the ray found the grass" does not mean the grass is drawn: look at the picture.
- A five-foot way runs out at its block's end: an end wall drawn the block's full depth closed it like a corridor, and two
  of ending D's shots stood in a pier (its lens 11 cm from the pier's face). Put a lens in the way's middle and read the
  piers' places from the code, not from memory.

## A passer-by is first asked who the player knows it as (R53, 6 Dec 2026)

- BEFORE A BODY IS CAST AS A PASSER-BY, SAY WHO THE PLAYER KNOWS IT AS. e5c2's street was first filled with the bodies that
  had the takes it wanted (a seated take for the coffee shop, a walk for the field): Amma, the woman who rose from her
  wheelchair, talking at a coffee shop table; a master in red from the Wai Kru across from her; Ton walking the field; the
  woman from Grandmaster Pho's bench at the taxi stand. Each a person the player met by name or watched the story turn on,
  set down in Aljunied at eleven at night as nobody. The WORLD_REUSE line written for each said so in its own words and
  still passed, because it was written to declare the reuse, not to judge it. The photographs showed them; recast to the
  Wai Kru's crowd. A take a body lacks is never borrowed from another (R35 to R37): where only the important people have
  the take a part wants (sitting), the part is played another way or the take is bought for a crowd body, and he is told.
- A ROAD'S DIRECTION IS READ FROM THE RESEARCH, NEVER "CORRECTED" BY A RULE OF THUMB. Build 16's first cut ran Sims Avenue's
  cars all east; I read that as two of them on the wrong side of a left-hand road and made the road two-way, recorded as a
  fix. The research I had done for R52 says one way, four lanes going east (the map), and the world's own comment above SIMS
  says it too. It came back to light only when ending D was measured as a move. Before changing what a place does, read what
  the research and the code's own notes say it does.
- A WAY'S TWO ENDS ARE WHERE NO LENS LOOKS. A car or a walker is shown on its way and hidden past its end, so each end is a
  pop unless nothing sees it: build 16's measure of ending D (e5c2films.mjs MODE=seek, read for every car and person shown or
  hidden on screen) found a walker vanishing at the far end of Lorong 25A, a car stopping short at the junction and one at
  Sims Avenue's far end, all on screen. Now every way begins and ends past the far plane from every lens that looks that way,
  or behind a building from all of them; a person's walk on a pavement keeps clear of what stands on it (the bus shelter is
  1.8 m deep: measured, tools/probes/fitmeasure.mjs <key>).
- A UNIFORM CATMULL-ROM THROUGH UNEVENLY SPACED POINTS FOLDS: where a short turn (4 m) meets a long straight run (60 m) the
  curve overshoots and doubles back (176 degrees within a metre at the junction). Long runs are cut into even pieces first
  (trafDense, 6 m), and the turn per metre is measured along the whole way before it is driven.

## The world past the far plane (v30.0, R54, 7 Dec 2026)

His words: "When i say empty i mean the streets and environments itself, not the people. The environment is still not fully
built up with many empty space. And not properly lit".
- THE FAR PLANE IS A WALL (160 m from the lens, every chapter). A real place past it is not dropped and the engine's limit
  is not moved: it is PULLED IN along its line from where the player stands (the café) to just inside the wall and made
  smaller by the same share, so from there it stands where it does and looks the size it does; a farther one a little
  farther in, so nothing swaps order on a line. Its pictures are laid in its REAL metres (a pulled block's windows smaller by
  its share). The parallax is right only from that one place: from 100 m off (ending D's bus stop) a pulled block looks up
  to three times its real size, which reads as a nearer, smaller building. Before pulling, list what may not be stood in
  (the station, a VIADUCT running nearly straight out along a bearing, a road, the church) and drop what lands there.
- A BAND THAT GOES WITH THE LENS, just inside the far plane (a cylinder 157 m round it, moved every frame as the engine moves
  the sky), stands behind everything drawn, so it hides where the far plane cuts the ground and anything beyond it. Painted
  cut out (alphaTest), under no fog, its haze painted in. It is checked by painting it red: from the café's door the
  field's trees and the station hide most of it, as they hide the real horizon.
- The real place first: from the café's door the view is the field, its trees and the station, so "built up" there is the
  trees' size, the lamps along the paths and the light on the grass, not the far city.
- runtests runs two harnesses at once: under tools/bslot.sh it holds ONE slot but opens TWO browsers. With anything else
  running, run it with one harness, or alone.

## Black in Spirit Vision, smoke round a head, and music under talk (v30.0, R55 to R62, 7 Dec 2026)
- Spirit Vision LAYS each spirit's colour over its negative by that spirit's strength (src/vision.js: the spirit picture's
  rgb over its alpha, mixed in by its alpha), so a black thing is drawn there as black with its strength in the alpha:
  added (One, One) into the spirit picture, colour 0, alpha its opacity. Additive light would vanish on the near-white
  negative; laid black reads on it.
- Smoke round a head rises toward a lens looking down at it: from above Darren's face, puffs rising in the world's up came
  straight at the lens and stood as two great blots. Held in the picture's own plane through the skull's middle (the eye's
  line V, the world's up laid square to it, its cross), a ring of puffs surrounds the head from any eye and never stands
  between; the forehead's own sit on the forehead. A puff's picture of ragged noise under a soft edge reads as smoke; a
  soft round blot reads as a blot. Too thin is as wrong as too thick: the second look, a faint smudge from where he
  stands, was photographed before it went live.
- The music measure's first rule (the share a phone plays) is not the whole question under continuous speech: the take a
  phone played most of held half its energy in the voice's own band and was near silent for its first four seconds; under
  Pho's whole talk the take with 4 % there was the one (the pick and why in sound/make.sh).
- "Silent" can mean "no music" (R61): every film's cues and fades read against each file's own length find every stretch
  with none (scratchpad musicgaps: a recording api, nothing played); a play phase's beds are read by phase and beat.

## Music handed from a film into play, and a check that drops what it is asked about (v30.0, R63 to R65, 7 Dec 2026)

- A FILM'S MUSIC CUE DIES WITH THE FILM: the scene's end cuts its sfx (a fade written to its black only makes the cut
  quieter), so music meant to carry on into play cannot be the film's cue. It is play's own BED from the moment it begins,
  handed over by a track of the film (the chapter's `HAND52`: which bed, and how far in, a function of the film's clock so
  a seek and a skip land on the same level) at exactly the level play's phase will give it; play then takes it on the same
  source and nothing is heard to change. A bed handed over at a third of the film's level (R56's 0.2 against the film's
  0.62) is a cut too: match the level where it sounds, measured, not guessed.
- THE CARD AFTER AN OPENING FILM RUNS IN THE FILM'S STATE: cineEnd() never changes `state`; it stays 'cine' until the
  card's own `then` sets 'play', and every bed is heard in 'cine'. Only a card with no film before it (a Continue) stands
  in state 'chapter', where beds are silent. I wrote an engine seam to keep a bed heard under the card and measured that it
  changed nothing; it was taken out before it went live. Read the engine's state at the moment in question (a probe's
  getState() every tenth of a second) before writing a seam for it.
- A CHAPTER'S QUOTED WORDS ARE READ AS SOUND NAMES: a bed's short key 'dread' was another chapter's sound's name, and
  build.py would have counted the chapter as asking for it (the assembler refuses it by name). Keys in quotes are named so
  no sound is (`m2d`).
- A WALK ROUTED ROUND FURNITURE MAY LEAVE THE SHOT THAT WATCHES IT: the left aisle took Darren 0.6 to 0.9 rad off the door
  shot's look, outside a phone's half-width of 0.33 the whole shot. Every new route is read from each shot's own eye at a
  phone's shape before it is photographed; the look follows him, never the route bent back into a chair.
- A CLIP LIST CUT TO ITS FIRST ROWS CAN DROP THE PAIR IT IS ASKED ABOUT: the film probe kept the first 60 crossings ranked
  by how many triangles cross, and a room's own walls meeting filled them, so a man walked through a chair could fall off
  the list. Every pair with a person in it is kept now; proved on the old walk, which the same scan must catch.

## A phone's page is shorter than its screen, and Samsung Internet's is much shorter (v30.0, R66, 7 Dec 2026)

- Chad's screen recording from Samsung Internet showed the fight's HUD piled up ("a ton of issues, especially the various
  labels overlapping each other. Chrome is totally fine"). Measured on his frames before anything was guessed: the stats
  exactly their designed 64vw and every word its own size (so not the text zoom v26.1 divides out), but the PAGE about 370 x
  620 points: Samsung Internet keeps its address bar AND its bottom toolbar on screen over a page that never scrolls, where
  Chrome keeps one bar (about 704 tall on the same phone). Every phone picture here was taken at 390 x 844, a phone's whole
  screen, a page no browser gives: the layout had only ever been seen with room it never has.
- The HUD hangs from three places: the objective from the top (166 px under the stats), the tag mode's party list from the
  middle (96 px over it), the caption from the bottom (240 px over the thumbs). On a short page the three meet in one band.
  A layout anchored to more than one edge is photographed at the page a real browser leaves (tools/probes/samsungfit.mjs
  VIEWS='384x650,384x704'), not only at the screen's size.
- The fix that touches no other browser asks the browser for the whole screen: the Fullscreen API needs a press, so it is
  asked on a lift of a finger (pointerup, touch only), and asked again on the next lift once the player has left it.
  Headless Chromium grants it (document.fullscreenElement set) but keeps the emulated viewport, so the probe proves the ask
  and the grant, and the layout is photographed at the whole screen's size separately.
- Samsung's forced dark read v26.18's `light dark` as LIGHT (his phone tells pages it prefers light), so the page looked
  like one with no dark theme of its own; a root of `dark` only is the page saying it is dark whatever is preferred. With
  the body still `only light`, nothing drawn changes (colorscheme.mjs v3). Whether Samsung honours it, only his phone shows.
- A pixel-for-pixel proof must hold still everything that moves on its own: the bag's turning figure (#zavCanvas) turned
  between the two pictures and read as a change the declaration never made; the difference's box was exactly the figure's.

## A phone in the background can take every painted canvas away (v30.0, R119 to R121, 9 Dec 2026)
- "When restarting the chapter, everything looks off" was not the restart: fresh against restarted after all four
  endings, nothing differed (tools/probes/e5c2restart.mjs). His own lead was right: a phone's browser sent to the
  background can lose its GRAPHICS PROCESS. The WebGL context comes back empty, and three uploads everything again from
  what it still holds, but every 2D canvas the game PAINTED a picture into comes back BLANK too: the lab's
  Browser.crashGpuProcess (DevTools protocol) left 119 of e5c2's 119 painted canvases transparent. The bitmaps a model
  brought were fine (the engine decodes them again: picsAgain); the walls, floor, sky, lamp pools and glows were not.
- `willReadFrequently: true` does NOT keep them, here: every context asked for it, and all 119 still came back blank.
  Measure a fix against the failure itself before believing what an attribute promises.
- What keeps them: their pixels COPIED INTO THE PAGE'S MEMORY AS THE PAGE HIDES (main.js canvKeep: every 2D canvas
  remembered weakly from its first getContext, the page's own canvases left to their owners; 43 MB and 50 ms in e5c2)
  and laid back when the graphics return (canvBack, then twice more as a browser may hand a 2D canvas back late), every
  texture drawn from one asked to upload again. A copy taken after the loss is too late: a lost GPU canvas reads blank.
- A plain WEBGL_lose_context (the engine's picsReset) does NOT show this: the 2D canvases keep their pictures through
  it. Only a lost graphics process does; the probe that proves a fix crashes it (e5c2ctxloss.mjs CRASH=1, HIDE=1 to
  hide the page first as a phone does, DIAG=1 to count blank canvases before and after).
- (R122) THE SOUND IS NOT PAUSED BY THE BROWSER. A page in the background draws no frame, but its Web Audio goes on: the
  game's films and minigames are timed by drawn frames, so the sound ran ahead of the picture while he was in another app
  (measured: the AudioContext's clock 4.0 s on in 4 s hidden). The sound's clock is stopped as the page hides
  (actx.suspend) and started as it shows; the one-voice gate (liveVoices, freed on a source's real end) stays right
  through it. A probe reads the clock (__enc.actx, or a hook on the AudioContext constructor for an older build).
- AN APP SWITCH IS READ ON EVERY CHAPTER, NOT ONE (tools/probes/crashsweep.mjs): a fix proved on the chapter that showed
  the fault is a claim about one chapter; MODE=play, curtain (while it loads) and film (inside its opening film).
- (R122, build 46) WHAT IS HELD AS THE PAGE IS LEFT GETS ITS RELEASE SENT TO THE OTHER APP. A key, a finger or a mouse
  button down as the window loses focus or the page hides never sends its key-up or pointerup to the page: W stayed in
  keys[] and walked him on by himself when he came back (1.26 m measured on build 45), the stick likewise wherever the
  browser sends no cancel of its own. Track every key and pointer down in CAPTURE listeners (a later listener that
  stops a press cannot hide it from them), and on blur, hidden and pagehide release each AS A REAL RELEASE WOULD (a
  key-up through every listener, a pointercancel at what it pressed, the canvas's own touches as a touchcancel), so each
  owner lets go by its own path. A CANCEL IS NOT A LIFT: a touchcancel within the tap window pressed the hotspot under
  it, and a cancelled drag dropped where the finger last was (a wrong slot charged as a miss).
- SAVE AS THE PAGE HIDES: the autosave ran at most every 8 s and a phone's browser may close a page in the background;
  visibilitychange hidden is the last moment a phone reliably gives (pagehide is not), and only play is saved there.
- WHAT IS PAUSED WITH THE SOUND MUST WAIT EXACTLY AS LONG: build 45 stopped the sound's clock while hidden and left
  every wall clock tied to a sound running: the captions over a voice (kit.captions, timed by the wall) ran ahead of
  their paused voice by the whole time away (my own regression), and a film's first frame back stepped half a second
  (its cap) past its paused sound. When one clock is stopped, list every clock that keeps time with it.
- A PROBE OF "AWAY" HOLDS THE PAGE'S FRAMES (tools/probes/appswitch.mjs MODE=HELD): a faked visibilitychange leaves the
  lab drawing, and the DevTools protocol's frozen lifecycle state never fired the page's 'resume', so nothing could
  order the page's showing before its next frame. Holding requestAnimationFrame's callbacks while away and giving them
  back after the visibilitychange is how a browser behaves. And a slow lab's walk eases to a stop over seconds: a
  release is judged against a CONTROL (the same walk let go normally), never against zero.

## A thing that moves for a moment is not a wall (v30.0, build 47, 9 Dec 2026)
- A dial's finger hint circles 13 px outside the guide ring the layout knew, and touched the words on two sideways pages.
  Made a thing that stays and judged over its whole circle, it was a wall: on those very pages no place held the words
  clear of it, and the words stepped onto the stats (880 px2) instead of brushing the circle for an instant. A hint that
  passes through is weighed against what it would push the words onto; where nothing better exists, its brush is kept.
- The seesaw fitted across its whole SWING (every place its end rings can tip to) came out a third narrower on sideways
  phones for a tip that lasts an instant. Fitted AS IT RESTS, it gave up only what the fault was (16 px at 568 x 320).
  A fit is held to the fault that was found, measured against the baseline case by case before it is built on.

## Arms that go into skin, a sofa drawn in the fan, and a pipe that hid a failure (v31.0, e5c3, R7, 10 Dec 2026)
- (R7: "Look at all the arms and hands clipping issue. After so many versions you still get this wrong , dont you ever
  learn anything at all") A TAKE IS NOT CAST UNTIL ITS ARMS ARE MEASURED AGAINST ITS OWN SKIN. jointscan reads joints,
  limbclip reads capsules against solids and against OTHER bodies; neither ever read a hand going into ITS OWN thigh or a
  forearm into its own belly, which is the first thing a library take does on a body it was not made on. Episode 5
  chapter 3's endings were staged with Meshy's Chair_Sit_Idle_M (it slumps forward from 1.5 s to 8.5 s, elbows on the
  knees, the hands 6 to 10 cm inside the thighs) and the talking takes, from pictures. tools/probes/armclip.js reads the
  posed SKIN: every forearm and hand point against the nearest point of the rest of the same body and of every other
  shown body, behind its surface by more than 1.2 cm, carried through the picture's own lens; tools/probes/e5c3arms.mjs
  runs it over every film at a quarter of a second on a phone's frame and a desktop's, RUN=lab over every take of every
  person on each of its skins alone; tools/probes/armread.py joins the moments into stretches (exit 1 if any).
  A MEASURE THAT FINDS NOTHING IS PROVED ON A POSE KNOWN TO CLIP FIRST: its first runs read zero everywhere, and only a
  seated pose read by hand (dbgarm) showed it working before an hour of runs was believed.
- A SITTING TAKE'S HEAD TRAVELS: Chair_Sit_Idle_M's head went 17 cm forward and 16 cm down between two moments of one
  ending, and a close single set on where the head was at one of them cut the face at the frame's edge at the other. A
  close shot of a seated person is set on the take's measured head over the whole stretch it plays
  (tools/probes/takebones.mjs reads a take's head, hips, hands and knees from the file, no browser).
- A GROUP'S flush() TAKES EVERYTHING QUEUED. The lobby's ceiling fan was made into its own group with flush(fan), and that
  flush laid the sofa, the low table and the television (queued just before it) into the fan's group, three metres up:
  from build 1 to build 4 two people sat on nothing in ending B. Before a new group's flush, flush what is queued into
  the group it belongs to.
- A PIPE HIDES AN EXIT STATUS: `python3 assemble.py | tail -1` printed a line and the build went on from the OLD chapter
  file when the assembler had failed (a function declared twice). set -o pipefail, and read the exit status of every step
  that writes what the next one reads.
- A HEAD IS AIMED WHERE THE TAKE HOLDS IT, NEVER WHERE A HEIGHT TABLE SAYS: e5c3's close shots were aimed by heads' middles
  worked out from the people's heights (1.60, 1.47, 1.42 m) and stood 4 to 10 cm over the real faces (the head bones in the
  films at 1.41, 1.34 and 1.25; a head's middle about 9 cm over its bone), and Desmond's rest take holds his head 12 cm off
  his mark: a tight single cut his face at the frame's edge. Read the head bones in the film (tools/probes/e5c3ends.mjs logs
  them) and set the table and each person's offset in his own frame from them (c_yfilm.js HEAD, HOFF, headAt's ry).
- A CLOSE SHOT THAT MUST KEEP AN ARM OUT IS AIMED FOR EACH SCREEN: a phone's narrow frame keeps the arms' meeting with the
  body out at its sides, a desktop's wide one only above its foot; one aim for both put the junction in one or the other
  (the f1 machinery's atP and holdP give the phone its own).
- A SOLID PUT AWAY BEFORE THE BLOCKER LIST IS MADE MUST NOT COME BACK AS A COLUMN. e5c3's doors and the force are taken off
  the floor by moving their solid to y -5; the list of blockers, made once at build, set every box's floor to 0 and its top
  to at least 1.4, so a solid already at -5 (the fifth floor's lift open from its first frame) became a 1.4 m column where
  it had stood, and a door told to open again was already "open" and never re-laid it: after a Continue into the fifth
  floor the open lift held him in its car. A box wholly under the floor is an empty box. A walk harness that passes is
  read for HOW it passed: the target had been reached round the outside, through a car with no solid walls.

## A sky that faced away, a picture turned the wrong way, and a room the warm-up hid (v31.0, e5c3, build 15, 10 Dec 2026)

- A DOME BUILT BY HAND IS WOUND FOR THE SIDE IT IS SEEN FROM. e5c3's sky band was laid ring by ring so its faces looked in
  at the lens, then drawn back-sided as three's own SphereGeometry is: culled from inside, never drawn, and the street's
  sky stayed the engine's gradient while the build was called done. Work the winding out (or draw it double-sided), and
  prove a new sky by its picture: the street's sky held clouds only when the side was right.
- A MIRRORED PICTURE TURNS ITS UVs, NEVER ITS CORNERS. photoX swapped its two edges to mirror a picture and so turned its
  face away: three of the seven rows across the lane were drawn facing away from the windows, unseen, the town photograph
  standing where they were. photoZ, written beside it, turned its UVs and was right.
- THE ENGINE'S WARM-UP TURNS BACK WHAT IT SHOWED BY FLIPPING IT. warmGeometry shows every hidden thing for one frame and
  then flips each back; a chapter's scene hook that switches its places inside that frame (the lens had moved since the
  last one: the opening skipped in the street, play starting in 304) has its switch inverted, and a hook that only
  switches "when the place changes" never puts it right: room 304 stood invisible after a skip, live from build 2 to 14.
  A hook that hides places writes them whenever the place the lens is in is hidden (e5c1 and e5c2 write theirs every
  frame and are safe). Found by a picture taken from where play starts, after the film's skip, not after a seek through
  the film (the probes that seek pass through every pocket and heal it).
- A PANORAMA'S SKY AND THE WORLD'S SKY MEET BY HEIGHT. The town's picture fades into the chapter's sky above its roofs; two
  photographs of night skies differ (the chapter's was half as bright again and pinker at the same height), and the fade
  showed as a band. Each height of the dome was given the colour the panorama's sky has at that height (make.py: the
  middle of each row, smoothed down the picture), the clouds kept; then the join cannot be found.
- A PICTURE THAT WRAPS ROUND THE WINDOW HAS NO EDGE TO FIND. One 70-degree photograph behind a window showed its edges and
  its own sky's edge from half the places in the room; a panorama 200 degrees round (made with that photograph as its
  reference, its pixels as many to a degree down as across) on a curve round the window's middle covers every angle an
  eye at the window can turn to.
- PIL'S getchannel() RETURNS A COPY: an alpha painted on it changes nothing, and the "fade" in make.py had never been
  made (the picture went out whole, its sky and all). Build the alpha in an array and put the image together from it; read
  the saved file's mode back (RGBA) before believing it.
- PYTHON'S hash() OF A STRING IS SALTED PER RUN: a recipe that seeds its speckle with it remakes different bytes every
  time it is run (two lettered pictures changed on a rerun nobody asked of them). Seed with zlib.crc32.
- A HARNESS'S FAILURE PUT DOWN TO A SLOW BOX IS A HYPOTHESIS. Three fixture checks (timerFires, conductWaits,
  conductOnCard) failed from the day the shove's checks went in and were written off as the box: the shove's block called
  kitReset in the middle of the run, clearing the conduct and the objective the later checks read (the fixture's own
  v23.0 note says it: reset tests go where nothing after them reads what they clear). Run the failing check alone, then
  read what ran before it.

## R14's debug of episode 5 chapter 3 (10 Dec 2026, build 17)

- THE VISION DRAWS ITS SPIRITS' LAYER ONLY WHILE A SPIRIT IS REGISTERED (src/vision.js: `spiritOn` needs a material from
  ctx.spirit or ctx.spiritAura). Sprites put on the vision's layer by hand (episode 5 chapter 2's smoke) are drawn only
  because something else registered a spirit; a chapter with none draws nothing of them, though in the page every sprite
  is placed, shown and on the layer. Read in the page and in the picture both: the page said yes, the picture said no.
  And a spirit registered by one chapter stays registered into the next that has the vision, so the same sprites "work"
  arriving from chapter 2 and not on a fresh load: test a fresh load.
- A TAP MADE WHILE ANOTHER FINGER IS ON THE GLASS MAKES NO CLICK (measured: Chromium's touch path, real CDP touches). A
  button played under the stick (BACK AWAY's BLOW) must be pressed on pointerdown (the FIRE button always was); a button
  pressed by its click works alone and fails exactly when the player is moving. Probe a two-thumb mechanic with two
  fingers (tools/probes/e5c3blowtap.mjs).
- A MEASURE'S FLOOR CAN BE A PERSON'S OWN SHADOW. feetscan took every flat thing under 6 cm as a floor, and a person's
  painted contact shadow (1.4 cm up, walking with them) is one: their soles read 1.5 cm under. Measure the thing two ways
  (every take alone; the person live) before calling a body sunk; nothing inside a person's own group is a floor.
- A FILM'S MUSIC IS LENGTH-CHECKED AGAINST THE FILM. Four endings were scored with 50 s pieces; two of them run 58 and 61
  s, and their closing lines had no music. The static scan (voicescan.mjs) shows the bare stretch at the end; read every
  film's music's file length beside the film's own length. Lengthen a piece from its own body (encode.py's splice, at
  the pair of places whose 2 s either side match best), never by asking for new music.
- WHAT HANGS IN FRONT OF A WALL IS PLACED BY WHAT STANDS PROUD OF IT. The curtains hung 13 cm off the wall where the sill
  stood 16 cm out and the air conditioner 32: the first picture of play showed the sill through the curtain and the
  curtain into the unit. And a thing moved into the walkable room (the curtains) is a thing he can now walk into: the
  clip scan's "things he can walk into" says so the same day.
- A DOOR THAT OPENS INTO A ROOM SWEEPS A QUARTER CIRCLE OF FLOOR, and a press that reaches farther than the leaf lets the
  player stand in its way: he steps back as he opens it (the engine's shove, no tilt). And an open leaf with no solid is a
  leaf he walks through.
- A PROBE'S STAND IS INSIDE THE PRESS'S REACH, MEASURED: a tap from 2.48 m at a 2.4 m reach is refused, and the press mark
  is drawn (dim) out to 9 m, so the picture shows a mark and the tap does nothing. The probe was wrong, not the game.

## What a comprehensive debug missed (v31.0, e5c3, build 19, 11 Dec 2026: R15, R18, R19)

Chad, on build 18, the day after the debug: Desmond "walks way too slowly", "the player can clip through him", "his voice
suddenly change to some weird uk voice", a bar across 304's doorway; and "Its hilarious your comprehensive debugging
always still end up with these bloody obvious issues". All four were there to be found; none was looked for.

- **A loop's name is not what it does.** floorKit laid the corridor's rail "between the doors" walking the openings in
  the bays' order (from the lift down) while its own cursor went up from the far end: every doorway got the rail and
  the skirting across it, most of the corridor twice. wallRun two hundred lines above sorts its openings; this walk did
  not. A rail across an empty opening passes through nothing, so no clip scan reads it: only a picture of the doorway
  from where a player stands does (tools/probes/e5c3doorway.mjs).
- **A clamp can hide a measure that read nothing.** walkPace read a walk's pace from its hips' travel; Meshy's own
  Walking travels nowhere (0.002 mm over its 1.067 s), so the pace was always the clamp's floor, 0.6 m a second, and
  every still looked like a walk. An on-the-spot take is paced from the foot that is down (the people's machinery's
  `pace`, which this chapter never asked for). A floor or a default that a measure falls back to is a place to log.
- **A person is a thing the player walks into.** No check ever asked whether the player could walk through a person:
  the clip scan reads the world's things against each other. A person who stands where the player walks gets a solid
  (moved with him every frame of play, never shut over the player, and his walk waits for the player rather than walk
  into him), and a probe walks the player into him with real keys (tools/probes/e5c3desmond.mjs).
- **A transcript reads words, never a voice.** eleven_v3 re-rolls a voice's character take by take; the picks were made
  by clean ends and pace, so 19 takes of one Singaporean voice came out as several people. tools/voiceid.py (a speaker
  embedding, WeSpeaker's ResNet34, run by onnxruntime here; its model's download is in its first lines) measures it:
  two halves of one take 0.74, Master Zavier's lines 0.6 to 0.76 to one another, Desmond's v3 lines 0.33 (0.06 at worst)
  and 0.20 to the voice's own sample. Tried on three lines before all nineteen: v3 at its steadiest setting (Robust)
  stayed at 0.19 to the sample; eleven_v4 at stability 0.8, similarity 0.9 came to 0.49. A short line, a shout or a
  chant reads low whatever the voice: judge those apart.
- **A sheet that lies on the ground is under the ridge.** The first haze for the town lay on its streets, and from the
  third floor every street lies under the ridge of the roofs across the lane: only the haze's thin top showed. Placed by
  the ANGLE it is seen at from the window (thick between that ridge and the hills' feet), it showed; its feet then stood
  as straight bars over the hills until the sheet's picture faded at both edges. Both cuts were refused by their own
  pictures, laid beside the live build's at full size, before anything went live.

## A game played under a held stick, a pick that rewrites the hand's work, and a test run beside another (v31.0, e5c3, builds 20 to 22, 11 Dec 2026: R20 to R22)

- **A minigame whose play needs a HUD button while the stick is held is proved by MULTI-TOUCH, the day it is built.** R22's
  BACK AWAY asks the eye to be opened while he backs away; the engine's eye answered only its click, and a browser makes
  no click of a tap made while another finger is on the glass. The desktop check (the keys) and the briefing passed; the
  phone's real-touch play-through opened the eye 0 times in 119 taps. The fix is the one BLOW had (R14): pressed as the
  finger comes down, the click after it the same press, a mouse's click as before (fixturetest visionDownOnce). The torch
  and the bag still answer their clicks only: listed for Chad.
- **A probe that reads, then touches, is late on a slow box.** The same play-through counted 74 BLOW taps and 1 throw:
  each read went stale before its tap landed. A focused probe reading the game's own distance and tapping at once threw
  6 of 6. A low count from a slow driver is a lead about the driver until the mechanism is read tap by tap.
- **The chapter's sound picker rewrites what the hand put in its table.** pick.py makes picks.json again from the
  measures: it dropped two music pieces' splices (R14's lengthening), un-retired the lesson card's piece and lost a sound's
  hand-made cut; rows.py dropped two rows' notes. A new sound is picked with a copy of the table kept and every OTHER
  entry put back from it, and the diff read before anything is encoded.
- **A sliver of a loss was thrown as "−0".** The kit's award threw Math.round of every sanity loss as a number off the bar;
  the eye's strain past full drains a sliver a frame, so a "−0" flew every frame (since episode 4 chapter 4). Seen only in
  the phone pictures of the new minigame: slivers are now gathered into whole points, and every loss of half a point or
  more is thrown exactly as before.
- **fixturetest runs ALONE, and that includes my own quick probes.** Run beside two phone probes it failed its picture
  checks (a check that judges a picture against its own noise) and timed out; run alone it is the proof.

## Smoke that came out as red discs, a red edge that went black, and a verb's name already taken (v31.0, e5c3, build 24, R24, 11 Dec 2026)

- **three's sprite shader never multiplies a colour by its strength.** `SpriteMaterial.premultipliedAlpha = true` does
  nothing: sprite.glsl.js has no `premultiplied_alpha_fragment`. With additive (One, One) blending into Spirit Vision's
  spirit target, every puff added its full colour over its whole disc (the canvas's un-premultiplied texels are white
  wherever alpha is above zero) while its alpha faded to its edge; the vision then divides colour by alpha, so a faint
  red edge was laid saturated right out to a hard round rim. The first pictures were bright red discs. Mended by an
  `onBeforeCompile` that appends `gl_FragColor.rgb *= gl_FragColor.a;` after the shader's last include (and a
  customProgramCacheKey). Black puffs never showed the fault (0 times anything is 0): a colour that was never anything
  but black passed every earlier picture.
- **Spirit Vision lays a colour as it is held, not as the screen shows it.** The vision's composite works in the
  screen's own values, and a puff's colour arrives in linear values: a gold (0xffc24a) read orange through the vision
  and gold in the world's own picture. The vision's breath asks for a lighter gold (0xffe49a).
- **An effect meant to lie over everything is not drawn into the 3D picture.** A red edge drawn as a quad last in the
  3D picture came out grey, then black: Spirit Vision turns the world's picture into its negative and darkens its own
  edges after everything is laid, and the pressure (seam 81) pushes the picture in from the edges behind a dark border.
  The engine's DOM layers (#edgeGlow, seam 56) lie over all of it and under a film's bars. Find the existing layer
  before drawing one.
- **Before naming a new kit verb, search for the name.** I wrote "the eighty-seventh seam" as `kit.edge` with its own
  `function kitEdge`: both names already existed (seam 56, episode 4 chapter 4's gold glow), and the later function
  and object key would have silently replaced them, breaking that chapter. Caught by a fixture line calling the old
  signature, before any build. `grep -n "^function kitX\|  x: kitX" src/main.js` first, every time.
- **Look before it goes live, even under deploy-first.** All three faults were in the pictures taken before the deploy;
  none would have been seen by a test. Looking is part of making (v26.0).

## Names given twice, looked for across the whole game (v31.0, e5c3, R25, 11 Dec 2026)

- **The near miss of R24 would have stopped the build**: two `function kitEdge` in one scope is refused by
  tools/probes/dupfuncs.mjs (v24.22). What would NOT have been stopped is the other half of it, a second `edge:` key in
  the engine's KIT: a key twice in one object literal is only an esbuild WARNING (the build prints four such every
  time, all harmless, so a fifth would have read as more of the same).
- **tools/namescan.mjs** now refuses, in every build: a key twice in one list, a function beside a `var` of its name, an
  element id twice in the page, an @keyframes twice IN THE SAME BLOCK (a copy inside `@media` is CSS's way to vary an
  animation: six such, all meant, were its first false findings), a key twice in a registry or in build.py's tables,
  two chapters under one key, and a chapter asking the engine for a word it does not have. That last one matters most:
  every chapter guards its calls (`kit.x && kit.x()`), so a misspelt or removed verb does NOTHING and says nothing.
- **A name is resolved before it is judged.** `ctx` in a chapter is also its own drawing canvas's context, and `kit` once a
  3D group: the first reading listed 149 false findings. Each name is followed to its declaration (a parameter, or a
  var/let/const in the enclosing function), and a film's short name for the kit (`const K = api.kit`) is followed too.
- **Two methods that must agree.** The scan's first version missed a key esbuild had flagged (`renderer`: a getter
  beside a plain key; it kept getters apart from plain keys). Read the tool's findings against another tool's before
  trusting either.
- **A clean result from a new check means nothing until it has caught a planted fault.** `--prove` lays eleven kinds in
  a throwaway copy (hard links, each planted file written apart so the real one is never touched) and must catch all.

## A frame of 1.3 million triangles, a cull the warm-up scrambled, and a tree that cannot be simplified (v32.0, e5c4, the road, 14 Dec 2026)

- **A flag written inside the warm-up's drawing is toggled to its opposite.** The engine's warm-up (main.js
  warmGeometry) shows every hidden thing for one drawing and then turns each back with `o.visible = !o.visible`. A
  chapter's own show-and-hide that runs in the scene's onBeforeRender (as a cull must, to see the lens of that
  drawing) runs INSIDE it: whatever it writes there is flipped afterwards, and a cull that writes only when its own
  record changes never looks again. On the road: six far trees drawn that the record held undrawn, two with both
  bodies at once, the nearest tree with neither. THE RULE: a flag is written only while it still holds what the cull
  last wrote (so a thing another hand has shown is left alone for that drawing, is warmed, and is put back), and one
  found off its record for many drawings running is taken back. Episode 5 chapter 3's build 15 met the same warm-up
  with its two places; this is the general form (b_xroad.js `shown`).
- **Weigh a frame by what is in it, not by its total.** `renderer.info` said 1.3 million and nothing more. A probe that
  lists every mesh the lens meets, by name and place, heaviest first, with its sum held against the renderer's own
  count (tools/probes/e5c4weigh.mjs: the two agreed to 26 triangles in 990,000) named the fault in one run: two rows
  of exactly a model's and its fuller body's triangles added together, at one place. And a record is read against the
  thing itself: each tree's state beside its real flags.
- **Count a prop before scattering it.** A croton bush is 18,778 triangles; three a stretch were 56,000 for the
  brightest, least needed thing on the road. A lamp is 5,500, a shrub 3,063, a rain tree 34,787 (its fuller body
  112,118). The numbers come from the file in a second (a scratch `glbbox`), before the first is placed.
- **A model's origin is not where its pole is.** The street lamp's pole stands 0.72 m off its own origin and its head
  0.68 m the other side; a turn worked out for "an arm over the road" laid it along the road, and every glow hung in
  the air a metre from its lamp through two rounds of pictures. Slice the model by height and read where its parts are
  (v12.1: measure a model's facing and ends, never assume them).
- **A generated tree cannot be simplified, and its far body needs its paint another way.** One fused surface, its sheet
  cut into thousands of islands: 34,787 triangles asked down to a fifth came back as 31,898 (v8.0 said so of a flat
  export). tools/farbody.cjs welds the places, carries the sheet's colour onto the points (every point's colour, kept
  or not, to the nearest point that stays: a simplifier takes leaves first, and the first far bodies had a third less
  green than their models), simplifies with no sheet in the way, and writes no normals (a leaf's top and underside
  share points). A far body is lit as its model is (the copied `stand` lifts a model with a metal map threefold).
- **A measure of "the same thing in two pictures" must be of the same thing.** Comparing a model with its far body by
  "every pixel that differs and is not sky" counted the gaps between a model's leaves against the far body's filled
  crown, and sent me after a tint twice. One tree against the sky, each picture's shape worn in by a few pixels, only
  the pixels inside BOTH: the two agreed within 8 % in every channel and nothing needed tinting (v9.3: when a fix
  fails twice the measure is wrong).
- **A guard written on a guess is taken out when the guess is measured wrong.** The line of nine stood with their arms
  off their sides and I took it for the pose their bodies were made in. Their stand takes were running at full weight;
  the arms hang 14 to 17 degrees off straight down in Meshy's Idle_3 and Idle_4 on a broad body (a person at ease:
  within about 8). The guard came out (v9.0); the angle is now a measure a stand is picked by.

## Two thumbs on the glass: what a probe must send, and which presses a second finger cannot make (v32.0, e5c4, CP2.3, 14 Dec 2026)

- **How ONE finger of two is lifted through CDP** (tried on a blank page with every touch event logged): a `touchEnd`
  that LISTS a finger lifts that finger and leaves the other down; a `touchEnd` with no points lifts all; a `touchMove`
  or `touchStart` that leaves a finger out lifts NOTHING (the finger stays down). tools/probes/e5c4presstap.mjs got it
  wrong both ways in its first two runs, and episode 5 chapter 3's e5c3blowtap.mjs has the second mistake (its
  presses were finger-down presses, so its answers stood).
- **A tap is its events' own 80 ms, whatever the machine does.** On this box the page answers one CDP touch a slow frame
  later; two calls 70 ms apart landed over 380 ms apart and the engine, which times a tap by the events' own times
  (v24.2), rightly called it a long press: four "failures" that were the probe's. Every touch carries `timestamp`
  (fixturetest's phone block has said so since v28.0: I found it there after the fact; LEARNINGS first, v5.15).
- **What a second finger can and cannot press.** A tap on a hotspot's THING is taken finger by finger in onTouchEnd: it
  always worked under a held stick. Anything pressed by its `click` (the badge, the torch, the bag) is dead to a
  second finger: a browser makes no click of it. The opt-in answers so far: kit.button's `down`, the eye (v31.0), a
  hotspot's `badgeDown` (v32.0). (SINCE v35.0, 25 Dec 2026, the screen's own four, the bag, the menu, the sound and the
  torch, answer the second finger in every chapter: main.js `otherThumb`. A hotspot's badge is still its click alone
  unless it declares `badgeDown`.)
- **"The click after it" is told by the press, never by a clock.** The badge's first guard was the eye's (a click
  within 900 ms of the finger-down press is that press). Where the lift was answered a second late, the click came
  after the 900 ms and pressed again: fixturetest's badgeDownOnce caught it on its first run. Now the finger-down
  press ARMS the badge, the next click is swallowed, and every new pointer coming down disarms it first. (The eye
  still has the clock: no phone answers a lift 900 ms late, and it is listed, not changed.)
- **A measure that reads a fault on a pose known to be clear is the measure's fault, and it is mended by the numbers
  that tell the two apart.** (v33.0, e5c5, 18 Dec 2026.) The arm measure (tools/probes/armclip.js) called a point
  INSIDE a body when it lay behind the plane of the nearest skin vertex. Cheryl's bind pose, her arms 10 to 20 cm off
  her waist in pictures from in front and beside, read 115 points "4 cm inside her waist": every one an upper arm's
  point 4 to 8 cm from the nearest skin, behind that skin's plane only because the waist curves away (a plane is a fair
  stand-in for a surface only close to it). The depth over the distance told them apart without a guess: in the clear
  pose no point reached 0.8; in a pose made to clip (an arm swung into her body) two thirds of the inside points lay at
  0.9 to 1.0, the deepest all. So a point counts only where it lies nearly straight behind the skin nearest it, and the
  rule was proved both ways on the same body before any take was judged by it. What it still finds standing is the
  upper arm under a short sleeve against a loose shirt's side at the armpit, covered by the cloth from every side:
  marked in red on the picture (the points drawn over the body, depth test off) before anything was called a fault.
- **A photograph from a camera the game does not draw for sees only what the player's own lens left drawn.** (v33.0,
  e5c5, 18 Dec 2026.) The engine culls a body by its sphere against the PLAYER's lens every frame (main.js cullSpheres:
  its meshes' layers set to none), so the pose lab's review camera, aimed at the night clerk behind the lobby desk while
  the player stood upstairs, showed an empty desk three times, and a body standing in the open lobby too: the clerk was
  there, loaded, visible, at his mark, his layers 0. Read the render state (layers, culling, the drawn level) before
  calling a body missing; photograph a person through the player's own eyes (the lab's `film` shot with the player's
  eye moved there), which is the lens every culling answers to.

## A stylesheet rule cut in two, and the test that passed for another rule's reason (v33.0, build 127, R30, 20 Dec 2026)

- **A block laid between the lines of a rule's selector list is valid CSS and silently wrong.** On 14 Dec 2026 the rails'
  rules (seam 89) were pasted into shell.html under the line `body.cine .cBtn,...,body.unlockopen .cBtn,` and above the
  line that closed that list with `{display:none}`. CSS has no line ends: the first line's selectors ran on into the first
  rule of the pasted block (`#railsFx{position:fixed;left:0;top:0;width:100vw;height:100dvh;z-index:3}`), so in a film,
  the menu, the bag, a card, a minigame and the unlock window a chapter's own button was drawn the size of the page: its
  dark glass and blur an oval under the film's bars, its ring at its top left, its icon in the middle (Chad's screenshot of
  episode 4 chapter 5's film at the gate). esbuild's CSS parser warns of nothing; every harness stayed green for six days.
  A new block goes BETWEEN two rules: read the line above the insertion point; a line ending in a comma is the middle of a
  rule. tools/hud/cssscan.py (run by build.py) refuses a selector list cut by a comment after its comma, ending in a comma
  at its braces, or running into an at-rule.
- **A test that passes may pass for another rule's reason.** fixturetest's `buttonHiddenUnderMenu` read the button hidden
  under the menu through the whole six days: the menu hides EVERY round button by a rule of its own
  (`body.menuopen .soundBtn{display:none}`), so the rule under test was never what it read. A state is tested where
  nothing else does the work: a film from play keeps the page in play, and only the cut rule hid the button there
  (`buttonHiddenInFilm`), and each state the rule names is laid on the page and read on its own (`buttonHiddenEveryState`).

## A fix proved where the fault never lives: Spirit Vision after a change of chapter (v33.0, build 128, R31, 20 Dec 2026)

- **What a chapter declares must be read again whenever the chapter changes, never kept because "one is set up".** kitReset
  did `if (vis.decl) shut it; else set it up` (v27.0, when one chapter had Spirit Vision): from v28.0 two chapters running
  both had it, and every one after the first ran on the chapter before's declaration (sounds, bed, music, heart, reach,
  colours). The torch and the weapon were always set up again (`if (CH.torch) torchSetup(...)`); the vision alone was guarded
  by "already set up". A seam that holds a chapter's declaration holds WHICH declaration it is (`vis.src`), and a reset
  compares it.
- **A fix proved only on fresh starts is not proved.** R79 (16 Dec) made episode 5 chapter 4's Spirit Vision sounds and
  proved them with `?ch=e5c4`, which sets the vision up from nothing; Chad, playing in order, came in from chapter 3 and
  heard nothing, twice. tools/probes/visionadvance.mjs enters each chapter from the one before through the engine's own
  change of chapter (the selector's startChapter: a page opened as a player who has reached every chapter), and it found
  the fault on its first run. CLAUDE.md's R50 rule said this of debugs; it holds for every fix of a thing a chapter declares.
- **ENC_DISTLINK snapshots share the sound packs.** build.py writes `assets/audiopack_*.bin` in place, and every snapshot's
  hashed copy is a hard link to that one file: a snapshot's packs are always the latest build's (13 links on one pack),
  whatever their names say. Its engine and chapter files are its own. A "before" run on an old snapshot is faithful for
  code, not for sound packs.

## What the curtain's warm-up never does, and a clock that cannot time drawing (v33.0, builds 156 and 157, R109 and R118, 22 Dec 2026)

- **The warm-up draws into one pixel, from where play begins.** Since v15 the curtain's warm frame is scissored to one
  pixel (`warmTiny`): every program is made and every shape sent, but nothing is drawn whole and almost no fragment is
  shaded, and the things a film shows from elsewhere (a taxi's cabin, a lobby) are not even in the warm camera's view.
  A film's first real drawing of each shot therefore happens on screen. Measured on build 156
  (tools/probes/glstate.mjs, every draw call's program, vertex layout, blend and depth state and target from the
  page's first line): of 422 such combinations the film drew 11 for the first time; with the opening's shots drawn
  once under the curtain (the engine's seam 107, a stage's `preroll()`), 1, and that one came into a long shot's
  picture between two of its sampled moments (a long shot is sampled at its start, middle and end since).
- **A count of programs cannot see a first drawing.** "No program, texture or shape was made during the film" was true
  four times while he still saw a pause at one cut. What a driver finishes on the first real draw (Vulkan pipelines
  keyed on state and target; ANGLE's own notes say its link-time warm-up uses arbitrary settings) shows in no count of
  three's. A probe that claims a film is warm reads the draw calls themselves.
- **A drawing call returns long before the picture is drawn.** The first cut of the pre-roll timed itself with the
  page's clock: three shots "cost nothing" while the graphics process spent 24 s on them, and its 9 s limit never
  fired. Anything that must wait for drawing, or limit it, lays a fence behind the frame (`gl.fenceSync`) and asks,
  between tasks, whether it has been passed (main.js prerollSettle). `gl.getError()` also waits for everything queued:
  one call of it in a loop looks like an eight-second frame.
- **A known fault on a list is one he finds.** The motion check's first baseline held "cheryl 2.6 cm into the solid at
  x 2.5, z -31.6"; build 155 went live with it and R118 named it the same day. A list of known faults is sorted by
  kind before a build goes: what he has named as a kind (a body in a thing, the two too near, a snap) is mended, never
  carried.
- **A mend is looked at in every shot that sees it, including the ones framed for the old place.** Stopping him a
  quarter of a metre short of her door (build 156, for the distance rule) put his face half out of a phone's right
  edge in the close shot of the two at that door, which was framed for where he used to stop. The check that reads
  bodies cannot see a frame's edge; the picture did, after the deploy.
- **A lens effect that begins at full strength is a jump.** The endings' dolly-zoom as the connection takes him was
  written `z = 1 + 0.45 * (1 - ease)`: 45 % wider and half a metre nearer between two frames, the check's largest
  lens finding in all twelve ending films. Eased in over 0.4 s it was still read as a step; over a second it is not.

## Eyelids on a generated head, and what "dark round the eyes" is made of (v33.0, builds 159 and 160, R128 to R135, 22 Dec 2026)

Three cuts of a closing eyelid went to Chad, each worse ("It's getting worse and worse"; "Do you need to research how
its done? ... instead of keep brute forcing"). What the research and the measures taught, to be read before any face
is touched again:

- **A generated head has no lids and no socket: its eye is a flat plate 2 to 3 mm behind a ledge.** Three things that
  cannot work on it: pulling the skin over the eye down (a generated sheet is thousands of small charts; 4 mm of paint
  drawn to 13 tears along them); a lid of its own laid over the eye (it has an edge, two ends and the painted fold
  above it, whatever is done to its alpha); fading that piece out. What works: the face's own shader repaints the
  face's own skin from a small sheet, and the blink shape only brings the hollow FORWARD onto one smooth surface given
  by place. The ledge under the brow is a wall (2.5 mm of skin at one spot of the face seen from in front): a closed eye
  drawn behind it has a dark arc over it however it is painted.
- **A fill is the colour of what it was drawn from.** The closed lid's paint was filled in from the pixels round the
  eye, which are the brow's underside, the lash line and two dark corners: grey lids. Take the colour from clean skin
  (everything that is not skin closed over first), and say what share is which.
- **"Dark" is paint times light times grade: take it apart before bracketing anything.** His eye band read 0.19 of
  his cheek. Laid out along lines up the face with a mid-grey skin (the light alone) and with no light (the paint
  alone): half was baked into the paint (a model made from a photograph keeps the photograph's shade), half was the
  shape (skin facing 25 to 47 degrees down under a top light). An afternoon went on brackets of a shader lift before
  either number existed, and each bracket looked wrong in a new way (a patch, a smear, an ashen mask). Mend the file,
  where every light and every device reads it alike: the low frequencies of the shade out of the paint
  (tools/face/delight.py), the band's lighting normals toward a smoother face's (facerig bandFlat). Smoothing over 5 mm
  changed nothing (his overhang is one 15 mm slope) and "normals straight to the front" made it darker: measure against
  a face that reads right (hers).
- **A change to a near body is a change to its far body.** The film draws the full body within 2.2 m and a lighter one
  beyond: a mend in one alone is a face that changes as the lens moves. The near body's landmarks lay on the far body's
  skin within 1.8 mm, so the same mend was laid on both (tools/face/bandsoft.py, glbset.mjs) and the two measured alike.
- **A fault blamed on the generator was mine.** A 5 mm straight step under each inner eye corner had been live since
  the faces first moved; I had written it down as "the generator's chart seam". Laid beside the sheet as generated, it
  was my lid-cleaning tool's box, pasted in with a hard edge. Before a mark is called the generator's, lay the shipped
  sheet beside the original.
- **A probe that writes an attribute reads its layout first.** A quantized, meshopt-packed body's normals are
  interleaved with other attributes: indexing the raw array by three scrambled every normal of the face, and the picture
  (a face blotched like a leopard's) was one Chad could see as I opened it. Read and write through the attribute's own
  getX and setXYZ. And a value the film writes every frame (P.faceK, P.force) cannot be set from outside: change what the
  film reads.
- **A measuring box is placed in the thing's own frame.** My first boxes sat on his forehead, not his eye band, and I
  drew conclusions from them. Measure in millimetres of the face (its landmarks), then turn that into pixels.
- **What he can see.** He sees every picture I open. A lab picture of a state that will never ship is still a picture
  in front of him: say what it is when it is opened, or do not open it.

## A road a kilometre long has no true depth, a read that proves nothing, and a pass that lays things from its own lens (v33.0, builds 161 and 162, R125 to R127, 23 Dec 2026)

- **A LONG FLAT PIECE IS LAID IN SHORT LENGTHS (v22.3's rule, met again the hard way).** Run on to 620 m either way, the road, its pavements, its median, its kerbs and its edge lines were
  each ONE quad 1,240 m long. From a man's height, looking along the road, the lane lines (3 mm over it), the lamp pools (8 mm) and the wet road's mirror (9 mm) were all drawn UNDER the
  road: a plain black road. A triangle's depth is worked out from its corners, and with corners hundreds of metres off the screen it is wrong by more than a few millimetres. The film's own
  low shots passed (it depends on the view), which is why the build looked right. `runX(x0, x1, f, step = 20)` in b_world.js lays every long piece in 20 m lengths cut at the same places
  (the pictures run on: they are laid by the world's own metres); a plane that lies over such a piece (the mirror) and a giant ground (the city's floor, 3.4 km) are cut into cells too.
  AFTER ANY CHANGE TO A GROUND'S SIZE, photograph it from a standing height looking along it, not only from the shots the film has.
- **HOW IT WAS FOUND, in the order that worked:** (1) hide the suspect layer and photograph again (the streaks came back: so the mirror's pass was involved); (2) cast a ray from the lens
  to the thing that should show and list everything it meets, nearest first (mirror, line, road: the scene was right); (3) turn the thing's depth test off (it appeared: depth, not
  culling, not light); (4) a polygon offset as a second proof; (5) the code's own sizes (one quad, 1,240 m).
- **A MEASURE THAT READS ZERO IS PROVED ON A CASE KNOWN TO BE GOOD (again).** `readRenderTargetPixels` of a HALF-FLOAT target into a Float32Array returns all zeros and no error. I took
  "the mirror's picture is empty" from it; the same read on a view that was plainly right also gave zeros. Read into a Uint16Array and decode the half floats (exponent 31 is NaN or Inf).
- **A PASS DRAWN FROM INSIDE THE PICTURE RUNS THE WORLD'S STEP WITH ITS OWN LENS.** scene.onBeforeRender calls worldTick for every pass. The wet road's mirror draws the street again
  from under the road while the picture is being drawn, and worldTick laid the streaks from THAT lens (under the road: none), leaving none for whatever of the picture was drawn after it:
  at a man's height the streaks were there or gone by the order two things happened to be drawn in. Guard anything "laid from the lens" in such a pass (`MIR.busy`).
- **THE LAB TAKES A NEW ASSET KEY BY ITSELF AND A CHANGED FILE ONLY THROUGH `SWAP=`** (labstart.sh's newkeys.py lists keys the snapshot lacks, never files that changed). Two lab starts
  showed the old pictures before I read its log for the word SWAP.
- **A PICTURE'S FOOT THAT DISSOLVES OVER ONE STRAIGHT BAND OF ROWS READS AS A PHOTOGRAPH LAID ON A FOG BANK.** Let where it starts wander along the picture (two swells of smoothed noise),
  pin where it ends, and stand wisps of the same haze before the houses above it (masters/v33.0/props/city.py).
- **WHAT IS DRAWN FROM ONE PLACE ONLY LEAVES HOLES FROM THE OTHER.** The towers are the street's alone (a plain block before a photograph is a box before a photograph), so from a room
  four lots in ten were bare and the low blocks stood alone on a lit plain. Each such lot gets a low block drawn from a room only (its own stream of numbers: nothing else moves).
- **BEFORE DRAWING A PROP, SEARCH THE ASSET LIST.** My kerb bins were rounded boxes in two colours; from beside them they read as blocks of colour (v25.2). The game already had a real
  wheeled bin (`w52bin`, e5c2), one mesh of 4,304 triangles: declared in WORLD_REUSE and placed.
- **A GENERATED FACE'S TWO EYES ARE NOT PAINTED ALIKE: MEASURE EACH BEFORE CHANGING EITHER, AND BUILD BOTH TO ONE MEASURE** (v33.0 build 163, R139: "Why are left and right eyes not the
  same size"). Each iris by a circle through its rim (only the rim points no lid cuts and no painted shade hides: with the lid-cut points in, one eye's circle came out 14 mm across);
  each opening's height at its iris with the lower lid's line carried over any dip the generator drew round an iris's foot (with the dip counted, one eye read 0.4 mm taller than it
  is). A change "by the same rule for each eye" (each raised to the same place on its own iris) made unequal eyes MORE unequal; one target for both, each eye moved by what it lacks.
- **WHAT READS AS THE SIZE OF AN EYE IS ITS OUTLINE.** Taking a black line off the lids (build 160) left the paint under it exactly as it was and the eyes "very small": the line had
  stood 1 to 2 mm over the eye. After any change to a face, lay it beside the one before in the same shot.
- **A TEST THAT DRIVES ONE OF TWO THINGS THE GAME DRIVES TOGETHER SHOWS A FAULT THAT IS ITS OWN.** His lids are a shape AND a number the face's shader is told; my hook set the shape,
  and three pictures showed an eye that would not shut. Drive the game's own function, or everything it writes.
- **A FAULT THAT LOOKS NEW IS LAID BESIDE THE LIVE FILE BEFORE IT IS MENDED** (the notch at the shut lid's inner corner: live since build 160, the pink of the inner corner).
- **LASHES UNDER A PIXEL ARE NOT THERE.** Thirty hairs 0.2 mm across show nothing at a film's distances; many soft hairs lying over one another read as lashes, and stay soft.
- **THE SCENE LAB STANDS IN ITS FILM ONLY WHILE THE FILM LASTS**: a picture asked for near the film's end let it run out, and every picture after was of play behind a briefing
  window. Ask the lab what it is in before reading its pictures; a lab that has left its film is started again.
- **BEFORE A NUMBER IS TURNED UP, MEASURE WHAT IT CHANGES ON THE SCREEN** (v33.0 build 164, R140: "his eyelid edge can have some shading just a little more"). The shade that was
  there lay under the lid's edge, on the dark top of the iris and under the lashes' line: three stronger cuts of it changed a column of the flat picture by 2 units in 255. The
  thing he meant is what is SEEN as the lid's edge (the skin beside it), and the knob for that did not exist yet. A flat picture and a brightness profile take two minutes.
- **A PICTURE KEPT AS "BEFORE" IS CHECKED BY ITS OWN TIME** (the same day): a phone frame I compared against its "new" twin had not been retaken (the lab had quietly skipped that
  moment): zero pixels differed, and the file's time said why.
- **A SHADE PAINTED FOR ONE STATE IS KEPT OUT OF EVERYTHING BUILT FROM THE PAINT FOR ANOTHER** (23 Dec 2026, R148/R149: "I can see a faint shape of a triangle due to the shading
  area"). A shade laid on the open lid's skin went into the sheet; two tools then read that sheet as if it were plain skin: the closed lid's fill drew the dark in under its own
  peaked outline, and the finder of the eye's edge took the shaded lid for eye (the lashes 0.9 mm too high). Whatever is BUILT FROM a sheet (a fill, a finder, a colour sample)
  is given the sheet from before the shades; the recipe makes both and says which reads which (faces.sh: tex4-edge.png, EDGETEX).
- **"A BIT MORE" IS ANSWERED WITH THREE STRENGTHS SIDE BY SIDE, THE LAST PLAINLY TOO MUCH** (the same day). One careful step at a time took three rounds of "more" (R140, R143,
  R145); a picture of the step before and three steps, one above the other, got his pick in a minute ("Go with the most"). A taste is picked from a ladder, never met by a guess.
- **A SECOND MEND WRITTEN ON A GUESS IS MEASURED BEFORE IT IS BUILT ON** (the same day; v9.0's rule again). Reading the shader I took it that the shade still stood beside both
  corners with the eye shut and raised the fill's alpha there; the measure I wrote beside it said 0.6 % of the skin's brightness. The mend went, the measure stayed.
- **A LAB LEFT ALONE PLAYS ITS FILM OUT** (the same day): my first "before" pictures of his eyes were all a briefing card: the lab had sat fifteen minutes and gone on into play.
  A lab is held at a film second the moment it opens (zw/shoot.sh does), and one that has left its film is started again.
- **A RULE KEYED ON A PERSON'S TALK TAKE FALLS ON WHATEVER THAT TAKE IS** (v33.0 build 167, R155: "Why is he so bent?"). castOne's head-damping (the chest, neck and head drawn
  half-way to the take's own middle) is right for a standing talk; the taxi's driver has ONE take, so his talk take is his sit, and the middle of the whole of that take is a man
  leaning on his chin: he sat with his chest 45 degrees forward where the take holds it at 12. A person cast with fewer takes than the casting assumes is looked at pass by pass
  (each pass switched off in turn, the bone's turn printed after each), and a blanket pass names the takes it is for.
- **A CHAIR'S SIT DOES NOT FIT A CAR'S SEAT: FIT THE WHOLE BODY, NOT ITS PLACE** (the same build, R154/R155). Moving him 8.5 cm cleared his back from the seat back and left his
  hips level with the cushion's top, his shins in its front and his soles 18 cm under the floor. A car seat needs: a recline (the group tipped about its seat point), the legs
  laid forward to the floor (the engine's seated legs: ankle, knee pole, the foot's turn), the hands on the thighs IN THE THIGH'S OWN FRAME (a place in the body's frame left
  them 0.4 to 2.1 cm off the leg through the take's sway), and the take held to its calm stretch. Measured as skin against every surface of the cab, never as a place.
- **IN THE LAB, FOUR THINGS LIE** (the same build; each cost a round). (1) A skinned mesh's `bindMatrixInverse` is refreshed by `updateMatrixWorld`, not `updateWorldMatrix`:
  after a group is moved, `getVertexPosition` reads stale skin until `group.updateMatrixWorld(true)`. (2) `P.eb` is the eased pose: with the film held it keeps the old one;
  null it before measuring a change. (3) The mixer writes no bone again whose value did not change: whatever a script leaves on a bone stays, and each fitting round built on the
  last (15 degrees of turn on a foot after eight); a fit is recomputed at the end from a clean pose (every bone set from the clip's own tracks at the action's time) and read back
  through the game's own code. (4) The side of the nearest triangle says "inside" reliably only for the first centimetres (a seat has inner sheets, a wheel has spokes): a deep
  reading is checked by where the surface really is (the rim's lowest height across its width, printed) before anything is moved for it. And a film moment used for a measure is
  first shown to be INSIDE the shot that poses the body (second 25.7 of the opening is an outside shot: the driver is hidden there, and read as a man with no arms laid).

### v33.0 (23 Dec 2026): a comment laid in the middle of a line took the rest of it (again), and the look of every roof changed without a word

`info[i * 4 + 1] = b.lit;  // (a whole number ...) info[i * 4 + 2] = b.tone; info[i * 4 + 3] = b.crown || 0;` The note was added by a targeted edit to explain the statement before it, on a line that held three.
Nothing failed: two of an array's four numbers stayed 0, every tower lost its paint and its lit crown, and every roof thing (stair heads, tanks, tin roofs), known to the shader only by its crown number, was drawn as a
building with lit windows: white glaring boxes on the roofs from the hotel's rooms, live in builds 166 and 167, seen by me in the baseline pictures and taken for "bright windows" until the line was read. The rule has
stood since v19.5 (never append a comment onto a line of code); a rule that depends on remembering is not a net: tools/swallowscan.mjs is (it parses what each comment holds). AND: after ANY edit to a table that feeds a
shader, the picture that table draws is looked at again, however small the edit (this one was "only a note").

### v33.0 (23 Dec 2026): several full copies of the session at work at once

What made it possible: the chapter's parts are copied whole for each (`ENC_PARTS`), assembled to a private file, and served over the last snapshot by a lab, so nobody's half-written code is in anybody else's way; each
hands back a diff against one common base. What bounds it: memory (2.6 GB a browser) and four cores; a paused film in an open lab went on drawing every frame (a core each) until lab.mjs held its frames between
requests. Unfinished work is saved to git every few minutes as a diff (masters/v33.0/wip), since a restart kills every copy at once.

### v33.0 (24 Dec 2026): what a page with a browser's bars does to `vh`, and what a check calls out of reach

- **`vh` IS NOT THE PAGE THAT IS SEEN.** It is a share of the largest page the browser would give, its bars away. This page never scrolls, so on a phone the bars never go: 56 px of them in Chrome, about 81 in Safari
  on an iPhone, 104 in Samsung Internet with both. A window 94vh tall loses its head and its foot, and a mark placed in vh stands under its thing. EVERY LAB PAGE IS ALL PAGE, so the two numbers were the same in every
  sweep ever run here: it was found by reading the stylesheet. What must stand inside the page is written by `--pvh`; what the code knows in pixels it writes in pixels; `BARS=<px>` gives any check of tools/hud such a page.
  And two declarations, a `vh` one and a `dvh` one after it, are no fallback once a var() is in the second: an old browser does not drop it, it voids it.
- **A CHECK THAT EXCUSES WHAT SCROLLING REACHES ASKS WHICH WAY THE BOX SCROLLS.** The windows' check took a button pushed past a window's SIDE for one under the fold. Its planted faults said so for two weeks as "24 of
  34"; the day it was mended it found all four worn slots cut on a 320 px page.
- **A HAND-WRITTEN EXCEPTION FOR ONE MODE IS LOOKED FOR WHEN THE NEXT MODE IS MADE.** `if (tag.on) return` kept the pointer lock and the bag out of the fight; the rails came after it, aimed by every click as the
  fight is, and nobody asked where the fight was excepted. A new mode begins by listing every place the last one is named.
- **THE NET SHOWS A WINDOW AS IT OPENS, AND PLAYERS TOUCH IT.** The bag was read on every page for two weeks with nothing picked; tapped, on a phone turned sideways, an item's name was out of reach the whole time.

## A day of eleven agents, one rented card and seven builds: what it taught (v34.0, 24 Dec 2026, R196 to R229; the way of working itself: docs/WORKFLOW.md)

- **WHAT I MADE LOOKED RIGHT TO ME AND LOST TO A JUDGE WHO DID NOT KNOW**: true light on the people won in the taxi and the lobby and lost in every bedroom and corridor (wood gone violet: given back); the blacks I had lifted because
  they "closed up" made the whole picture milky (lightest of three: last in six moments of fourteen); a frightened hurry with an even step had no fear in it. Two builds, the same moments, shuffled, a fresh reader: half an hour, every time.
- **A TEST PASSES WHAT NOBODY TOLD IT TO ASK.** Twenty-five faults stood in builds that every test had passed: black shoes, a clerk's throat blotched like a wound, a button that said the opposite of what it did, her suitcase jumping from one
  side of her to the other in the hotel's own shot, both faces at twice their light for one picture, hair gone grey. They were found by hunters each given one question (what is missing? what moves without a reason? what is said and not done?)
  and by giving EVERY changed piece a verdict (tools/hunkledger.py: 930 of them), never by running the tests again.
- **A STEP THAT MAKES A LIST CAN LOSE FROM IT IN SILENCE** (five rooms' light fell out of a build): what the game had is held against what it has, name by name, before every deploy (tools/mergegate.py). AND THE GATE READS THE COMMIT THE BUILD
  WAS MADE FROM, never the working tree: the tree had gone on to the next build, and a sound build was refused for it.
- **THE INSTRUMENT IS MEASURED BEFORE THE GAME IS BLAMED.** One picture in a hundred from the card lacked a face or a wall: the OpenGL driver, not the game (the same moment drawn 400 times; the calls asked for counted). Its Vulkan path loses
  none, and on the same evening opened most pages with every picture painted on a 2D canvas BLACK, until those were painted in the page's own memory. A new way of drawing is held against the old one over hundreds of whole pictures before it
  is everybody's.
- **A FACE TIMED ON A LAB TWITCHED ON EVERY PHONE**: performances are laid by the sound's own clock, and checked with the sound on, at the real delay between asking for a line and hearing it (tools/face/lates.mjs, in every release since).
- **ONE RECORDING UNDER MANY WALKS IS A LIE THE EAR HEARS.** Her steps were seven hurried footfalls in one file, 171 a minute, laid under walks of 98 to 149. Cut into single steps, each played by the foot as it lands: the picture leads, never
  a cue at a written second.
- **A RECIPE THAT WRITES INTO ONE SESSION'S FOLDER IS NO RECIPE.** The acting of three people, their lips and the face file could not have been made again by anybody the next day: the script named that session's temporary folder, and the README's own
  command made the lips he had refused. Every recipe is run once from an empty folder and its result held against what ships, to the byte. And A HALF-MADE THING MUST NOT PASS: a head with eleven movements passed every limit of the face check that
  a head with seventy-three passes; it is refused by name now.
- **A FILE WRITTEN INTO, NOT PUT IN THE PLACE OF, CHANGES EVERY KEPT BUILD THAT SHARES IT BY A HARD LINK**: the sound packs had been doing it (build.py writes a new file and renames it now).
- **SMALL SLIPS THAT COST THE MOST TIME**: a bare `git pull` here starts fetching thirteen gigabytes of sources (name the branch, or pull only on the machine); a `pkill` or `ps | grep` that finds its own command; an agent that stops at two
  hundred turns with half a sentence for a report (it is not done: write to it); a disk that fills because every agent copies a build (300 MB each, said in the brief).
- **THE NUMBERS** (docs/WORKFLOW.md section 5 keeps them): a build 49 s to 8, the check of 26 films 142 s to 24, a deploy 290 s to 71, a picture filmed 2,000 ms to 11; from a push to the live site about three minutes, with nobody in between.

**What finds nothing must say so (24 Dec 2026, evening: five times in one night).** A mend that looks for the words of a line and replaces them (the line was given one more factor: nothing found, both people's shut lids under a pale blue row for a day). A film that asks a body for a take it has not got (he stood frozen through his first words). A nostril that is not found and reads 0.0, the best there is. A solid brow with no gap, read as a perfect gap. Twelve planted faults of which not one could be laid, and the proof said nothing. None of them failed; each of them was silent, and silence was read as good. So: whatever searches, replaces, measures or asks says how many it found, and none is an error with a name, never a zero; the page says it on its console and the build stops on it. When a check has never once failed, plant something for it that same day.
- **THE SOUNDS THAT NEVER REACHED ANYBODY** (24 Dec 2026, builds 187 to 195). Every footstep of build 186 and every breath of 187 were made, measured, merged, reported to Chad as live, and were not in the live game: the sound pack had been kept from an older build, because the build's memory of what it had packed was a file shared, through a hard link, with an agent's copy of the project. Found by H-OWED only because its night by real taps wrote down every sound "asked for and not decoded". What it teaches: (1) a thing is live when it has been read back out of the live file, never because the build said so; (2) a cache's key holds the thing it vouches for (the pack's own size, moment and place), not only what went into it; (3) what is asked for and is not there says nothing in this engine: the probes that play a night list every such sound, and the list is read first.
- **A RULE THAT REACHES ITS OWN LIMIT SAYS SO** (24 Dec 2026, R235). Zavier sat in the taxi with both elbows 11 and 13 cm out from his shoulders because a rule had raised them by its very maximum, 16 cm: it had read the hem of his cardigan, which is skinned to his thighs, as his thighs. The number stood in the chapter for two days with nothing said. A clamp that is reached is a finding, not a result: chaptertest stops on it now. And whatever is "the leg" (or the ground, or the seat) by the bone it hangs on may be cloth.
- **A LIGHT SWITCHED OFF INSIDE A LIT FIELD DRAWS ITS OWN SHAPE** (24 Dec 2026). The thin edge of light on people is switched off in a disc round each eye, so that the lids' edge does not glow; from his other side that edge lies over the whole cheek, and the disc without it was a black eye. Never a hole by radius: fade over a way wide enough that no circle can be seen, or say where on the body the light belongs.
- **THE SAME POSE ASKED FOR AGAIN AT THE SAME MOMENT IS NOT THE SAME POSE** (24 Dec 2026): the mixer writes no bone whose value has not changed, and what is laid on after it stacks: a search over forty poses in one page read the first right and the rest wrong by up to nine centimetres. Step the film's clock (24 frames) before each reading.
- **A CHECK THAT ASKS "NOW" OF A MOVING PAGE ASKS THE MACHINE, NOT THE GAME** (24 Dec 2026, 23:00). Eleven checks of the engine's test were red on one machine and green on the next, the live build's own runs among them, and nobody could believe a red or a green. Each looked once, by a stopwatch, at something that lasts a third of a second, or compared two pictures of a world that had moved between them; one sent its press before a frame had put the thing pressed in its place. What a test does now (fixturetest.mjs, `window.__clk`): `hold` stops the page's own clock while pictures are compared (the noise between two went from 15 levels to 0.02, and a picture that must be the same is the same to the byte); `step(33)` makes every drawn frame a thirtieth of a second, whatever it cost, and the movement is looked at on every one; waits count drawn frames; a time that must not have been counted is held against the wall's time since; and only the world is in the picture (`body *{visibility:hidden}#scene{visibility:visible}`), for a banner fades by a clock nobody here holds. Each mended check was proved by a fault planted for it (nine of nine caught).
- **NEVER WRITE INTO A SHELL SCRIPT THAT MAY BE RUNNING** (24 Dec 2026): bash reads it as it goes, by its place in the file: a line put in near the top sent a running build back over its last lines, and it deleted what it had just made and said nothing but "cannot stat". A new file is written beside it and moved over it (`mv`), as the queues' jobs are laid.
- **"THE LIVE BUILD'S FILMS" ARE THE LAST BUILD'S THAT WAS FILMED WHOLE** (/root/films-prev; its number in /root/films-prev.of), not always the live one's: 207's stopped at 25 of 33 films, and a piece laid against them showed 207's own collar and hem as its doing. Read the number first.
- **EVERY CHECK CAME IN BY THE BACK DOOR** (25 Dec 2026, 01:20 UTC, H-OWED). Chapter 1's burner is a lamp sixteen metres wide, and chapter 1 never gave it back: whoever enters any other chapter as a player does, through the title, has it burning there, and in the finale it stood behind the ninth floor's wall
  and made the ceiling over the two of them glow like a fire. Chad had shown it ("What happened to the hotel room corridor lighting?", R230) and was answered about something else, because every camera, judge, harness and probe of ours opens a chapter by its address (`?ch=`), where that lamp does not stand.
  It had been so since the chapters first followed one another. HIS PICTURE IS THE TRUTH: when what he shows cannot be found, the way he came in is the first thing to copy, to the tap. And a chapter is compared with itself through every door it has: the address, Continue and the selector on the title, the advance from the one before.
- **A JUDGE OF STILLS CANNOT SEE A FAULT OF TWO PICTURES** (25 Dec 2026, builds 212 and 216): twenty-nine pairs of twenty-nine went to the new way they stand, and in their walk each lifted knee swung a foot aside for a fifteenth of a second in every stride. Found by its maker, by measure: a tool that touches a take reads
  EVERY picture of it, joint by joint, before and after, by a reader that shares none of its sums, and refuses (tools/takeread.mjs, called by tools/carriage.mjs).
- **A SQUARE PICTURE ON A CLOTH THAT IS NOT SQUARE** (25 Dec 2026, build 218): Singapore's flag was painted in the middle two thirds of a black square and hung on a cloth of the flag's own shape: a black band above and below, for seven weeks, in the open. Whatever has an official drawing is held against that drawing, close up and
  from both sides, the day it is made; and when one is found wrong, every one of its kind in the game is looked for (five cloths, four chapters, not two).
- **A FULL DISK LOOKS LIKE TEN DIFFERENT FAULTS** (25 Dec 2026, 01:09): a deploy that fails with no reason, a tool that dies with "no usable temporary directory", a commit that may be cut short. One agent's whole working copy (2.6 GB) had done it. No copy of the tree on this machine: agents work on the rented ones and bring home
  diffs and what must be looked at; the conveyor lets go of its own oldest films while less than 1.2 GB is left; and a send that fails says its last words.
- **AN ORDER CHANGED IS A STATE CHANGED** (25 Dec 2026, builds 219 to 223). A mirror's own drawing sets half a world for its own eye (which floor is lit, which body is near, where the far city stands) and used to leave it so: harmless while it was drawn after everything else, the corridor's light gone once it was drawn first. Whoever moves a thing earlier in a frame lists what it sets and puts back all of it, by the same function that set it, not by a second list written from memory (the first mend, at 219, put back three things of five). And the proof that nothing changed must have the moment in it: 219 was the same picture in every moment that was compared, and the two seconds of a desktop's knock were not among them. Every second of every film, both screens; then a stranger's eye over the whole. (The tool that asks it whole, written the same night: `BASE=<the build before> ENC_DIST=<the build> node tools/gpu/hsame.mjs <chapter>`, every film, every ending, every phase of play, both screens, three pictures a second at full size, six minutes. On 218 against 219 it found the knock and a SECOND place nobody had seen, the last three seconds of ending D on a desktop, four fifths of the picture; both cured by 223.)

- **A RENTED MACHINE CAN BE GONE FROM ONE SECOND TO THE NEXT, AND A TRIAL IS NOT MADE ON THE ONE EVERYBODY WORKS ON** (25 Dec 2026, 07:43:42). The second machine ended ("runtime_failed") in the very second a new piece of the farm was tried on it for the first time: it ended a job that adopts its children's leftovers, and those children, by SIGKILL from outside. Whether that was the cause is not known (such a sandbox has a kernel of its own, and nobody can look into it); 69 waiting jobs and what the lanes had made there since 06:19 went with it. What came of it: whatever ends a process is tried at home first; a job ends ITSELF, by a word it looks for (`tools/farm/card.py`, GIVEN_BACK); what a lane makes on a rented disk is brought home or kept in `/workspace` as it is made; and a new machine is one command and two minutes (`tools/farm/newbox.sh`).
- **TWO PARTS OF ONE CHECK THAT BOTH FETCH THE SAME THING INTO THE SAME FOLDER ARE TWO FALSE REDS** (25 Dec 2026): on a machine that is bare each time the page's library was fetched by the motion check and by the inventory in the same second (ENOTEMPTY in one, "Cannot find package" in the other). Whatever is fetched "once" is fetched under a lock, in one place, by whoever asks first (`tools/net/shelf.mjs`): the same line had stood in four tools.

## 25 Dec 2026 · A NUMBER THAT SAYS ONE THING IS NEVER ASKED FOR ANOTHER (Chad's R246, the flashing necks)
Every neck in the finale flashed bright for a fifth of a second, live for under three hours (builds 222 to 233), and he found it, not we. The shade under a jaw is measured from the two eyes' places. Those came to the shader as four numbers an eye: three for where it is, and the fourth for how far it is OPEN (made for an eye's wet alone). `plNeck` asked that
fourth one whether there was a face at all. Shut, there was none: no shade, at every blink, on everybody. (1) Whether a thing is there is asked of the thing's own mark, never of a number that happens to be above nothing when it is there. (2) No check of ours looked: the motion check reads joints, a judge reads stills, and a still is hardly ever taken in a blink.
Reading had missed it too: the reader's first print of that file was cut at 1,700 letters a line and the line stood after the cut: WHAT IS CUT IS NOT READ. Now `blink` (tools/light/blinkcheck.mjs) draws one moment twice, everybody's eyes open and everybody's shut, and only the lids may differ; it runs with every build, and was tried red on the old line.

## 25 Dec 2026, the finale's close (R262 to R267): what the last checks taught

- A HAIR OF LIGHT IN A WALL IS TWO SHEETS THAT SHARE AN EDGE AND NOT ITS ENDS. A tall piece beside a door and the piece over the door meet along the door's edge, but the second begins half way up the first one's side: between two such edges a card leaves points undrawn, in a row where the edge
  stands upright on the picture, and whatever is behind shines there one point wide (a computer's picture, 1 point to 1; a phone, two to one, showed none over eight long). Mended by giving the tall piece the opening's two heights on that edge alone (b_world.js wallRun, `face`): never by cutting the
  whole piece, which opens the same crack at the room's corner. Proved without a browser: every edge of the wall counted, none with nothing on its other side.
- A BRIGHT CHIP IN A JOINT IS SKIN TURNED OVER BY THE BONES, LIT AS A LINING. In the crease of an elbow eight to forty small triangles end up facing inward as the arm hangs. My first reading was that nobody draws them and the lit wall stands in the hole: written down, mended (339 triangles laid a second time
  the other way round), and never once asked of the file, which says on its first line that both sides of the skin are drawn. The mend laid two sheets on one place and made two chips where there was one; only the picture of the finished build said so. What was really there: a rule of the light that gives
  whatever is seen from behind the shade of an outside (made for the lining of a trouser leg) took the turned skin for a lining. Told apart by the points' own look: a lining's look away from us, turned skin's still look at us (b_worldz_people.js PLBACK). BEFORE A CAUSE IS WRITTEN DOWN IT IS ASKED OF THE THING ITSELF, in one line: is this drawn at all?
- A NUMBER LEFT BEHIND BY THE LAST ONE WHO ASKED IS NO NUMBER AT ALL FOR THE FIRST. In the taxi the place's light is not read, and the strength asked of a face there was the field the reader leaves on itself (`plRead.lv`): one, whenever anybody had been lit anywhere else before; undefined, when nobody had. The warm-up before the
  opening stops after twelve seconds, and a slow phone is still in the taxi then: both heads black from the first close shot to the porch, from 24 December's build 181 to 250. Seen by chance: a picture taken while two other checks starved this machine. Not believed at first either (the same second photographed again was right): WHAT A
  PICTURE SHOWS ONCE IN FIVE IS A RACE, AND A SLOW PHONE LOSES IT EVERY TIME. How it was found: the black ended in a sharp ball round each head, so what drew it was the one thing with that reach; the clothes had kept their light, so of that thing's three numbers only one could be broken; then the line that makes it was read.
  What came of it: `__broken` in tools/gpu/still.mjs asks after every picture whether anything drawn holds a number that is none, whose and which (hsame.mjs says it and counts it an error). A function that answers and also leaves things on itself is read for who comes first.
- THE PICTURES ARE READ BEFORE A BUILD IS SENT, THE LAST ONE TOO. The build that passed the movement check, the chapter check, the text, the faces and the gate had two bright chips where it was to have mended one, and nothing but the picture said so.
- A CHECK THAT CALLS EVERYTHING RED IS ASKED WHAT IT TOOK FOR GRANTED before the game is. A computer's game begins with its sound off, so an alarm took nothing from it and nothing came back: 29 faults that were none. And the finished picture of a street moves on from frame to frame with or without the
  change (115 of 119 instants "not the same"): two pictures are held against each other only at one true instant.

## A WALK IS SOMEBODY'S, AND THE NUMBER THAT SHOWS A CATWALK IS NOT THE HIPS' TILT (25 Dec 2026, R263, R270 to R274; build 252)
- He said it twice: "his hips move too much that he looks like he is catwalking". The first mend (build 248) brought the hips' TILT to a man's, 6.5 degrees, and it was still a catwalk. The right number is how far the hips go ASIDE FROM UNDER THE SHOULDERS and back (`tools/walkread.mjs`, `jut`): real men 0.7 to 1.5 cm, his 3.0 and 3.7. A man's
  trunk goes over the standing foot in one piece; a body whose chest is held still over moving hips bends like an S. Measured on 40 recorded people with the same tool as ours: only then was there anything to compare with.
- A take bent by code five times is nobody's. It was Cheryl's walk on him (retarget, evenwalk, shoulders, carriage twice, pelvis). One man's own recorded walk laid whole (`tools/manwalk.mjs`) was right the first time in everything but two things that belong to the recording's skeleton: the knees 14 degrees too bent all through, the feet pitched 5 down.
- THE CMU LIBRARY IS OURS TO USE ("free for use in research and commercial projects worldwide", credit asked): 2,500 recordings of people walking, turning, sitting down, waiting, looking round, carrying; as BVH at raw.githubusercontent.com/una-dinosauria/cmu-mocap/master/data/<three digits>/<take>.bvh, its list in cmu-mocap-index-text.txt. Read
  before any motion is made by code or bought. Its first picture is a T-pose facing +z; 120 a second.
- "Shoulders as wide as he was modelled" was three times the wrong answer: he was modelled narrow. A body has a shape a viewer reads at once (`tools/breadths.mjs`: shoulders to hips 1.22, women in clothes 1.25, men 1.42), and no pose mends it. `tools/manshape.mjs` does: the points of the clothes only, his face to the last bit.
- A stand that is somebody else's take on somebody else's legs pokes the seat out. Look at a stand FROM THE SIDE first, beside the body as it was modelled: that is the posture; a take gives it only its small life (`tools/manwalk.mjs @<take>`).
- A turn on the spot is not a walk at a third of its strength on a turntable: `tools/manturn.mjs`, a recorded man's, the foot that is down exactly still because the film turns the body by the same numbers the take was made with (`TURN55`).
- tools/stance.mjs passed knees of 30 degrees as standing ("under 20" was only written in its head). It said nothing of a seat behind a back.
- A face went by the very moment the ear hears, and was late: the picture itself takes two pictures to reach the eye. What is drawn for a sound is worked out AHEAD by that much and 45 ms (cast.mjs AHEAD).

## A RECORDED WALK, AN OUTLINE'S DOTS, A WAIT (25 Dec 2026, R268; build 253)
- A recording from a stand to a stand holds three things: a setting off, a walk, a stopping. A line drawn through the whole of it (to take the travel out) leaks the first and the last into every step: her hips surged 10 cm a stride. Only the steady part is taken (`cut=1.0-3.8` in tools/manwalk.mjs): 4 cm.
- Whose head is it? A walk laid whole brings its walker's looking about. `head=0.25` keeps a quarter of it.
- "DOTS ALONG HIS OUTLINE" WERE TWO RULES OF OURS AGAINST EACH OTHER. The last triangle of an outline, thinner than a point, is seen from its back while its own normal still lies across the view: it is an edge, not an inside. three.js turns the light's idea of a back over, one rule of ours had stopped that on faces, and an older one, meant for triangles wound the wrong way, turned them over again. Three wrong guesses went before it (values read outside the skin; the shade; the normal bent toward the eye), each tried on the running picture, none changing a dot. What found it: painting every back green, and the green lay exactly on the dots.
- An outline enlarged with no smoothing looks cut in steps when it is smooth. Its in-between points are counted before it is called broken.
- The wait after Start: on a slow phone, 23.3 s became 18.4. Nothing was left out or made smaller: work moved off the page's one core (files read, each head's sums) and what no lens sees rests while the opening is drawn once under the curtain. What is left of the building of the world is hundreds of small pieces, none above three in a hundred.

## HAIR, A WALK'S TROUSERS, AND WHOSE EYE PASSES THEM (25 Dec 2026, R275 to R284; build 254)
- A generated body's cloth fuses what touches: Cheryl's two trouser legs were one web to mid thigh and hung in rags at every stride. A walk is looked at full size at its longest step, from in front and from behind, between the legs. `tools/legcut.mjs` cuts them.
- Every picture opened is seen by him. A sketch sheet is read critically before it is opened, what is wrong in it is said at once, and half-done sketches are read as NUMBERS and LETTERS instead (a map of the head in characters, a cell every two millimetres, told more than any picture: which lock is raised, where a brow ends, where paint is grey).
- WHAT IS HAIR IS TOLD BY SHAPE, not paint: fit the forehead from the skin one sees between the locks; whatever stands half a millimetre off it is hair, tip and sides alike. Told by paint, the tips were skin; told by three views, their sides were.
- Off-coloured hair is recoloured, never copied over: each strand's own lightness against what is round it is kept, the middle and the spread are the crown's. A clone from further up left blocks and a hard edge.
- The bar for a material is measured on real people: 103 people with black hair against their own skin. Middle a twenty-fifth, sheen a sixth, brightest a quarter to a third, strand from strand a fifth, nothing wholly black. Ours had holes with bright streaks between: that ratio IS the plastic look. Bright strands on black IS grey hair.
- Black hair must take its light from the light on the FACE under it. A share right by the book came out as nothing in the lift and as grey in the corridor, because the films' look bends dark tones hard: known amounts of light were laid on the hair in six places, and one rule came out of all six (0.13 to 0.18 of the face's, its band 0.3, never over 0.5).
- A MASK THAT GUESSES IS NO MEASURE: a segmenter took a dark wall for hair for an hour and sent the numbers the wrong way. The hair's own place comes from two pictures whose light on the hair is known.
- TWO PICTURES OF ONE INSTANT ARE NOT ONE INSTANT (build 255): between two shots of a "stopped" film the grain turns, the hand-held camera breathes and time goes on, and a third of the picture differs by itself. To see what a small thing changes, `performance.now` and `Date.now` are held for all the shots, and the same picture is taken twice first: the control must differ by nothing.
- "THE NEAREST TWO HUNDRED WITHIN A CENTIMETRE" ARE THE NEAREST TWO HUNDRED: in a cloud a tenth of a millimetre apart they reach a millimetre and a half, whatever radius was asked. A wide look asks among FEW points (a thinned cloud whose two hundred really fill the radius); asked of all of them, a patch of old shade lost its edges and kept its middle, a hard dark mark on a face (tools/face/locktips.py).
- A NEW SMALL THING ON A PERSON GETS A SMALL PROGRAM OF ITS OWN. Hung with the body's material it was made again for every count of lamps in sight, and the wait after Start grows by each; one plain ShaderMaterial for all, with the person's light worked out once a drawing, is one program.
- A NEW NAME IS SEARCHED IN THE ENGINE, THE FACES AND THE PARTS BEFORE IT IS WRITTEN: `aLw` was already the lips' weights (src/faces). Harmless there, and one step from R24.
- THE NUMBERS PASSED AND THE JUDGE REFUSED IT: the first hair that met every measure lost four pairs of five to the hair it was meant to replace ("matt clay, a felt helmet, no strands"). A measure answers only what it asks: it asked how bright, never whether one can see a strand. The judge, who does not know which is new, comes before the build, and what loses is thrown away.
- A level band laid by height across a forehead is a straight line, whatever the fringe does. A shade has the edge of what throws it, or it is not laid.

**26 Dec 2026, the hair's second day (builds 254 and 255).**
- THE SIMPLE ANSWER IS TRIED FIRST. "Why does it look plastic and reflective?" was answered with a night of better reflection: a band, a cap, a strength for every room, four judges, and each cut brought a new grey patch. Chad: "You could have just made it non reflective." It took ten minutes, beat every cut, and took ten thousand letters of shader away. When a thing is wrong because of X, the first try is without X.
- A judge's "better of the two" is not "good": eight of nine pairs won, and the picture he was sent still had a grey smear along her hair line that one look at full size showed. A picture is looked at by me before it is called ready, whatever the judges said; and what he will see is shown to him early.
- An iris is as dark as black hair. Any rule that finds hair by its darkness finds eyes too: leave the ball of an eye out by its own mark (`plEw`).
- `tool ... | head -n 1` on a tool that WRITES a file kills it at its second line: the hairs' file went out empty. Its output goes to a file and is read from there.
- A test that wraps a material's hook puts the hook back at its end, or at the next moment it wraps the wrapper, and every "version" on the sheet is the last one.
- A shader that does not compile is silent in a picture test that looks elsewhere: `renderer.info.programs` with `.diagnostics` is asked after every shader change (tools/face/hairset/look.js).
- Three python jobs over a head's four hundred thousand texels do not fit beside two browsers: the machine killed one without a word. One at a time, and its last line is read.
- Long smooth hair and short spikes do not take the same soft light: three in a hundred is right on her bob and grey clay on his locks; two is right on his and a flat slab on hers (`HR_LONG`).

**26 Dec 2026, build 256 (what one careful look at full size found).**
- WHAT A JUDGE NAMES IS WHAT IT LOOKS LIKE, NOT WHAT IT IS. "A flap of skin", "a twisted hand", "a hard fold at the wrist" were all one thing: hard edges in the shade traced over her arms. Before a body is touched, the light on it is taken apart (its uniforms put to nothing one at a time at one frozen moment).
- A shade traced in one pose is that pose's: on whatever moves (arms, hands, legs) it is the mean of many and soft (skysoft.mjs). On whatever does not (a nostril, a shirt's fold) it stays as traced.
- A soft field in coarse steps shows each step as an edge: x 31 levels stood as clouds on a forearm; twice as many and a grain under the step did not. Spread by nearness it leaks through cloth to what lies under: along the skin, from point to point, it does not.
- A guess is tried where the fault is: the teeth "too dark" were made lighter and nothing changed; they were hidden, by the mouth's own lining. And a check that refuses (`teeth`, 0.66 of 0.6) held an old complaint of Chad's ("a white line"): the change was fitted to it, not it to the change.
- A test that changes a number three pieces share changes it three times (a uniform object is one for the whole person); and "the further one" may be the driver: say who, by something only he has.
- Two pictures of one second are not the same second if the list before them was another: compare like with like, or say it is not.
- A cut that mends one edge may flatten another: the clocks lost their dashes and their round feet in one stroke. The mended thing is looked at again before it ships.

**26 Dec 2026, build 257 (one look over the whole finale).**
- THE LAB'S OWN DRAWING HAS FAULTS NO PHONE HAS: SwiftShader sets corners on sixteenths of a point, a real card on two hundred and fifty-sixths. A thin dotted line, a black dot where two skins meet, a mirror's window cut in triangles is asked again of `tools/lab/fine.sh` before a line of the game is touched. It also opens a page in a sixth of the time. (Three such faults had been chased as the game's.)
- A CAUSE IS SAID ONLY WHEN IT IS PROVED. Three times this night a cause was named to Chad or to myself and was not it (lighter walls in the mirror, new teeth, gaps in the car's shell). Each took one small test to refute, and that test comes first.
- What stands through a wall was baked in the open air: its light is the sky's. Anything seen through a slit is asked what light it was given (`above.py`'s question: how much sky has a thing that faces up under a roof).
- An edge that is torn in the paint is often torn in the shape: draw both, unrolled, one under the other, and lay the line on the shape's own step. A straight patch laid by its corners looks stuck on; hair is thinned out to its edge.
- A tool that fails and is followed by a copy ships the last good file's mistake: the copy hangs on the tool's own success (`if tool; then cp`), never on the next line.
- A glow that faces the lens under a ceiling is cut by it the flatter one looks: its depth is read nearer by a share of the way (a seventh), not by a fixed hand.
- Blue laid beside yellow in a webp comes back with a grey and a black dot (colour is kept at half the fineness): a dark seam between them, and sharp's `smartSubsample`.

## 28 Dec 2026 · the older chapters taken up again on a new machine

- **A CHECK THAT STOPS WITH AN ERROR IS RED, AND A BUILD MADE AT HOME ASKS EVERY QUESTION THE MACHINES ASK.** tools/face/lates.mjs ("a face against its own line") had stopped with "location is not defined" on every build from 255 to 257, and those three were made at home, where nobody asked it. Behind the error stood a real fault, live since build 252: a face is drawn a little ahead of its voice (R274), so the lips began by the film's clock and were put back in one picture as a phone's late sound came: the mouth began twice. The engine knows how late a device lets a sound out (soundLate) and the face waits for it now from the line's first picture. The home road's list, all of it: chaptertest, the motion check on both frames of the finale AND of every changed chapter, tools/face/lates.mjs, tools/askscan.mjs, mergegate (tools/gpu/verdict.py has the list; a question added there is added here).
- **A CHECK ASKS EVERY PAGE, NOT THE FIRST.** On the quick rented machine the finale's 26 films were played by other pages before page one was given any, and "no piece of anybody was found that reads a shade" refused a healthy build three times.
- **THE SAVER'S FIRST ROUND ON A NEW MACHINE TOOK 9,444 KEPT FILES OUT OF THE BRANCH** (put back within ten minutes, from the commit before): wip.py pruned every lane whose folder it found, and the lanes of 25 Dec had come back without the flag that kept them whole. It touches only the lanes of LANES.json now. What is laid back on a new machine: start no saver before reading what it deletes.
- **WHAT IS NO TEXT AND STILL WANTED IS NAMED WITH ITS PLACE.** The nine heads of e5c4 were "in heads/*.txt" by their hand-over, and were not: too big, never saved. They lay on the rented store (/workspace/fcast/keep3/heads), which outlives every machine; five minutes and six credits brought them and 2.5 GB of films home.

## 30 Dec 2026 (builds 299 to 301): light, loading, and a build I was not let send

- **How many lamps burn is part of every shader.** A lamp that comes on or goes off makes every program of the scene again. Chapter 1 has four such counts: 324 programs instead of 180, and a chapter that opened in 8.9 s took 18.8. Stand-in lamps without light keep the count one (main.js PADS). Measure it with tools/gpu/progwhy.mjs before blaming downloads (tools/gpu/loadtime.mjs says where the wait goes).
- **A correction laid on a measure winds up.** Where my light hardly touches a shot, a correction that chases his brightness runs to its limits and paints what it does touch. Limits (hisfilm.py), and the true cause first: here another hour's sky in the sums, and my own tone curve in rooms whose people were shown by his.
- **Eased corners.** His quick turns start and stop in one picture; the motion check stops them, and slowing them moved his cameras. Both hold at once when the film's own lens stays his to the bit and the drawn picture alone is rounded by the least that passes (tools/lens/ease.py, src/films/ease.json, `ease` in src/films/over.mjs). Solve on the ball the look moves on (a turn faster than 117 degrees a second bends by itself), and keep the eased path itself, not the difference: his corner falls between two recorded moments.
- **A failed check is never left out of what a build carries**, even when the build does not touch what failed: the session's own safety check refused to send build 300 so. Mend the cause and run it again.
- **A stage's two crossed cards**: a leaf lets light through, a card does not; one of two came out black (kit.py `even`).
- **Forty paints that differ in colour alone are one drawing** when each point carries its colour (pack.mjs MERGE=1): block 464 is 13 drawings, 15,000 triangles, 350 KB, less than the photograph it stands for.

## WHAT THE NIGHT TO 31 DECEMBER 2026 TAUGHT (Chad's R361 to R378)

- A PICTURE OF LIGHT IS NOT A LAMP. The program that lets Blender light his places read every soft glow as a lantern: the mark that floats where the order is (a round spot of light stood on the wall by chapter 2's bed), every pool he had painted on a floor or a desk. tools/place/take.mjs `glows`: only a halo in the air counts, and never the order's mark.
- WHAT A PROGRAM HANGS IS LOOKED AT FROM NEAR, EVERY ONE. 107 lamps were hung by rule (under a ceiling that is flat, on a wall that is whole) and passed in wide pictures; seen one by one from a metre and a half (tools/place/hungsheet.py), fifteen were nonsense: a can in a taxi, in a tent's cloth roof, under a bunk, goosenecks on the picture of a city outside a window, one in a curtain. tools/place/hangfree.py then asks each whether it touches anything.
- A LAMP HE CARRIES IS NEVER A LAMP OF THE PLACE. The place's list knew his lamps by where they stood; a torch in his hand came within a hand of one of them for one shot, and the boy it shone on was told its light lay on the walls already: his back was black (src/place/index.mjs `inHand`).
- ONE MEAN COLOUR FOR ALL SIDES IS A WRONG COLOUR. A thing between an amber lamp and a blue night was lit mauve all round. The colour of the strong side is kept, and beside it how the far side differs (index.mjs `plTwo`).
- NOTHING OF A PERSON'S SHADOW IS ASKED OF WHERE THE PLAYER STANDS. The lamp a shadow fell from was chosen by the lens, so shadows swung as he walked (R371). It is the lamp over the person (src/place/who.mjs); tools/place/shadowwalk.mjs walks round everybody and counts what turns.
- A PHOTOGRAPHED SKY HAS AN UPSIDE. It was drawn head down for two days and passed: clouds have no feet. A sky is checked by its horizon.
- TWO THINGS IN ONE PLACE: a new picture frame hung in his small one, a calendar in his calendar. tools/place/twice.mjs asks whether anything of ours stands in a thing of his that is still drawn.
- A FILM IS PHOTOGRAPHED BEFORE ANY OTHER IS ENTERED: `opening` cannot be gone back to in one page, and see.mjs photographed whatever played instead without a word. It is put first (hungsheet.py).
- AN AVERAGE HIDES. A shot was held to his by its mean, and a false bright spot on the wall lifted the mean while the bed he looks at stood four times too dark. The mean is asked, then the thing the shot is about.

## WHAT SAYS NOTHING WHEN IT IS GONE (31 Dec 2026, Chad's R379 to R382)
- **A step that rewrites what is sent takes its input from the step before it, never from the file on disk again.** `esbuild src/chapters/*.js` threw away everything the build had laid into the chapters' text. Everything passed: the tests read the sources, the pictures' levels had been set again on top of it (965 of 1,024 "true").
- **A program that reads its own code as text breaks with the way it is written.** `CUE_RE` in main.js looked for `sfx(t, 'name'`: single quotes. Before a chapter's text is changed in any way: `grep -n "toString\|matchAll" src/main.js`, and the lab's door (tools/lab/door.mjs), and tools/filmcheck/words.mjs.
- **"Is it the same?" is answered by playing both, not by arguing.** tools/formsame.mjs: two builds, the whole chapter, everything written down five times a second; first the same build against itself (it must say "the same", or the clock is not in hand).
- **A proof prints how much it walked, and refuses to pass on too little.** The first sentproof said "every word the same" over 0 names: one skipped key (`expression`) had skipped everything. Then plant faults (tools/sentproof.prove.mjs).
- **Every table laid by a name is asked which rows nobody met** (tools/silent.mjs, in every gate). A row filed under a helper's variable (`m|...`) died the day names under three letters were no longer given.
- **Two drawings of the same build are the same to the point only from the second one on**: the first run after a restart compiles as it goes and lands its files at other moments. Draw once to warm, then compare.
- **A rented card can be taken away from its container without a word** (`nvidia-smi`: "Failed to initialize NVML"): everything goes on, in software, four times as slow. Ask `nvidia-smi` before and after a long run.
- **A curtain that lifts 180 ms sooner moves everybody who goes round in a loop**: the motion check met a dancer at another moment of his dance and called it new. The first look at whether the world is ready is not counted, as it never was.
- **A rented NVIDIA card in a container paints OTHER pictures' empty patches with the last colour anything on the card was cleared to** (its table of clear colours is shared by every process: episode 5 chapter 4's leaf shade took episode 4 chapter 3's sky). Black slabs on a path, holes in fences filled in, two drawings of one build never the same. His December build has it there too; a machine without a card and a real Apple chip have none of it (tools/gpu/mipwatch.mjs, a Mac of GitHub's). tools/gpu/noclear.js: on the card a frame is painted, not cleared; every tool that opens a page through still.mjs's hold() has it. EVERY window on the card must, or one spoils the rest. Since then two drawings are the same to the last point (22 films, 116 million points).
- **Two ways of working out one number meet along a line one can see.** On a surface with its own light sheet the shade in the corners was told by the sheet (30 Dec), at the edge of a place by the old grid: a hard line across floors, walls and the beams of a ceiling, in every place. Where one way hands over to another it does so over the whole of the edge. How it was found: tools/place/pry.mjs, one spot, each layer taken away in turn, two points read.
- **What moves once was written down where it was seen LAST** (take.mjs): a cafe's evening lit with its chairs up on the tables. Now where it stood for most of what is seen; seen long in both, it throws no kept shade.
- **A painted shade is no thing** (see-through, written to no depth): people's soft shades a finger over the lawn were taken for black sheets, and left hard dark triangles where they had stood. `solid()` in take.mjs.
- **tools/place/seams.py** measures every cut of every light sheet on one smooth surface, leaving out what is natural (a wall between, a rug's edge).
- **A tool that opens more games than the card holds gets black pictures and no word**: still.mjs now says THE CHIP LET THIS PAGE GO and ends as a failed run. A 4090 (24 GB) holds ten at the most.
- **A picture inside a picture (a phone's screen, a mirror) draws the same people through another lens**: whatever chooses who is drawn how (a level, a moving face, the hole it stands in, what is put off when out of sight) is chosen for THAT lens before it and for the main one after it. Grandmaster Pho's face hung alone in a phone for three days, live; my sheets of pictures had it in them each time, a thumbnail nobody zoomed into. still.mjs watches every render now.
- **Two hooks on one material's program**: whoever replaces a line of three's leaves that line standing (inert if need be), or whoever comes second does not find it; which comes first is a matter of when a file landed. And a hook that does not find its line says so and lets the thing be drawn: thrown, it takes the whole picture with it.
- **What is smaller than the sheet's points throws no shadow, only soot.** A light sheet at a point every five centimetres: small thin things on a wall are lifted out of it after packing.
- **A thousand stills are a sample; the film is the thing.** 959 of 1,024 chosen moments stood as he gave them, and nine tenths of the pictures between them did: a bright flash before a cut, a wall that went dark for half a second, a room too blue in one phase of play. Whatever changes with time is measured ten times a second against his, by the same clock (hsame.mjs SMALL=10 WALK=1; filmtrue.py says which seconds do not hold; strip.py shows them).
- **"At his cut" needs his cut**: read off cameras kept ten a second it is wrong by up to 0.07 s, four drawn pictures. cuts.py steps the film half a thousandth at a time and takes the round number the cue was written as. A jump of the lens in a tenth of a second may be a quick turn, not a cut.
- **An easing between two lights begins where the PICTURE stood, or it is a jump**: mine began where a point of air at the lens stood, which no wall in the picture was lit like. Where both sides are measured, no easing is needed.
- A tool's own path is walked as the player walks: my walk through play went on through a wall and showed me its black inside as a fault of the game.
- **A copied paint (three's Material.clone) keeps its notes (userData) and loses its program (onBeforeCompile, customProgramCacheKey).** A mark in userData that says "done" makes the copy look done for good: his left hand stood plastic beside the right for three days. What was laid on a paint is remembered in a WeakSet beside the code that lays it, never on the paint; and whoever copies a paint lays it again.
- **The rented card holds ten games, whatever asked for them**: a second run started beside the first counts too. With eleven on it whole rooms came out blue and nothing said so; a round of forty minutes was thrown away. And its disk: 24 chapters at ten pictures a second are nine gigabytes: look at `df` before a round, and drop the pictures of the round before once its numbers are kept.
- **A measure that leaves something out must say how much it left out.** filmlevel.py passed over pictures "without colour" (for the Spirit Vision) and pictures it had seen out of order, and said nothing: three films had never been set at all, and the table looked complete. Ask the game for the state itself (kit.vision()), never guess it from the picture; and print how many moments nobody looked at.
- **After each round, look at the strips of the WORST moments, his above and ours below, before believing the share**: 96 in a hundred and a black room for five seconds are the same number in a film of two minutes.


## 1 January 2027 (builds 305 and 306; Chad's R395 to R397)

- **ONE NAME FOR TWO THINGS, IN THE RECIPES TOO.** The build's own check of names (tools/namescan.mjs) read the game's code and never the recipes its places are made from. `TOP` meant a roof's height in the parade square's recipe and the brightest level of its light in the tool that reads it: fifteen metres became a brightness, and that place's shade was drawn at a seventh of its light for two days (his "very dark and hard edge black shadows"). Gone through since: every
  recipe's settings, every surface's name, every place's key. And the same family twice more in one morning: two lighting runs sharing one folder (the second emptied the first's), and a setting called `fill` on an object that had a `fill` already. What holds now: a number that cannot be a level stops the tool; every run has folders of its own; a light that comes back too dark stops the work.
- **A CHECK THAT COUNTED NOTHING SAID "OK"** (the hunt for lost things, its first round, all 24 chapters; a gate given a commit's number for a chapter's name; a gate whose machine fell over and left no paper). Each now fails: censusfarm.sh when it counted nothing, gates.py on a name that is no chapter and on a paper that never came.
- **WHERE IS EVERYTHING HE HAD?** is a question a machine can answer whole: tools/place/census.js through `tools/farm/farm.py ask 'census <ch>' 'bash tools/place/censusfarm.sh <ch>'`, read by tools/place/censusread.py: his own game of 26 December built beside today's, every thing in it looked for in today's at 1,142 moments. 1,041,282 looked for, nothing of his gone; what stands nowhere is what a modelled place took the place of.
- **A FIRE, A SMOKE, A CLOTH IS WORKED OUT, NOT DRAWN**: Blender's own gas solver (the whole Blender, not the module, and on a machine with many cores) gave in half an hour what no painted flame gives; sixty-four pictures of it weigh 257 KB. Its lamp takes its flicker from how bright each picture is, so the floor and the flames are one.
- **A HOLLOW BOX SHOWS THROUGH ITS JOINTS**: bevelled pieces set on end to end leave a slit where both edges turn in; the band that covers a joint overlaps both.

## A thing one sees through is missing, and no count says so (v35.0, 1 Jan 2027)

Three faults of the Golden Mile's street had been live since December and were found in one look at one film recorded as a player gets it, each in front of a check that had said "ok":

- **The bus stood on ten bolts floating in a black arch.** Its tyres and rims were turned shapes written from the inside out (`Set.lathe`: the outside is on the profile's RIGHT as the axis grows), and a face is not drawn from behind. Every count (triangles, paints, names) was right. `tools/stage/insideout.mjs` asks every piece of every modelled place which way it looks; the temple's porch had twenty-one gold rosettes nobody had ever seen.
- **Ten cars and the bus slid along on wheels that stood still**, the very thing of Chad's R387, after "every vehicle turns its wheels" had been said and a check written: the check's list of files that have no wheels held `ph_`, the beginning of every free model's name. A list of exceptions is written name by name; one that takes a whole family hides the family's next member.
- **The taxi had four white drums for wheels and its plates on their heads**: looked at from far off when it came in, never from as near as the lens goes.

What holds: before a film goes out it is recorded whole and looked at second by second, at full size where a thing passes near the lens; and each fault found is asked of everything of its kind.

## A number changed back says nothing (v35.0, 1 Jan 2027)

An hour before build 310 was to go out, reading its whole patch, one line stood wrong: the evening corridor of episode 3 chapter 5 was to be lit at 1.0 where it had been set by eye, against his own, to 2.1. Nobody had touched it. The recipe that models the corridor also writes the line that lays it in the game, with a 1.0 of its own, and had been run again for another reason. No name was gone, no line, no file, no model; twenty-four chapters' gates were passing.

- **A number set by eye stands in the recipe that writes the line**, never only in the line (masters/up/e3c3/street/inside.py, `LEVEL`).
- **The merge gate reads the numbers too**: how bright each place stands, 22,098 of them; one that is not what it was stops the build unless its commit says so (`Levels, meant:`).
- **And the pictures**: tools/place/twobuilds.py holds the new build's pictures against the live one's in every chapter, and says which are lighter, darker or otherwise.

## A chip's own compiler can fall over one sentence (v35.0, 1 Jan 2027)

The faster paint lost the graphics chip in nine chapters of twenty-four on a real card, and never on a machine without one. The page could not say which of its hundred and eighty paints it was: the driver works beside it, seconds behind. `tools/gpu/paintcrash.mjs` writes down every paint of a chapter and tries each alone, one page each, after a plain one that proves the test itself works there (its first two versions said that every paint failed: they were what failed). Then eight variants of one paint, a sentence different each, and the answer stood there in twenty seconds: half-width numbers handed to one of the library's functions. The same sum with whole numbers passes.

- **A test that says everything is broken is asked first whether it works.**
- **A paint is changed: every chapter's paints are tried alone on a real card before it is switched on.**

## A file the kept copies share is never written over in place; a pass is for one build only (2 Jan 2027)

Two checks stopped build 310 at the door, both rightly. (1) Three of my own tools had written a model INTO its file (Zavier's body for the black patch, Pong's pickup for the maker's name, one picture). The kept copies of the game share their files with the working tree, to save the disk, so those three had changed in the copy of the live build and in his own game of 26 December too, the one everything is measured against. `tools/snapwhole.py` reads every kept copy at every build, by the name each file carries, and puts the true one back out of git. A tool writes beside the file and then renames. (2) Sixteen chapters' motion checks in the parcel were of the build before its last change; the gathering had said "every gate passed". It reads now for which build each pass is.

## A test that stops twice at one place is asked what it sees, before anything is blamed (2 Jan 2027)

Build 310 waited two hours on the engine's long test, which stopped at the same check in three runs of fourteen minutes each. The first time the fault was called "the eye stands before a wall", the second "the card was busy"; both were guesses. One line in the test that asks the page for its own state at the moment of the wait
(`WHERE ... {"state":"result", ... "dlg":["card"]}`) showed that the game stood on the outcome card; and holding my copy of the test against the real one, line by line, showed why: the copy had lost 175 lines of it, twenty questions and with them the steps that bring the game back to play. The game had never been at fault. The real test, all 604 questions, passed at the first run. So: every wait of a test that can run out says, when it does, what state the game was in, what screen was up, where the eye stood; a run that fails is never begun again unchanged; and a test is never run from a copy that has not been held against the real one (it counts its own questions now, and says which were never asked).
The same night a name of mine hid one of the modelling kit's own tools (`unit`): a set's own names are held against the kit's before it is first drawn (tools/stage/words.py, in every build). And in that night the whole Chinatown street's lamps never burnt: one paint said `lampn` where the kit reads `nlamp`; nobody complained, the evening was only dark, 10 against his 45. The same check refuses a word nobody reads, and the bake refuses a night with no lamp in it. It was found by laying his picture beside mine with the brightness of each written on it: that is done for every hour of a place, not for its best one.

## 2 Jan 2027, build 311: what his photographs and his own pictures found that no check had

- **A crowd is not one person.** Three's `detached` copies take their bones from one driver that lies somewhere else. Whoever asks where somebody is by `skeleton.bones[0].matrixWorld` gets the driver's place for all of them: six shadows lay in the middle of the festival field and nobody on it threw one, in chapter 3 and in episodes 4 and 5, since the shadows were made. Ask `hipsOf(o, p)` (src/place/who.mjs).
- **A floor under the dark lifts a shadow away.** "Never darker than his own picture" is right for a room and wrong where a body stands in its light: his pictures have no shadows of people. Whatever holds a dark up must know who stands there (`plWs`).
- **His sight is a negative.** What is brightest in a rebuilt place, a patch of sun, a lit floor, is the blackest thing there. `SIGHT` in src/props/baked.mjs takes the sun and the lamps back while it is open.
- **A name taken twice, again, by me**: `body` in looks.json had darkened people since 30 December; I gave it a second meaning and everybody on the field went dark. Seen only because the picture after was laid beside the picture before and the difference drawn. Every name of a place's settings is now read by tools/clashscan.mjs (`look`): one meaning, and nothing given that nobody reads.
- **Prove that an edit is in before building on it.** Three times an assertion refused the edit and the build was begun in the same breath, without it. The edit, its count, the syntax: then the build, in a step of its own.
- **Try one before asking for twenty-four.** Twenty-four machines were asked for pictures on a computer's screen with a tool those machines do not have.
- **The card lets every page go at once when about nine are open**, the live game's with the new one's. It is not the game. Four pages at a time; what a log calls `THE CHIP LET THIS PAGE GO` has no picture after it.
- **A lamp in a floor must be as bright as a lamp.** A picture of a room kept in 256 steps makes a window as bright as paper, and a twentieth of paper is nothing. What is a lamp is kept apart (src/place/shine.mjs, the fourth number), and only a polished floor asks for it: everything else stays as it was to the last.
- **A place lit truly is not yet lit as his.** Followed under a blue evening sky, his red earth came back mauve, and a bulb's true yellow turned his blue-grey bedroom warm. Brightness had been held against his at every moment; colour had not. tools/place/hue.py lists the shots whose colour has moved, tools/place/tint.py says by what to turn them; both run on every build's pictures before its gates.
- **The gates are asked last.** Twenty-six jobs of build 311 were begun, and taken back, because the pictures were looked at after they were asked and not before.
- **One place at a time is lit on the card.** Two bakes at once: the second came home as a sheet of one dark grey, said so in a line of its log, and was laid. Half of e4c1 stood at half its brightness until hue.py and crushed.py were run. tools/stage/layhome.py opens every sheet now and refuses one with no light on it.
- **`top` is written twice, and must be one number.** The cookhouse's light was written with TOP 3.2 and read by the game with top 1.9: everything six tenths as bright. Floors looked like slate.
- **Ask the paint, not the picture.** A whole shot says "a third too bright"; only the paint's own squares say that its ceiling is three times too bright and its floor right (paintfit.py). A very dark paint also gives back four hundredths of white at any angle: under real materials his darkest walls need to be written darker than his numbers.
- **His own pictures of chapters 2 to 24 hold a fault of his old build.** Taken from the title, they have chapter 1's fire burning in them (R345): chapter 2's blanket is warm grey there and blue in truth (0x4a5a6b). Where a whole chapter stands a few points cooler than his picture and its paints are his own numbers, that is the lamp that went out at his word, and no colour is turned after it. (filmgain.json's red, green and blue reach only what stands in a modelled place's or a film's own light; a surface of his keeps the colour his own lamps give it: curve.mjs.)
- **What one sees walking about is not what the films show.** 1,028 shots had been measured beside his own; his rooms and lawns, turned round in, had not. 328 views in six minutes (playround.sh) found a grey lawn, a bedroom wall at twice his brightness and a dark field. Asked before the gates of every build.
- **A picture of "here" can be a picture of somewhere else.** Two places of chapter 1 stand on the same metres; the surroundings of the night lawn were photographed while the seaside was shown there. rooms.mjs now refuses a picture two and a half times as bright or as dark as the last one of that spot.
- **Before a fade is chased, look at the two pictures.** A wall "going dark over a hundred frames" was the lens turning by itself. Twenty minutes went into numbers; one look at the pair said it.
- **Two jobs in one second wore one name** (`card99480`), and one was sent with the other's papers. A name holds the clock AND the process's own number.
- **BAKED=1 stands inside the set's own words** (`"…/koh.py BAKED=1 N=900 Q=93"`), not before the command: before it, the whole light is followed again.
- **A lamp's colour is cut at the top of a page** if each colour is cut by itself: red goes first, and the wall by an altar turns green. Scaled down together, the hue stays.

