# HOW THE GAME IS BUILT, and the rules that stand in it

(Moved here from CLAUDE.md on 1 Jan 2027, word for word, at his word: "You got so many rules now that everything is over convoluted and way too big for your context". The short form of what matters most is CLAUDE.md.)

## Architecture (v4.1)

One source, two builds, by `npm run build` (esbuild → `build.py` → `wrap.py`):

- `src/main.js`: THE ENGINE (~10,400 lines since v14; ~3400 at v4.1): renderer, input, viewmodel hands, ghost system,
  audio, cutscene engine + its language, UI flow, sky, sanity, inventory. It owns all every chapter shares, nothing of one.
- `src/chapters/*.js`: THE CHAPTERS (since v7.0 also `src/chapters/e2/` and siblings: a folder per episode, the key still
  the file's stem; build.py, textsync and chaptertest recurse; an episode-2 chapter's assets and sounds are HOSTED-ONLY,
  `E2_ONLY` and `SOUNDS_SINGLE` in build.py, so the single-file build stays episode 1's). Each is a plain script (no ESM:
  file:// tests and the CSP build both choke on module imports) in one closure, registering on `window.__CHAPTERS__`,
  carrying its words, choices, stat deltas, teachings, stage positions, asset keys, and **three entry points**:
  - `build(ctx) -> stage` builds its world and returns the handle the engine drives (`pile.*`, `blockers`, `snap/restore/
    reset`, `updateNotes/updatePile/updateFire/updateSlow`, `dispose`); `ctx` is the engine's kit (THREE, the scene, the
    texture library), so a chapter never imports anything.
  - `scenes[i](c, s, api)`: one cutscene per choice, in the engine's cutscene language (`api`: the verbs from `A(c)`, the
    cast a scene may direct, `api.stage` for its own props).
  - `intro(c, s, api)`: OPTIONAL (v4.0): the opening FILM, same language, against its own world BEFORE the chapter card:
    black, film, title, night. Chapters 2–5 have one, and since v6.4 chapter 1 (the prologue, docs/V6.4-PROLOGUE.md); a
    chapter without one (the fixture) takes the path it always took. It begins on BLACK until its own `fade()` lifts it
    (v4.6: `playCineFn`'s `startFade`), so a film opens on the dark it was written for; `cinetest` checks it.
  - `src/chapters/chtest.js` is the FIXTURE chapter: primitives only, no location model, no assets, not part of the game;
    it makes "the engine is chapter-agnostic" a tested claim (`fixturetest`), not a hope.

**WHAT A CHAPTER OWNS, and the rule behind it.** Building chapter 2 found eight places where "the engine" was really chapter 1's; each was fixed the same way, now the law: **a chapter declares it,
chapter 1's current value is the default, so nothing moves.** EVERY DECLARATION, KIT VERB AND MINIGAME KIND THE ENGINE HAS (94 rows, the engine's opt-in "seams" counted one by one), what each decides, its
numbers, its default and who uses it: **docs/SEAMS.md, READ BEFORE one is used, changed or added.** A new one is opt-in, a bit-identical pass-through when absent, proven by the fixture, and gets its row there the
same day. What exists, by name, so nothing is ever built twice:
`episode` · `ghost` · `ambience` · `words` · `lines` · `sayPrefix` · `voiceLine` · `noteArt` · `intro` · `daylight` · `torch` · `words.presence` · `stage.hotspots` · `stage.hotspots[].dwell` / `aim` · `stage.groundAt(x, z)` · `kit.pray(on, { secs, y })` · `stage.hotspots[].hits(x, y)` · `stage.hotspots[].pressAim` · `kit.gallery(opts)` · `kit.captions(list)` · `captions` / `kit.said(name)` · `filmLife.<film>.shots` / `stage.filmHim` / `ctx.rollShots` · `ctx.lib.light` / `render.ownLamps` · `ctx.lib.himself(THREE, K)` · `ctx.lib.mum` / `standby` · `faced.people.<name>.stands` · lighting designs (`gaffer`) · `filmSound` / `kit.hear` · `ctx.loadBeside(key, promise)` · `ctx.faces.folk(THREE, K)` · `geometry.userData.lists` · `filmLife.<film>.blur` / `kit.streak(o)` · event kind `steady` · `kit.tremble(k, { secs })` · `kit.chill(k, { secs, cine })` / `kit.pulse(o)` / `kit.smear(k, { ... · event `low` / timed `waitWord`, `goWord`, `guard` · a bed's fourth value · `stage.skyAt()` · event kind `craft` · event kind `yield` · event kind `surface` · `kit.handPose(name, k, { secs, p })` / `kit.handPalm(side)` · `kit.film(key, { noSkip })` / `ctx.sealedBefore(key)` · `preview: true` · a film step `eventWait(t, opts, done)` · a film's `fade(t0, t1, from, to, color)` · event kind `breath` · event kind `gate` · `kit.lens(fov, { secs })` · `kit.hush(k, { secs, hz, floor })` · `kit.unlock(id, { onClose })` · `kit.picture(key, { onClose, ar, name })` · `kit.visionStrain(k, { warn })` · `tag` / `kit.tag(opts)` · `kit.button(id, o)` · `kit.edge(o)` / its `cine` · `mix: { duck, limit }` · `kit.chill(k, { tint: 'sour' })` · the caption in the tag mode · a briefing's `demo: 'tag'` · `kit.retry(o)` · `kit.losePoint(o)` / `kit.lose({ resume: true })` · `kit.weaponGlow(on)` · `tag.party` · `kit.tagBoom(o, { secs })` · an act's `call` · `tag.arrow` · `kit.buzz(pattern)` · `tag` bodies' `wall` · `kit.film(key, { layFirst })` · an act's `art` · an act's `wide` · `kit.tagSlow(k, { secs })` · `kit.pop(text, o)` · `kit.cutIn({ a, b, word, secs })` · `kit.bars(k)` · `stage.hotspots[].aimDot` · `stage.hotspots[].badgeDown` · `kit.rails({ pose, onFrame, onTap, hold })` / `kit.railsMarks` / ... · `render.far` · event kind `pick` · the hold kind's `ring` · the timed kind's `ring` · `kit.moth({ say, secs })` · event kind `echo` · `kit.press(k, { secs, cine })` · v33.0's film pieces (seams 94 to 108) · `ctx.faces` · `ctx.prerolling` · a briefing's `demo: 'bowl'` / `demo: 'circle'` · event kind `seesaw` / its `good` · event kind `tug` · event kind `rhythm` · `kit.choose(ids, opts)` · `kit.hands(k, { secs })` · event kind `resist` · `films` / `kit.film(key, { onDone })` · `kit.hold(obj, { clasp, lift, ahead })` · `ITEM_DEFS[id].drainGuard` / `shockGuard` / `fixed` · `ITEM_DEFS[id].evGuard` · `items` · `kit.weaponBlock(msg)` · `torch.model` / `torch.click` · `weapon`.

**THE PLAY KIT (v7.0)**: everything else a chapter may ask of the engine between its film and its decision (objectives,
a timer, a waypoint, reaction EVENTS of eight kinds, presence, conduct on the card, lying down, daylight tweened in play,
a timed decision, a saved phase), reached as `ctx.kit` in build() and `api.kit` in a scene, every verb optional and
absent from chapters 1–5. docs/V7.0-PLAY-KIT.md is the reference; the fixture chapter declares all of it, `fixturetest`
proves it. The code's shaping rule: a verb mutates kit state, the FRAME touches the DOM, so a chapter may call the kit
from inside build() before the HUD exists.

**EVERY MINIGAME SHOWS HOW IT IS PLAYED** (Chad's standing rule, v18.2: "The minigame window must have animations under
the title to illustrate how it is played ... This must always be a rule."). A briefed event's window always carries a
looping picture under its title: the chapter may name one (`demo:` — `drag`, `bar`, `beat`, `rapid`, `look`, drawn by
`#evDemo` in shell.html), else its kind's own (`EV_DEMO`). A NEW KIND OF MINIGAME is not done until it has its own
picture: a row in `EV_DEMO`, and a new class in shell.html if none of the five shows it; `chaptertest` fails a kind with
no row and a picture shell.html does not draw.

