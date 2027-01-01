# THE ENGINE AND CODE

(Moved here from CLAUDE.md on 1 Jan 2027, word for word, at his word: "You got so many rules now that everything is over convoluted and way too big for your context". The short form of what matters most is CLAUDE.md.)

### Engine and code

- Every clock in play runs on wall time, never the clamped frame dt (slow under 20 fps, worst on a hot phone); a group
  moved on wall time drives its walk's rate from the ground covered. (v7.1)
- A thing that must be seen lasts wall time and a number of drawn frames. (v13.1)
- The chapter clock stands still under panels and menus while wall time and voices run on: gate on state; time anything
  playing through a pause from its own start on the wall clock. (v21.21)
- reset() puts back everything a run changes (values stated in a clock, positions set by a phase, takes a scene set, given
  items, accumulated looks, seeded streams): a same-chapter replay never re-runs build(). (v8.1)
- Saves run on receipts: each award carries its note and pays only what is not banked; progress rides the phase string
  (the only receipt; an empty bag is not one); applyPhase covers every phase; a beat spanning a save is tagged as played;
  progress is saved the moment it counts; old saves map onto new phases. (v7.3)
- Derive state on the frame from what is saved (a step from the bag, a direction from parity, a rule from phase and
  distance), never a stored copy that can drift. (v11.6)
- A chapter-start save carries no phase, no conduct and fresh stats; a minigame is saved as it opened; the autosave is held
  while a payment or a choice is unresolved; a bookmark never moves in the tick of its payment. (v18.4)
- A resume is placed under the card, so it never flashes the previous chapter or spot. (v4.8)
- A same-sitting Continue lands exactly where a reload's would. (v22.2)
- Never show OBJECTIVE COMPLETE for a failure, lateness or an undone step; never follow a COMPLETE with the same words
  again. (v8.7)
- What is drawn and what is tested are the same number or the same function. (v8.7)
- A new seam is opt-in and a bit-identical pass-through when absent, declared and proven (opt-in included) by the fixture,
  shipped alone first when big, and kept, still proven, when its chapter stops using it. (v12.0)
- Minigame charges are paid on the spot; the end pays only what is still owed; a flat cost is settled where it happened;
  the 'worst' sentinel is Infinity; every minigame charge goes through evCut(), a chapter's own minigame price flagged.
  (v9.3)
- Timing grades fit a touchscreen's latency: PERFECT 45, GREAT 105, GOOD 180, SLIGHT 300, BROKEN past 510 ms. (v12.3)
- While a minigame is open all input is its own (keys and mouse, never the gun; a held key counts once); a drag or steady
  game releases pointer lock. (v9.4)
- Gestures are timed by their events' own timestamps, never when the handlers ran; a hold counts the time the finger was
  really down. (v24.2)
- A long press is never the browser's: the context menu and text selection are refused on touch. (v24.1)
- Every timed phase has a failure state that ends it; nothing soft-locks. (v7.4)
- Nothing charges or faints the player under a panel he is reading. (v11.4)
- Transient play effects end on the frame a panel, card, menu or scene opens; play-time loops and one-shots never run on
  under cards, menus or the title. (v11.4)
- A minigame panel never covers what it asks the player to watch. (v18.0)
- Whatever state the chapter obeys is on screen: a timer that ends a phase is shown, a minigame shows how he is doing, a
  lock always says why. (v8.1)
- A new HUD element means re-measuring every overlap by bounding box on a 390 px phone and on desktop. (v11.5)
- A banner observes; it never orders an action the player cannot follow. (v12.3)
- No line, hint, item description or card line lies: each is true everywhere it can be read and of the world as built; no
  hint points at something locked. (v14.2)
- A prompt or label shows only while its thing is on screen and live; an interaction with nothing to offer is not offered.
  (v12.5)
- On a phone every interaction needs a tap target (the badge, or a tap on the thing itself). (v12.5)
- A brief names the input for each device (a tap on a phone, the key or the mouse on a desktop); key labels show only to a
  fine pointer. (v18.5)
- Minigame events move Sanity and Awareness, never Wisdom; the engine would take any stat a chapter names, and every
  chapter so far keeps to these two (v14.13's guard is worded for all three). (v7.0)
- A matrix freeze exempts anything that animates its own transform, the exemption beside the freeze. (v8.8)
- A pose laid on after the mixer is undone before the mixer runs again (an unchanged bone is not rewritten, so offsets
  stack); values are set absolute from the clip. (v11.5)
- Animation mixers update above the cutscene guard; only pose writes sit under it. (v5.19)
- Force a clip's end pose through action.time; a fade of 0 is a hard cut that bakes the pose. (v5.07)
- Never write a switch another owner owns (the hand's root, the arm, a film's visibility): derive on the frame, write only
  while your own effect runs, set a clone's state explicitly (a clone copies 'visible'). (v11.1)
- An asset loader's failure is never silent (an error, the console, and walktest fails on it). (v12.2)
- A declared empty word means no text: test presence, not truthiness. (v14.1)
- A lit material's shader depends on how many lights are drawn: never change the light count on screen without warming
  that state; prefer painted light. (v15.1)
- A material's envMapIntensity multiplies its scene's environmentIntensity: three r185 ignored it under
  scene.environment, so `npm run build` patches three (tools/patchthree.mjs, which stops the build if an upgrade moves the
  line); a value meant absolute gives the material its own envMap — never one also drawn in his hand, where the hands'
  pass reflects at half the world's (a lift follows each pass; an envMap of its own is the same in both and keeps a dead
  texture after a lost context, v24.30); a lift is a look, set from photographs at a few strengths (tools/probes/shine.mjs
  BRACKET) in every pass it is drawn in, never written blind. (v24.29)
