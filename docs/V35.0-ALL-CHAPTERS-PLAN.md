# v35.0 · Every older chapter lifted to the finale's level

READ FIRST after any restart: section 0 (his words), section 3 (where it stands), section 6 (how a piece is picked up). Every line of section 3 is ticked and pushed the moment it is true.

## 0. His words

| R | His words | What it means here |
|---|---|---|
| 238 | "Only after everything is fully done for this chapter up to the highest most stringent quality, work backwards to all previous chapters and improve every single chapter with this chapter 's same level of quality and polish, cinematic framing, camera movements, facial animations, expressions, lip sync, body movements , depth of field, motion blur, lighting, everything you've done for this chapter, even things that i forgot to name here, all the optimizations and improvements and refinement we've done to reach until dawn level of quality, to be fully applied at the same level towards older episodes so that the older episodes don't look out of place compared to this latest chapter. Do everything that it takes to make it happen. Plan well, orchestrate well, save everything frequently and be very wary of potential restarts and crashes and be prepared for it. Execute continuously until it is all done." | The finale first, whole; then backwards: e5c4, e5c3, e5c2, e5c1, e4c5 to e4c1, e3c5 to e3c1, e2c5 to e2c1, ch5 to ch1. No question put to him on the way |
| 239 | "You may rent more new gpus and machines with higher core counts in order to make it possible to upgrade the older chapters" | More than one machine, chosen by measure (the processor is what the work waits on); each cost in docs/V34.0-GPU-LOG.md; each off when nothing is ready for it |
| 240 | "When you update the older chapters , you need to be very careful not to break anything, and be sure the framings are perfect on mobile and desktop and careful to check for issues with how it all looks. Whatever you do for the older chapters need to be clearly superior and better to what currently exists, which is carefully curated and done with my taste, so you need to surpass it clearly." | What stands is the thing to beat; a tie or a doubt keeps it; every shot judged on a phone's page AND a desktop's |
| 241 | "You should not remove or delete anything from the older chapters, but you can add to them" | Nothing ever taken out |
| 242 | "Meaning to say, you can add more things or new things or improve, enhance, refine, upgrade, but not delete or remove anything" | Add, improve, refine, upgrade; never remove |
| 244 | "And this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too" | THE CAMERA IS THE FIRST THING EVERY OLDER FILM GETS: the operator's hand (somebody behind the lens: breath, small natural shake, the late start and the settle of a move), focus that goes to whoever matters, moves with a reason, the film look. He said it of the finale as it is live in builds 194 to 199: that camera is the measure |

Standing words that bind this work as much: his characters are never rebuilt (R200), only how they move and how they are lit; his delivered models and their paint untouched; Master Zavier calm (R184); eyes open, no smirk, eased, lips on the words (R185 to R187); necks hardly move (R75); no AI video (R192 to R194);
always music, and heard (R56, R58); episode 1's feel is the base game's reference and is not renegotiated; Ajahn Krukai's file is pinned; gold is Grandmaster Pho's alone; no practitioner is ever the villain.

## 1. The law of this work

