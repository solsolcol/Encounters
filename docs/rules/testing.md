# THE TESTS

(Moved here from CLAUDE.md on 1 Jan 2027, word for word, at his word: "You got so many rules now that everything is over convoluted and way too big for your context". The short form of what matters most is CLAUDE.md.)

## Testing

(SINCE 24 DEC 2026: every build is stepped through all its films and through the faces' own test on the rented machine before it is sent, and what it had is held against what it has: docs/WORKFLOW.md sections 5 to 7. The harnesses below run there too, `REAL_GPU=1` with tools/gpu/env.sh sourced.)

25 harnesses (the twenty-fifth, `hudtest.mjs`, is the HUD's net in short: v30.0, below), listed in `runtests.mjs` with one-line purposes and a group tag (`node runtests.mjs @engine` / `@release` /
`@chapter`). **The rule that stops the suite growing with the game: adding a chapter must not add a harness, nor must
adding an episode (v6.0).** Per-chapter correctness is one data-driven file, `chaptertest.mjs` (keys resolve, deltas are
in scale, the stage is inside its own bounds, every asset key exists in build.py, every choice has a scene), run in plain
Node in under a second, no browser. `fixturetest.mjs` proves the engine plays a chapter it has never seen; `leaktest.mjs`
that a chapter gives the GPU back what it took. All use `testlib.mjs` (portable browser launch + repo-relative paths).
Since v3.4 `testlib.PAGE` serves `dist/` over a local HTTP server, so the suite drives the HOSTED build (the one players
load) and needs `npm run build` first. The one deliberate exception is `csptest.mjs`, which serves `wrapped.html` itself
under the strict no-blob/no-data CSP that shaped the hand-parsed loaders. **Since v6.4 pressing Start is a FILM**
(chapter 1's prologue): every harness that presses Start reaches play through testlib's `toPlay` (wait for the film or
play, skip the film, wait for play); harnesses testing a film wait for `cine` themselves; one waiting for `play` straight
after Start times out, not fails wrong. On a real machine set `REAL_GPU=1` for much faster runs; in a GPU-less container
SwiftShader runs ~1 fps: trust state polls, never stopwatches. The full suite in batches if the shell has a time cap.
Debug/screenshot one-offs are gitignored by design: write them freely; they die with the session.

**THE HUD'S OWN NET (tools/hud/, v30.0; docs/HUD-LAYOUT-PLAN.md §7 and §8).** A change to the stylesheet, to the HUD's
scale or to where a HUD thing stands is proved by these, never by "my tests passed" (each runs on the fixture chapter,
which boots in seconds; each writes one line a case as it comes, goes on from where it stopped, and has a hard limit a
case):
- `samedecl.mjs`: every length the build rewrote computes the same as the one written, asked of the browser (`PLANT=1`
  spoils some on purpose: it must catch them all). The same test is the phone's own check, `dist/hud.html`.
- `samestyle.mjs`: every element of the page under the stylesheet as rewritten and as written: nothing differs where
  the scale is 1; only the scaled roots differ where it is under 1.
- `scalecheck.mjs`: everything drawn on the HUD followed the scale.
- `hudsweep.mjs` (states in `states.mjs`; `FRESH=1` opens each state on the page it is read on, for the minigames;
  `SHOTS=all DPR=2` for pictures to be looked at full size) and `hudreport.py --vs <baseline>`: every drawn thing against every other, in
  every game state on every page size: the faults gone, NEW (a regression until explained) and still there; and every
  box against the baseline's: the same, meant (the game says why), or UNEXPLAINED. A baseline is a sweep of the build
  before the change (`cp -al dist <snap>` first).
- `hudmotion.mjs`: every state entered on a page already its size, every placed thing read twice on every drawn frame:
  a thing that moves after it is first drawn, with nothing new on the page to move it for, fails the run.
- `hudplant.mjs`: THE CHECK'S OWN STRENGTH: sixteen planted faults on two page sizes (a thing moved onto another,
  pushed off the page, drawn under a finger's size, its words clipped), laid and read in one task of the page so the
  placing logic cannot heal them first; every one must be caught, and a miss names a blind spot of the check.
- `hudtest.mjs` (repo root; `node runtests.mjs hud`, group release): THE NET KEPT AS A HARNESS: the planted faults all
  caught, the rewrite the same, every HUD state on four pages clean (his 384 x 650, 390 x 844, 740 x 340, a
  1,280 x 720 window), nothing moving after it is drawn, and (build 40) a phone treated as a phone whatever it says
  about hovering, and (build 41) the compact bars on one line. A finding understood and left is named in its KNOWN
  list with its reason, never passed by a kind or a state. About twenty minutes; the full sweeps are still what proves
  a change to the HUD.
- `phonetest.mjs` (build 40, R102; 24 kinds of device since build 41, R103 to R109): THE ONE CHECK THAT DOES NOT RUN ON
  AN HONEST LAB PHONE. It gives the page what a real device gives: its pointer's answers (Blink's own settings), its
  name, its client hints (the browser's own override), its screen, a real touch (the browser's own input path). Twelve
  forms of a Samsung (every name on Samsung's own page, each with its worst answers; only the brand; only the model),
  other makers' phones and browsers, an iPad and an Android tablet, a tablet hiding its name, a touch laptop, a
  desktop. Passes only if every Samsung and every phone is drawn exactly as an honest phone is, to the pixel, with the
  thumbs' hint, nothing of the mouse's and the pointer lock never asked for (counted from the page's first line), and
  the laptop and the desktop keep everything a mouse has. `OUT=<dir>` for pictures and ?diag's; `LIVE=<the site's
  address>` reads the live site after a deploy.
- `barscheck.mjs` (build 41): the compact stat rows' three bars start and end on one line with a worn amulet's number
  up: a fault of alignment, which no check of what lies over what can see. The harness's sixth check.
- `democheck.mjs` + `democmp.py` (every minigame's looping picture, frozen at stated moments, a build against a build)
  and `briefcheck.mjs` (every chapter's own instructions in their window on seven page sizes).
- THE WINDOWS' NET: `winlist.py` (every window the game can open, listed from the source), `winsweep.mjs` with
  `wincheck.js` (every window opened as a player reaches it, every chapter's own words laid in it, twelve phone pages
  and the desktop's: off the page, cut, covered, met, a box that scrolls with nothing to say so, a button under a
  finger's size, its smallest sentence, a mark with nothing under it) and `winreport.py --vs <baseline>` (gone, NEW,
  still there); `sealcheck.mjs` (every card of a choice confirmed on every page, the window read while it seals). Never two
  desktop-size sweeps at once on this box: they starve each other to a tenth of their speed.
The registry of what is on the HUD is ONE file, `src/hudlayout.json` (what stays, what gives way and how, what follows
the 3D picture, which roots follow the scale): the build, main.js and the checks all read it; a new HUD thing is a row
there, never a rule about a pair of things. A build's snapshots share the disk through hard links only when built with
`ENC_DISTLINK=1` (a plain build writes 1.4 GB again: the disk filled on 7 Dec 2026).