**NO GENERATED BLOCK FIGURES, ANYWHERE** (Chad's standing rule, v21.16: "You should never ever use those generated fake
block figures in any part of the game. They ruin the entire look of the game. All your generated block figures must all
be replaced by real 3d model characters."). A person in this game (a passenger behind a bus window, a face in a far
crowd, a kopitiam sitter, a figure in a film, his own legs under the lens) is one of the game's real character models
(cloned, posed, baked to a still if it never moves, cut to the part the shot needs, recoloured), never boxes, spheres,
cylinders or capsules arranged as a body, nor a body painted onto a canvas to stand for one; likewise any FIGURE (a
statue, a deity, a giant, an effigy): the scan or nothing. A placeholder until a model lands is INVISIBLE from its first
frame (only a proxy for a collider, a tap or a scene's handle, never a shape on screen), so a failed download costs a
person, never shows a block one; a person who cannot be a real model is left out, not drawn. A picture of a figure in
the world (a range's Figure 11 target board, a poster, a photograph) is a prop, not a person. v21.16 applied it to all
thirteen chapters (docs/V21.16-NO-BLOCK-FIGURES.md).

**NO PRACTICE AND NO PRACTITIONER IS EVER THE VILLAIN** (Chad's standing rule, v21.30: "the taoist medium should not react
so aggressively and ask customers to get out even if the customer dont agree with the medium, this is absolutely wrong
from a spiritual educational perspective ... The point was never to paint any religion or practice in a bad light.").
Every tradition here (Thai Buddhist, Taoist, Chinese folk, any other) and everyone practising one is shown sincere,
competent within their own training, kind to those who come to them, gracious when someone disagrees. A choice's
consequence comes from the PLAYER's own act and attitude (what he accepted, refused, provoked or never asked), never from
a practitioner turning hostile, mocking, greedy or cruel; nobody is shown the door for disagreeing. Where Master Z's
lesson is that a reading can be wrong, it is said as "each reads through their own training", never "this one is a
fraud". Read every line of a scene for this before it is voiced. (v21.0 broke it: e3c3's ending B had the medium go cold
and his assistant throw the young man out; docs/V21.30-PLAN.md §1.)

**AN OUTCOME SCENE IS A WHOLE STORY** (Chad, v21.30: "All the outcome cutscenes are too simple, short, some have awkward
silence or gaps where nothing is said, there is no proper narrative for each"). Each ending tells what he does, how it is
answered, what it costs or gives him, what he understands, the whole way through. No stretch passes in silence: a walk
is spoken over, a pause held by a sound with a reason. Four options are four different KINDS of answer, each its own
scene; two differing only in what he is thinking are one scene twice. An ending is read as a story before it is built and
its silences measured after; a review checking only frames, collisions and overlapping voices has not reviewed it.

**A GENERATED MODEL BEGINS AS A CHECKED PICTURE, AND A SACRED ONE AS REAL PHOTOGRAPHS** (Chad, 30 Oct 2026: "you should
not use Meshy text to model directly, the results will be very bad. You should first generate a reference image using
GPTimage, or using Higgsfield image generation using the best GPTimage model to generate a clean reference image against
a white background first, then check the reference image first, then using that reference image to generate the 3d
models on Meshy, using the best quality settings." and that evening, of a Phra Rahu made from a description: "your rahu
dont even look like the real thing. When you generate such statues or even amulets, you must always research real images
first and base it off real image references."). Never text-to-3D: a reference picture on white first (Higgsfield's GPT
Image at its best quality), LOOKED AT, then Meshy's image-to-3D at its best settings and its remesh
(masters/v24.19/make.sh). A STATUE, AN IMAGE OR AN AMULET (anything a believer would recognise) begins a step earlier:
photographs of the real thing found and studied (the temple's own, a museum's, a collector's), fed in as the reference
picture's image references, the picture checked against them before anything is modelled; a deity drawn from a
description is a guess wearing a sacred name: the lesson line's Pali stamp (v11.10) in bronze. An INVENTORY PICTURE is
painted in Chad's own style (`icontorch`, `iconamulet`): a near-black, grungy, scratched tile with a worn darker edge,
the object large, photo-real, lit hard from the upper left; his two icons go in as the style references beside the
object's own render (Chad: "your icon styles dont even look like my torch icons").

`shrine` is the engine's anchor for HER, not for the chapter's warm light (chapter 1's happens to be both; chapter 2's is
the gap beside the bed, its altar a separate thing on the other wall: getting that wrong made the safest object in the
room the source of the haunting).
- Advancing a chapter is `rebuildStage(next)`: `dispose()` then `build()`, never a page reload (which re-pays the GLB
  parse, the shader compile and the whole audio decode). `leaktest` keeps it honest.
- `assetBytes(name)` in main.js is the asset seam: hosted mode fetches fingerprinted URLs from `__ASSET_MAP_B64__`;
  embedded mode returns inline base64; `HOSTED` = the map is non-empty. Loaders never know which build they are in.
- **Outputs**: `dist/` (Netlify: a real doctype document, preloads, engine + chapter + assets content-hashed under
  `assets/`; since v15.2 the fonts too, `assets/fonts/`, one stylesheet per class of browser picked by an inline selector,
  Google's link for any other; re-take them with `node tools/fontsnap.mjs` if shell.html's font link ever changes, which
  the build asserts; `_headers` with year-long immutable caching, only `index.html` revalidating) zipped as
  `masterz-encounters-vN.N.zip`; and `hellnote.html` (everything inlined: built for the retired claude.ai preview, kept as
  the anywhere-fallback) mirrored to `wrapped.html`, which csptest loads; since v3.4 the other harnesses load `dist/`
  over testlib's server.
- The version lives at the top of `build.py` (`VERSION`): bump it each release. Since build 42 of e5c2's run (R111: "why does the version
  number not show the build number on the live site?") `BUILD` stands beside it and is BUMPED WITH EVERY BUILD THAT GOES
  LIVE, in the commit that makes it: the title screen reads "v29.1 · build 42", so the build on his phone can be held
  against a report.

Deliberately, and correctly, still the engine's: the ghost (she is the game's, not chapter 1's), the faint sequence, the cutscene
*language*, the sky. A chapter owns its location, its props and its four scenes, nothing else.

**The tenth leak (v4.1)**: the SKY was chapter 1's. Chapter 3 is a ceremony in a car park, and those happen in the MORNING
(Chad's call), so a chapter declares `daylight`: the dome's gradient, the background, the fog, the hemisphere, the key
light and its direction, the fill, the opacity of the stars and the moon. `applyDaylight()` MUTATES them in place beside
`applyGhostTerritory()`; chapters 1 and 2 declare nothing and stay at midnight. Why it is good, not merely asked-for:
chapters 1 and 2 hide her in the dark because that is what dark is for, and there is nowhere to hide at ten in the
morning. (Where she is in that daylight changed again at v4.3: Current state.)

**The ninth leak (v4.1)**: a cutscene may hold a chapter's own ambience loops down through `api.duck(name, k)`. Chapters 1
and 2 run room tones, and a room tone never stops; chapter 3 runs a ceremony, its opening film built on the moment the
drum does. A scene cannot call `loopVol()` directly (the ambient frame re-asserts every declared volume every frame), so
this is a multiplier that frame respects, cleared at both ends of every cutscene; chapters 1 and 2 untouched (`duckOf()`
returns 1 unless a scene says otherwise).

**THE FIGURE IN THE EQUIPMENT PANEL IS KEYED TO THE EPISODE** (Chad's rule, v5.29: "take note of this entire context in
memory, remember it well"). The rotating Master Zav in the inventory is the man the player is *becoming*, so his AGE
tracks the story:

| episode | chapters | figure | asset |
|---|---|---|---|
| 1 | ch1-ch5 | young | `zavyoung`: shipping now |
| 2 | ch1-ch5 | soldier | `zavsoldier`: shipping since v14.12 (Chad's model, in place of the teenager first planned; hosted-only) |
| later | the adult phase | adult | `zav`, the 990k-tri scan |

`ZAV_FIGURE` in main.js is that table and `zavKey()` reads it; the adult scan and every number that shaped it
(v5.08-v5.11: the meshopt pack, the no-mipmap rule for his atlas, the seam padding) is **kept, not deleted**: it returns
with the adult phase, and `ZAV_ADULT` is the fallback for any episode not listed. Since v6.0 keyed by EPISODE
(`episodeOf()`), as the engine knows what an episode is; episode 2 is one row (`2: 'zavsoldier'` since v14.12). Swapping
ages is a real swap: `zavLoad()` disposes the standing figure when `zav.key` no longer matches.

