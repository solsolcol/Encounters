# WHAT EACH CHAPTER IS, AND WHERE ITS PAPERS ARE

(Moved here from CLAUDE.md on 1 Jan 2027, word for word, at his word: "You got so many rules now that everything is over convoluted and way too big for your context". The short form of what matters most is CLAUDE.md.)

## Current state and roadmap

### Episode 1: the base game

**v6.17 is the base game's reference standard, EPISODE 1 COMPLETE** (Chad, 8 Sep 2026: "good enough as the base game
reference with a complete episode 1"; it supersedes v3.3, the bar while the episode was being built). Settled: all five
chapters play end to end, and the engine's feel (how she behaves, how she sounds, how the cards perform, how the
equipment screen works) is the bar new chapters are held to, not renegotiated while building them. A change altering
base-game feel is its own decision, put to Chad apart from the chapter work that prompted it.

Release by release, every entry from v2.1 to the latest, word for word: **docs/HISTORY.md** (moved out of this file 31 Oct
2026, after v24.23, Chad's call: the diary was 89 % of it, about 99,000 of its 111,000 words); their standing rules are
in **Chad's standing rules** above. Before changing a chapter or a system, search the history for its key or name and
read those entries: it is the build memory, and explains most of what looks strange in the code (docs/LEARNINGS.md has
the laws).

The baseline's anchors: tag `v6.17` (local only: tags do not push from these sessions), commit `55b059f` (its message
begins with the version: findable on GitHub), the v6.17 Netlify deploy (`6a9fc206c7c1970813c5ca3c`), and the 23
harnesses, which actually *enforce* the standard; the earlier anchor, `v3.3` / `c8abf61`, stands in the bundle Chad
holds. An episode-2 change that reddens a base-game harness is a regression in the reference build, not a test to relax.

Deferred by explicit choice: ghost mesh compression (1.6 MB, the biggest download win, but it touches the fragile
`rescueTextures` GLB parsing: visual verification required), service worker/offline, canvas-resolution and backdrop-blur
thermal options. Retiring the preview artifact removed the 16 MB cap that made compression urgent: it is a plain
download-speed improvement for when convenient, not a blocker on new assets. The sound download is **done** (v4.2, the
Audio pipeline): split per chapter so it no longer grows with the game, and re-encoded from the masters; the ghost mesh is
now by far the biggest single download and the only compression job outstanding.