1. **BEFORE A CHAPTER IS TOUCHED** its "before" is on disk: its INVENTORY (every film with its length, cuts, lines and cues; every order, phase, choice, outcome, game; every person, prop, light, sound and word: `docs/inventory/<key>.json`, written by the tool of PLAN-A) and its FILMS and PLAY STILLS on a phone's page and a desktop's (H-BASE, on the second machine's /workspace/base/<key>/).
2. **HIS PICKS ARE LISTED AND KEPT**: what he chose, corrected or praised in it, by film and moment, with where it is written (the surveys).
3. **EVERY FILM GETS ONE OF THREE VERDICTS**: LEAVE (it is right), LIFT (named things of the finale's are added, or a thing that stays is shown better), ADD (a new moment or shot beside what is there). There is no verdict that removes.
4. **OPT-IN, PER FILM**: an engine default never changes; a film that declares nothing is drawn bit for bit as before, and that is proved.
5. **CLEARLY BETTER OR NOT AT ALL**: the same moment before and after, phone and desktop, to a judge who does not know which is new. It goes in when the new one wins with sureness 3 or more on both screens; a tie, a doubt or a loss on either keeps the old one.
6. **NOTHING BROKEN**: the inventory says nothing is missing; the net (tools/net) says that only what the parcel's own list declared has changed, a reason a row, everything else refused; the motion check steps the chapter's films (its table in tools/filmcheck/page.js is written with it); chaptertest, walktest and the chapter's own probes; Continue from every phase; played through by real taps to every ending; the cost of a frame and of its download beside what it was.
7. **LIVE AT ONCE** when it has passed (R171), chapter by chapter, its own build number, its two-tap way back on Netlify.

## 2. The order

e5c4, e5c3, e5c2, e5c1 · e4c5, e4c4, e4c3, e4c2, e4c1 · e3c5, e3c4, e3c3, e3c2, e3c1 · e2c5, e2c4, e2c3, e2c2, e2c1 · ch5, ch4, ch3, ch2, ch1. What is made for all of them (section 4's library) is made once, first, and frozen before the chapters begin side by side.

## 3. Where it stands

- [ ] The finale fully done (its own tracker: docs/V33.0-E5C5-BUILD.md; what is left: the checklist's foot)
- [x] The standard: the 157 things the finale has, row by row, each with its cost, his picks it could trample, how better is shown and what proves nothing broke; the twelve moves of the shared library; the pipeline of one chapter (PLAN-A, 24 Dec 2026, 22:10 UTC: docs/V35.0-STANDARD.md)
- [x] The inventory tool, proved (a broom deleted from e2c1's code is told by name and by the space it filled), and every chapter's "before" written with it: tools/inventory.mjs, docs/inventory/ (24 chapters). IT STANDS IN EVERY BUILD (tools/build.mjs): words, films, cues, lines, games, files and takes in 4 seconds; with `--run` the chapter as it plays, before a piece of it is handed in. 24 Dec 2026, 22:10 UTC (PLAN-A)
- [x] The surveys, with his picks and a verdict for every film: e5c4 to e4c1 docs/V35.0-SURVEY-E5-E4.md (PLAN-B), e3c5 to ch1 docs/V35.0-SURVEY-E3-E2-E1.md and -SHOTS.md (PLAN-C); my rulings at the top of each (24 Dec 2026, 22:00 UTC)
- [x] The films and play stills of all 24 as they are, phone and desktop: 312 of them, no page error (H-BASE; second machine, session 03f55690, 32 cores, 104.04 credits an hour, rented 24 Dec 2026 21:01 UTC)
- [x] THE DIRECTIONS (mine, 24 Dec 2026): each chapter's page docs/V35.0-<KEY>.md says what it is about, the one idea of its lens, what is done to every film and why, its people, light, sound, the strength of the hand, and what nobody touches: e5c4, e5c3, e5c2, e5c1, e4c5, e4c4, e4c3, e4c2, e4c1, e3c5, e3c4, e3c3, e3c2, e3c1, e2c5, e2c4, e2c3, e2c2, e2c1, ch5, ch4, ch3, ch2, ch1: ALL TWENTY-FOUR (22:58 UTC)
- [x] The motion check reads any chapter that has a table (L-TOOLS, build 206; episode 5's four have theirs, on a desktop's and an upright phone's frame: docs/V35.0-MOTION-FIRST.md says what to mend first)
- [x] ALL TWENTY-FIVE CHAPTERS MADE OF PARTS (L-TOOLS, 1f06d8ff, 24 Dec 2026, 23:45 UTC): the sixteen written in one file cut to the byte into masters/up/<key>/parts; every build refuses a chapter that is not what its parts make; so several lanes work on one chapter at once
- [x] THE NET (L-NET, tools/net): every chapter's bodies, lens, words, cues and light over its films and play, 402 segments and 152 minutes for the 24, held against what is kept of them: "the same" or not, by name; and the merge gate reads an older chapter name by name where a commit says it is changed (`Chapters: e5c4 (what)`)
- [x] TODAY'S FAULTS OF SEVEN CHAPTERS MENDED (PLAN-B: e5c4's nothing, e5c3's lift, number and two people, e5c2's face, e5c1's packet, e4c5's bag, room and shop, e4c4's light, e4c3's hand and lean, e4c1's roof): 56 pairs before a judge who did not know which was new, 25 Dec 2026, 00:13 UTC: 54 new (48 clearly), 1 today's (slightly), 1 the same. ACCEPTED, waiting for the finale's close; first each thing the new pictures no longer hold is given its time elsewhere in the same film (R241); the diffs: scratch plan-b/mend/out, and their leads for the next round in the judge's own words
- [ ] The shared library, lifted from the finale by script (section 6's ruling): [x] the camera (L-CAM: src/films, the seam `filmLife`, IN since ed6fc7ef, 24 Dec 2026, 23:49 UTC, worn by no chapter; all 25 the same without it; its trial films judged 25 Dec 00:00: 8 new, 2 today's, 1 the same: four mends before a chapter wears it) · [x] the people (PLAN-A: src/people, the seam `ctx.lib.people`, IN since dab83d93, 25 Dec 2026, worn by no chapter; all 25 the same) · [ ] the light (H-LIGHT, after the finale's) · [~] heads (F-CAST, e5c4's nine)
- [ ] JUDGED BY A FRESH EYE, 25 Dec 2026, 00:26 UTC: e5c3's movement (E5-MOVE), 34 pairs: 14 better, 4 worse (D's whisper on a phone ends on what reads as a shut door; C at the lift, his head against the edge; D's bag, both screens, twice still creeping), 16 the same: the four go back to today's or win before anything goes in. PLAN-B's mended cuts counted, head by head and thing by thing, for how long each stands inside the picture (seen.js): nobody shown less than half as long as today. L-TOOLS' first reading of e4c5's ten films by the game's own player on a stepped clock (38 s): 388 leads, 282 of them walkers turning a corner or standing still in one picture.
- WHOSE FAULTS ARE TODAY'S OWN, for each chapter's lift: e5c3: a far bed that pops in and out behind the near one (C 32.6 s, D 34.1 s), light inside Desmond's nostrils, a ragged skin-coloured edge at his collar, his rocking 27 % of the picture's width at the lift before a still wall. e4c5: Ton and Jun turn 58 and 54 degrees in one picture (opening 24.5, 25.1 s), both their feet jump 30 cm as they stop (27.7, 28.8 s); Grandmaster Pho's right hand flies 0.87 m in a tenth of a second, five times, in every ending from 7.9 s.
- [ ] e5c4 · [ ] e5c3 · [ ] e5c2 · [ ] e5c1
- [ ] e4c5 · [ ] e4c4 · [ ] e4c3 · [ ] e4c2 · [ ] e4c1
- [ ] e3c5 · [ ] e3c4 · [ ] e3c3 · [ ] e3c2 · [ ] e3c1
- [ ] e2c5 · [ ] e2c4 · [ ] e2c3 · [ ] e2c2 · [ ] e2c1
- [ ] ch5 · [ ] ch4 · [ ] ch3 · [ ] ch2 · [ ] ch1

## 4. The standard

docs/V35.0-STANDARD.md (PLAN-A, whole since 24 Dec 2026, 22:10 UTC): the 157 things the finale has; how the finale's code becomes a library every chapter declares from (its section 2, the moves M0 to M11, each proven to change nothing before it goes in); the ten steps of one chapter and the lanes that never meet in a file
(section 3); what could go wrong and its guard (section 4). WHERE IT AND SECTIONS 0 AND 1 HERE DISAGREE, THESE WIN: nothing is removed, a tie keeps the old one, phone and desktop both, and what he settled is not put to him again, it is left as it is.

## 5. The chapters

Each has its own page, written by me before its first line of code, from its survey, its films as they are and its plan: docs/V35.0-<KEY>.md (docs/V35.0-E5C4.md is the first). The order inside a chapter is the survey's 0.4: its "before" kept; the motion check's table and what it finds; THE CAMERA FIRST OF ALL HE SEES (the hand behind the lens,
faces stood by their eyes, a speaker who is seen, focus); eased poses, walks, steps, breath; light on people from the lamps, the colour; faces, eyes, lips; baked rooms; the added moments; the blind judging on both screens. Each step is a build that can go live alone; what does not clearly win is not in it.

### 5.1 The credits (24 Dec 2026, 22:00 UTC: 2,832)

The two machines take about 165 credits an hour: seventeen hours. The surveys count about a hundred hours of work for the twenty-four chapters. So: (1) ONE machine once the finale is closed (the 32-core one, which builds releases as well); the other is stopped; (2) it is on only while jobs are ready in a batch: a chapter's whole set of films is six to ten
minutes of it, so a chapter needs about an hour and a half of card in four rounds; (3) everything that draws nothing, and every still that a judge reads, on GitHub's free machines (H-FARM is proving that they can film); (4) no credits for models: every person and place of these chapters exists. ElevenLabs: steps, breaths and small sounds only.

## 6. How a piece is picked up

- The planners' working folders are in the session's scratchpad (`ag/plan-a`, `ag/plan-b`, `ag/plan-c`, `ag/h-base`); what matters of them is copied here and into docs/ as it lands, never left only there.
- WHO HOLDS WHAT (24 Dec 2026, 21:21 UTC; each works in `$S/ag/<name>`, commits nothing, hands a patch): PLAN-A the standard and tools/inventory (what is in each chapter; nothing removed) · PLAN-B the survey of e5c4 to e4c1 · PLAN-C of e3c5 to ch1 · H-BASE the films and play stills of all 24 as they are, tools/gpu/recany.mjs · L-CAM the
  finale's camera for older films (src/films/hand.mjs, over.mjs, the seam `filmLife`) · L-NET the fingerprint of every film and phase of all 25 (tools/net) and the same-picture proof · L-TOOLS the splitter and the one assembler, the motion check's tables a chapter, the face pipeline a chapter · H-OWED the exam (tools/exam: a chapter played by real
  taps to every ending, phone and desktop). A piece whose agent is gone is begun again from the brief in this line and the standard's section named beside it.
- SINCE 22:13 UTC, 24 DEC 2026. MY RULING ON THE SHARED LIBRARY (it stands over the standard's 2.4 "the finale calls them"): THE FINALE IS NOT REWRITTEN TO CALL A LIBRARY and no older chapter's own code is taken out; the library is made FROM the finale's code by a script that lifts functions by their names (run again on its last build), opt-in, for
  what an older chapter ADDS. The finale is right as it stands and nothing of it is risked for tidiness; the proof is then only "absent = absent".
  PLAN-A: src/people (adopt a person made any of the four ways; changes eased, feet that stand, weight, breath, walks, seats), `$S/ag/plan-a/people` · PLAN-B: the eight things a player sees wrong today in e5c4 to e4c1 (survey section 11), one small diff each, `$S/ag/plan-b/mend` · PLAN-C: the same for e3c5 to ch1, its list first,
  `$S/ag/plan-c/mend` · L-CAM adds `place` (eyes stood where they belong) and `cut` (a close picture laid over a long shot that runs on beneath). All of it WAITS for the finale's close before it goes live.
- SINCE 22:46 UTC, 24 DEC 2026: ONLY THE MAIN SESSION MERGES AND PUSHES A BUILD, after it has read the whole patch (docs/WORKFLOW.md section 5's conveyor holds any build whose commit is not in SHIPDIR/read.txt). STILL PICTURES ARE TAKEN ON GITHUB'S FREE MACHINES, full size, the same as the card's to 44 dB (H-FARM; tools/farm/farm.py, docs/FARM.md); the cards film MOTION only, one recorder an agent.
- F-CAST (since 21:41): the heads of e5c4's nine people by the face standard, made by one command, on machine 2 (`$S/ag/f-cast`). PLAN-B and PLAN-C are done with their surveys.
- The rented machines: docs/WORKFLOW.md section 4. A second one: `HELPER=1` before `bash up.sh` (it never builds a release). More processor cores cost about 1.18 credits each an hour (an L40S with 16: 85.16; with 32: 104.04; 64 is not offered; two cards: 142).