- An optimisation that thins content decides up front and hands its result to everything built on it. (v16.5)
- Anything random is a seeded deterministic stream rewound by reset(); a cosmetic addition gets its own stream so
  signed-off feel stays bit-identical. (v6.15)
- Box3.setFromObject never refreshes ancestors: call updateWorldMatrix(true, true) before measuring a child or a skin.
  (v9.2)
- Keep and extend the build's static checks over every chapter (syntax, use before declaration, undefined names, duplicate
  functions), because chapters are copied, not bundled; a lifted function must not read names it no longer sees; an inner
  name must not shadow an outer one. (v6.11) SINCE R25 OF e5c3 (11 Dec 2026, Chad: "what if you had accidentally broken other
  things before that you never discovered? This is very dangerous. Did you at least try to find if there are other such
  instances"): ONE NAME GIVEN TWICE, WHERE THE LATER SILENTLY REPLACES THE EARLIER, AND A NAME ASKED OF THE ENGINE THAT IT
  DOES NOT HAVE, stop the build too: tools/namescan.mjs (a key twice in one list, a function beside a var, an element id,
  an animation in the same block, a registry key, build.py's tables, two chapters under one key, a kit or context word no
  engine gives, followed through its short names); each finding read is kept in its ALLOWED list with its reason;
  `--prove` plants every kind in a throwaway copy and must catch all. Before naming a new engine verb, the name is
  searched (R24's kit.edge already existed). (v31.0, R25) AND A STYLESHEET RULE CUT IN TWO stops the build (a block laid
  between the lines of another rule's selector list: the first half takes the next rule's declarations, valid CSS that no
  parser warns of; on 14 Dec 2026 the rails' rules cut the hide rule of a chapter's own button and it was drawn the size of
  the page in episode 4 chapter 5's film at the gate for four days): tools/hud/cssscan.py, run by build.py, `--prove` its
  proof; a new block goes between two rules, never inside one. (v33.0, R30)
- Never append a comment onto a line of code in a targeted edit; it can swallow the code. (v19.5)
- Chapter and sheet text goes into the page as text (createElement), never as markup. (v13.2)
- A refusal must not be able to succeed: a lock is only ever said, never pressed. (v21.28)
- A run token cancels a callback, not the work that callback owed. (v21.1)
- three's slerpQuaternions copies its first quaternion into the target before blending. (v23.6)
- Never keep an Object3D (a parent, a mesh) in userData: a clone copies userData through JSON and throws on the circle;
  keep it in a map. (v25.4)
- An option appearing after a walk must not race the order that ends it. (v24.9)
- build() runs before the hands' scene exists on a cold boot; blockers are in its array before it returns. (v24.0)
- collide() samples one point at 1.0 m, so furniture blockers are columns from the floor, a chair is boxed whole, blockers
  match what is drawn (the model's footprint), new pieces on walkable ground bring their own, and the spawn stays clear of
  padded blockers. (v5.03)
- Old saves keep loading after items or shapes change: unknown ids are dropped, old shapes fold in, nothing lost. (v14.6)
- Moving work to another core does not cool a phone; deleting the work does. (v15.0)
- The curtain covers the world until loads, the figure and the items are in and every texture, program and hidden
  geometry is warmed; a chapter declares its items and every model it loads. (v14.15)
- Go dark before a synchronous rebuild so no card freezes on screen. (v15.3)
- Chapter progress lives on its own key apart from the run, so nothing re-locks a reached chapter. (v5.12)
- Geometry consumers derive from one table, so one change moves them together. (v16.7)
- Hold a removed feature at zero rather than deleting it when many call sites use it. (v8.6)
- Price an addition's triangles as a real phone against the chapter's budget; instance repeated props. (v8.9)
- Item views share one offscreen renderer, one GL context. (v14.6)
- LOD is chosen from the camera at the cut, so a cut never shows the last frame's level. (v24.22)
- Time with the tab hidden never counts as play and is never charged. (v21.23)
- The bag carries across chapters, so a chapter that must keep an item out of use declares it (torch.player: false)
  instead of relying on never issuing it. (v12.3)
- Words drawn into the world (signs, boards) are art, not sheet strings. (v14.5)