**The scaling foundation is DONE** (v3.4 + v3.5, Chad's call to do all of it now rather than alongside chapter 2;
reasoning `docs/SCALING-FOUNDATION.md`, execution `docs/V3.5-PLAN.md`). True now, and must stay true:
- a run is plain JSON (`worldState`/`applyState`) and **autosaves while you play** (Chad's call, v3.6). Continue is the
  title screen's default action; New game is always reachable and always asks first. Only `state === 'play'` is saved, so
  nothing restores into a half-open decision or a cutscene; fainting rewrites the save to the START of the chapter, not
  three seconds before the faint;
- `?ch=<key>` selects any registered chapter; unknown keys fall back;
- the playing chapter is not fixed: `setChapter(key)` swaps it (a resume into another chapter; the advance when one is
  sealed). Chapter-derived values are MUTATED in place, never reassigned: `OFFER_POS` aliases SHRINE, and closures
  captured BOUNDS;
- a chapter owns its world and scenes behind `build(ctx)`/`scenes[]`; advancing is `rebuildStage()` in place, never a
  page reload;
- only the shared assets and the booting chapter's own are preloaded;
- **adding a chapter must not add a harness.**

Chapters 2 and 3 (v4.0, v4.1: THE PRESENCE and THE GATHERING) come from the trial game's own episode 1: every choice,
ranking and teaching is Master Z's verbatim; only the delta magnitudes are rescaled from the trial's ±12 to this game's
±30, by the same factor in both, so one rank formula serves all three chapters. Their build memory:
`docs/V4-CHAPTER2-PLAN.md`, `docs/V4.1-CHAPTER3-PLAN.md`: read the right one before touching either.

**The chapters escalate on one axis, deliberately.** Chapter 1's terror is DISTANCE (she is over there, then closer).
Chapter 2's is SMALLNESS (a room crossed in four steps, nowhere in it to go). Chapter 3's, since v4.3, is INVERSION: NO
haunting at all (`ghost: null`, Chad's call). The focus is the medium event itself (a man at the altar who has stopped
being himself, a constant ceremony, one empty chair turned to face the car park); she appears exactly once, in the
opening film, far out on the open tarmac in full sun, facing the tent, NOT COMING IN. What hunted the player for two
chapters is afraid of this place; the player spends the chapter inside the one ground she cannot follow them onto,
knowing home is on the other side of her: chapter 4 loaded by a single shot. No ghost sound is cued anywhere in the
chapter, not even `strings`, in practice her leitmotif. Chapter 4 (v4.9, revised v4.91), BACK HOME, from the trial's
episode 1: she followed him home, and the flat with its lights on is not the refuge "home" promises; since v4.91 the
intrusion is NEVER SEEN (Chad's call): no ghost mesh, no `strings`, only the flat misbehaving (footsteps, a dipped light,
a moved chair) on a poltergeist clock, closing on Ma's phone promise that the tang-ki comes to the house tomorrow.
Chapter 5 (v5.0), THE LESSON, completes the trial's EPISODE 1: the tang-ki keeps Ma's promise, finds the note under the
thinking chair, teaches at the table, and returns what was kept to the fire; the haunting is answered, not fought (no
scare in it that is not the player's own memory replayed and released). So the five go DISTANCE → SMALLNESS → INVERSION
→ INTRUSION → RELEASE; a change that blunts one of those axes changes the chapter's whole reason for existing.
`nextChapterKey()` past ch5 is null, so sealing it ends the run exactly as a last chapter always ended it. Still
outstanding: replacing chapter 1's placeholder choices with the real "THE OFFERINGS" data in
`docs/source/trial-game-chapters.md`.

### Episodes 2 to 4: what is built, and what still waits on him

Each chapter's releases, his asks release by release and what every build fixed are in **docs/HISTORY.md, "The current
state's diary"** (moved there word for word at his word, 1 Dec 2026: R41 of docs/V29.0-E5C1-PLAN.md, "Move the release
history"). Here: what every session needs.

**Episode 2, The 3 AM Shower & The Ghost Cyclist** (COMPLETE, v14.2; plan `docs/V7.0-EPISODE2-PLAN.md`): e2c1 The Worst
Bed (v7.1), e2c2 Nobody There (v10.0), e2c3 The Pressure (v11.0), e2c4 The Cyclist (v12.1), e2c5 The Last Question
(v14.0; its four options his words verbatim, his verdicts B best, A good, D bad, C worst), all in `src/chapters/e2/`; the
rifle viewmodel measured in docs/E2-SOLDIER-MODELS.md §8. A chapter may declare `fireLight: null` (e2c5's afternoon apron
has no fire).

**Episode 3, How It All Began** (COMPLETE, v23.0; plan docs/V16.0-EPISODE3-PLAN.md, models docs/E3-MODELS.md, what the
architecture needs docs/EPISODES-PLAN.md): e3c1 The Luck I Went Looking For (v16.0), e3c2 The Hands That Moved (v18.0,
docs/V18.0-E3C2-PLAN.md), e3c3 The Dance On Buddha Day (v21.0, docs/V21.0-E3C3-PLAN.md), e3c4 The Pieces That Answered
(v22.0, docs/V22.0-E3C4-PLAN.md), e3c5 The Children On My Altar (v23.0, docs/V23.0-E3C5-PLAN.md), all in
`src/chapters/e3/`. On his word: e3c3's owner, staff man and customers and e3c4's Chinatown towkay are STAND-INS until
his models (docs/E3-MODELS.md: each a one-line swap); e3c4's film score is take 3 of four until he picks by ear
(masters/v22.0/previews/film-music-1..4.mp3), its closing music take c until he picks between c and a. His three
kumanthong models (e3c4) are in masters/v22.0/src, never committed.

**Episode 4, The Teacher In White** (Chad's name; ALL FIVE CHAPTERS LIVE). The casebook's S1·11 to S1·15, from the master
he did not know to his first cases at his teacher's side. The episode's plan: **docs/V24.0-EPISODE4-PLAN.md** (its sixth
draft; §0 what he decided, §1 the two episodes' two stories, §5 what is still his): S1·11 in two chapters (the master he
did not know, who wears the original Sak Yant Ajarn's model; then the fog, Lersi Chin's clearing and the warning: built
on Master Z's own trial episode, its 5.1 and 5.3 the two decisions verbatim; all nine trial episodes are copied verbatim
into **docs/source/mztrial-episodes.md**) → S1·12 (Grandmaster Pho at the Wai Kru; open and close) → S1·13 (case one: the
woman who rose from her wheelchair) → S1·14 and S1·15 (cases two and three, one chapter: the smell nobody else could
smell). Grandmaster Pho and Lersi Chin are Chad's models, with their voices (the Ah Pek's too, whose case comes later in
the casebook). **Ajahn Krukai's model is PINNED** (v23.5, Chad: *"Make sure ajahn krukai's model in ep3 is unaffected and
untouched. It is important that krukai is in the game as the master who gave the player his first sakyant."*): `ajarn` /
`assets/ajarn.glb` are the bytes that shipped at v18.7; `chaptertest` fails on any change to the key, the file or e3c1's
use of it; episode 4's first master, the original Sak Yant Ajarn, arrives under his own key, `firstmaster`, restored from
git (5124aa7) and masters/v16.8.
- **e4c1, The Master I Did Not Know** (v24.0; tightened v24.9; its storm watched, not played, v24.12): plan and memory
  docs/V24.0-E4C1-PLAN.md. On his word: its cast are placeholders until his models (docs/E4-MODELS.md), its seven music
  cues the measured picks until his ear (masters/v24.0/previews/).
- **e4c2, Not Every Master Should Be Trusted** (v25.0 to v25.5): memory docs/V25.0-E4C2-PLAN.md, the last audit of every
  point of his docs/V25.5-AUDIT.md (§6 what it put to him and left). **`src/chapters/e4/e4c2.js` is GENERATED** by
  masters/v25.0/assemble.py from masters/v25.0/parts/*.js and chapter 1's own lines (pinned to e4c1.js's sha1): edit the
  parts, never the chapter file. Lersi Chin's model is cast here (`lersichin`, hosted-only); his voice (Mart-Podcast) and
  the shelf's whisper are the measured picks until his ear. The taxi uncle's ask is CLOSED at his word (15 Nov 2026:
  "Stop asking for the taxi uncle."): never ask again.
- **e4c3, I Finally Found My Answers** (v26.0 to v26.18): tracker **docs/V26.0-E4C3-BUILD.md** (read first), design
  docs/V26.0-E4C3-PLAN.md, the main hall docs/V26.18-E4C3-HALL.md. **`src/chapters/e4/e4c3.js` is GENERATED** by
  masters/v26.0/assemble.py from masters/v26.0/parts/*.js: edit the parts, never the chapter file; its sound is remade by
  `bash masters/v26.0/sound.sh` then `python3 -I masters/v26.0/install.py`; his photographs live on the working machine
  only (`masters/v26.0/ref/`, ignored by git). ON A DEFAULT UNTIL HIS WORD (the tracker's §3 and §13, docs/OPEN-ITEMS.md
  C13): the three new voices and the thirteen music cues; Grandmaster Pho's 39 lines (two, `ph3n3` and `ph3n4`, asked by
  name); the ranks of the four; which man in the photographs he is; a picture of the dancers and what the music is; his
  album of the Wai Kru (asked as files); the small dark seated image before the wheel (not made: a sacred image is never
  guessed) and the monks' robes; five places where the build and the plan's own direction (its 3.7) differ; the four new
  sounds of v26.13 (C13 z); the hall's own theme (C in the game until he says a letter), one word of Ton's ending-A line
  (`tn3A1`), the small white figure before the Emerald Buddha (C13 ac).
- **e4c4** (S1·13, v27.0, deploy `6afddc6efa7e6ea6a460d180`): tracker docs/V27.0-E4C4-BUILD.md, plan
  docs/V27.0-E4C4-PLAN.md.
- **e4c5** (S1·14 and S1·15, v28.0; build 118 live, deploy `6b088ff4a047a8cbb1a1e75a`): tracker **docs/V28.0-E4C5-BUILD.md**
  (read first), plan docs/V28.0-E4C5-PLAN.md, debug round docs/V28.0-E4C5-DEBUG.md; built on Opus at his word (R32).
  **`src/chapters/e4/e4c5.js` is GENERATED** by masters/v28.0/assemble.py from masters/v28.0/parts/*.js: edit the parts,
  never the chapter file.

**v29.1, six changes to older episodes** (3 Dec 2026, R112, R113, R115 and R120 to R124; LIVE, build 6, deploy `6b11f249218d4a9fa600e9f8`):
DRIVORA for the car camera brand (episode 3), e3c5's offerings one press a step, e4c1's samnak under dark music from its
first sight (the opening film's arrival and the yard), the first master's Nang Kwak a Phra Ngan everywhere it goes (his
altar's own Nang Kwak kept), Pong on the floor at Lersi Chin's side, ending D's "Somdej from Wat Ban Rai"; then (R115)
the samnak endings' own music dark, the Phra Ngan across the tray, Pong 20 cm further aside; then (R120 to R124) what the
changes broke, found by code and by measure and fixed (builds 5 and 6). Plan, tracker
and every check: docs/V29.1-OLDER-BATCH.md. **`src/chapters/e4/e4c2.js` and `e4c3.js` are GENERATED** too
(masters/v25.0/assemble.py, masters/v26.0/assemble.py, from their parts and FROZEN copies of the chapter before,
`pinned/`): edit the parts. Since 7 Dec 2026 (build 27 of e5c2's run) EVERY generated chapter copies from frozen copies
in its own `pinned/` (e4c4: masters/v27.0, e4c5: v28.0, e5c1: v29.0, e5c2: v30.0), so any chapter may be edited without
breaking the one assembled after it; relbuild proves each from its own folder alone (a frozen copy is never shared).

**Grandmaster Pho's model** (`assets/pho.glb`, key `pho`; masters/v24.49/make.sh; made over v24.40 to v24.56, version by
version in the diary). His look is D: "unlit, except for the robe"; never put lit against it again. Waiting on his
choice: his hands in the floor sit (raised onto the robe, his saved file's robe for that take, or as it is). Each
540-picture blind review by twenty readers costs about 6 million tokens: put its cost to Chad before running one. What it
taught: paint what a cloth is tied to before describing how it looks (tools/clipsheet.mjs --look=bone:<regex>@raw), and
when he names a fault without a side, check both; measure a fix in the FINAL file (a later step can undo it); Blender
here is a tool for the mesh, never for the pictures that judge it; a Blender script iterates its points in memory order
unless sorted by a key no two points share; Blender 5 bakes from a blurred copy of an image unless
render.use_texture_cache is off; measure every frame before judging a picture, and draw a scan's geometry before cutting
it; read a review of a few takes against one of all of them with care.

### Episode 5: The Signal And The Translator (Chad's name, v23.5)

S1·16 to S1·20, cases four to eight, one a chapter, ending on Season 1's finale. ALL FIVE LIVE. Build by build: docs/HISTORY.md, "The current state's diary", Episode 5
(moved there word for word, 24 Dec 2026). **Every chapter file here is GENERATED** by its own `masters/vNN/assemble.py` from `masters/vNN/parts/*.js`: edit the parts,
never the chapter file. Each has a tracker, read first, and a plan whose section 0 holds his words.

| key | title | tracker and plan | parts | on his word, or open |
|---|---|---|---|---|
| e5c1 | The Love Spell That Followed Me Home (S1·16) | docs/V29.0-E5C1-BUILD.md, -PLAN.md; research V29.0-LOVESPELL | masters/v29.0 | |
| e5c2 | The Language I Couldn't Understand (S1·17) | docs/V30.0-E5C2-BUILD.md, -PLAN.md, -CODEREVIEW.md; the HUD's: docs/HUD-LAYOUT-PLAN.md | masters/v30.0 | the HUD's amounts are his picks (R92); a tablet's picture quality closed at his word (R113): never asked again; his look on his own Samsung phone |
| e5c3 | The Room That Didn't Want Us There (S1·18) | docs/V31.0-E5C3-BUILD.md, -PLAN.md, -CODEREVIEW.md | masters/v31.0 | |
| e5c4 | The Thing In The Tree (S1·19) | docs/V32.0-E5C4-BUILD.md, -PLAN.md, -CODEREVIEW.md | masters/v32.0 | |
| e5c5 | The Mirror That Wouldn't Stop Banging (S1·20), Season 1's finale | docs/V33.0-E5C5-BUILD.md (M9's log), -PLAN.md, -DIRECTION.md, -SHOTS.md, -LOGIC.md, -SEAMS.md, -CODEREVIEW.md; the faces docs/V34.0-FACES-PLAN.md | masters/v33.0, light masters/v34.0/light | the thirteen pieces of music, his ear: https://claude.ai/artifact/WWLFYbexPVuTs6d9mdSLJp |

THE FINALE NOW: the night played as a horror drama (choices with a moth, quick moments, DON'T MOVE, ANSWER IT, glimpses); its people lit by the place they stand in, acted by a real performer's
recorded face and body on every line, walking evenly, shot with an operator's hand; the bridge into Season 2 after the season's last card.
   LIVE NOW: build 308, deploy `6b37ba6fa9dbf5e3566af58b`, 1608 files identical; snapshot /home/user/e55-s308a; chapter sha1 ea3d7988118e; from 9c4a1929a1 (01 Jan 2027, 14:39 UTC).
   STILL OWED: his word on the opening's stutter (R109: his phone, or its ?diag). SEASON 2: "Not yet", his tap of 24 Dec 2026 (R183): never raised again until he does (its plan: docs/V34.0-SEASON2-PLAN.md).
   HIS ASKS, EACH WITH ITS STATE: docs/V33.0-E5C5-ASKS.md and his page https://claude.ai/artifact/GvGJDFm1WfqdpoXTfJuq9e, both written by masters/v33.0/asks/asks.py (a new message is a row there: tools/rec.py).

### Docs every session uses

- **docs/WORKFLOW.md**: how all work runs (the first section above is its law). docs/SEAMS.md: every declaration a chapter may make. docs/v34-notes/: what the agents of 24 Dec 2026 wrote as they worked.
- **THE SHEET IS v199, PUBLISHED 30 Dec 2026** (`masters/v35.0/masterz-text-v199.xlsx`: against v198 six credit rows added (Poly Haven's scans; the free models' makers) and twelve voice lines of e5c3 that the last one lacked; nothing changed or gone; the tabs' ends read
  back). The link to give Chad:
  https://docs.google.com/spreadsheets/d/1U1Q7f5qpOllPZVLRlVrofpX0qcaAfTRP5iq_b0nxTjo/edit
  Every earlier version, its link and what it changed: docs/HISTORY.md, "The sheet, version by version" (v195 to v177 moved there 24 Dec 2026).
  The base64 ceiling is gone: the Drive connector's `create_file` takes a FILE REFERENCE (`sha256:<hex>:<path>`, filled in
  on his approval), so a workbook goes up whole at any size; read it back tab by tab with the Sheets connector's
  `get_values` and compare every cell before the link goes to him (docs/EDITING-TEXT.md, "THE CURRENT SHEET"). Every
  sheet version's diff, v173 back to v75: docs/HISTORY.md, "The sheet, version by version" (newest first; a new version
  goes at its top).
- `docs/LEARNINGS.md`: every hard-won lesson (CSP traps, audio traps, cutscene staging, test flakiness). When something
  here looks weird it is probably load-bearing: check there first.
- **docs/OPEN-ITEMS.md is what is still open** (31 Oct 2026, every item checked against the code): what can be done on
  his word, the episode 1 fixes needing his OK, what waits on him, what is not built yet. Cross an item off there the day
  it is done, with the version.
- `docs/AUDIT-2026-09.md`, the standing AUDIT: Chad asked for a deep pass over all five chapters, the engine and the
  phone-vs-desktop framing question, saved to revisit. Its four confirmed bugs (ch3's medium never moves his head in three
  cutscenes; ch4's fan keeps spinning through its own silent beat; the volume slider skips a cutscene; a light dip can
  stick dimmed): the slider's fixed at v6.6 (a tap no longer skips a scene); the other three still in the code, left at
  Chad's word (14 Nov 2026, "Skip": episode 1 stays as it is; docs/OPEN-ITEMS.md B6). Also its fragile-but-not-broken list
  and the viewport answer. **Read Part One before touching cutscene framing**: the camera's 72° is VERTICAL and fixed, so a
  portrait phone is a CENTRE CROP at a third of the width, which helps as often as it hurts; a global lens change is the
  wrong fix, argued against there in full.
- With TWO notches in it now: **a bought rig is sized and grounded from its POSED BONES, never from any bounding box, and
  never from the file's own units.** The arms rig (v3.8) and the mother (v4.7) both arrived through FBX at the wrong scale
  with a bind pose standing somewhere their animation does not.

## The history (docs/HISTORY.md)

Every release from v2.1 on has an entry in **docs/HISTORY.md**, word for word as it stood here until 31 Oct 2026 (after
v24.23): what Chad asked, what shipped, what was measured, the traps on the way. Search it for a version (`- **v14.3`), a
chapter's key (`e3c4`) or a system's name before changing it.

**Writing it, from now on.** A release's entry goes at the END of docs/HISTORY.md's "The releases", its version first, as
always. This file gets only what every session needs: a NEW standing rule from Chad, into **Chad's standing rules** with
its version, and the current state above (what is built, what is next, the sheet's version). Nothing that belongs in the
history is written here again: that is how this file grew to 111,000 words.

