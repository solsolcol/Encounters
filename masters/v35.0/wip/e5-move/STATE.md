# E5-MOVE · where it stands (25 Dec 2026, 01:40 UTC): ALL THREE CHAPTERS HANDED OVER

| chapter | diff | the file it makes | motion faults, desk / phone | the net |
|---|---|---|---|---|
| e5c3 | out/e5c3.diff (= $S/accepted/e5c3-move.diff) | c3g.js dc6b0a6cd534 | 30 to 0 / 0 new | the same, 48 allowed |
| e5c2 | out/e5c2.diff (= $S/accepted/e5c2-move.diff) | c2b.js 60961857ac78 | 34 to 0 / 0 new | the same, 4 allowed |
| e5c1 | out/e5c1.diff (ceb4a6c93b10) | c1q.js 7a2845e442e9 | 96 to 0 / 101 to 0, 4 meant | the same, 134 allowed |

Each is cut over PLAN-B's finals and laid cleanly on the repository at e6f26185 (tested, all nine diffs in order).
The judge of e5c1: judge-e5c1/ (25 pairs, ASK.txt), its key judge-e5c1-key.json.
My tree with every mend: tree/ ; the recipe of e5c1: m1.py with m1b.py; of e5c3: m3.py.
If the judge refuses something in e5c1: mend in tree/masters/v29.0/parts, assemble with --out, rebase.sh, mkdist.sh + net, cut the diff again (the command stands in the last lines of this file).
   git diff -- masters/v29.0 tools/filmcheck/e5c1/{allow,baseline,baseline-phone}.json tools/net/allow/e5c1-1.json > ../out/e5c1.diff

## 25 Dec, 02:07: PLAN-B's stop on e5c3, answered
The whole guard (tools/inventory.mjs --run) by invrun.sh <key> <file> (plain Node, half a minute, the build as symlinks: no dist copy is kept any more): e5c1 ok, e5c2 ok, e5c3 stopped on two "cuts" that were throws inside a shot.
out/e5c3-inventory.py takes those two off docs/inventory/e5c3.json; with it e5c3 is ok, and so is the live build. trace.sh gives the lens of every film ten times a second and each cut looked at a hundredth at a time (field `fine`).
For the motion check and the net give ENC_DIST=/home/user/e55-s2XXa (the standing snapshot): dist-base, dist-pb and dist-my are gone.

## 02:15 to ... THE JUDGE'S SIX (after the compaction)
- e5c1's judge: 17 mine, 6 today's (7, 11, 14, 15, 20, 23), 2 the same. MAIN: the six go back to today's or win; 9's head whip on the stair is mine too; keep: the quiet turn without the duck and a hand toward the handle (2, 12), the city beside the altar (6), the longer look down the corridor (13). Then ONE small folder of pairs, a fresh judge, and e5c1 is closed. The rest of "wrong in both" into docs/V35.0-E5C1.md as a small docs diff.
- nask.mjs (plain Node, no browser, no slot): `FRAME=phone CHFILE=<js> ENC_DIST=/home/user/e55-s223a node nask.mjs q/x.js` answers in 8 s.
- how each is made: c_yfilm2.js `f2LookOver(K, t0, t1, a)` (one look laid over his steps): C's drawer, the way up from the bag; B's turn: phone -> his altar (his teacher asks) -> the glass (as he says "Since three."); c_yfilm.js `f1Look`: out of the taxi on a phone, his corridor; her door: the arm's gesture whole again (0.55), he stands 15 cm further back so the hand stops at the door's face (its face x -2.914), the lens holds him till the door opens.
- 03:24: the new cut is c1z.js (50df2df9fd4a): motion check 0 new on both screens; thrown-lens windows 0 on both. In it: C's look from the tap down to the counter (one movement, 1.4 s); up from the bag to the altar (one look, 2 s); B: phone -> altar as Pho asks -> glass as he answers; out of the taxi on a phone (teacher kept until he has turned); her door: the arm's gesture whole, he stands at x -3.43 (the hand stops at the door's face), Pho -3.74, the lens a step back and held until the door opens; the stair: his head over 0.8 s; the street door: upright turn, left hand to it, it opens after (0.38 s), wide open from the cut; the corridor; the city beside the altar on a desk (aD).
- NEXT: pairs for a fresh judge (the six, and what I changed after a win: 2, 12, 6, 13, 16, 9), rebase both lists, net + allow, chaptertest, namescan, invrun, seen, the diff, the page.

## 03:57 UTC
- FINAL CUT OF e5c1 = c1D.js (sha1 94ea0f646bd2), tree/masters/v29.0 as it stands. Motion check: c1C desk 0 new, phone 0 new (run/C-*.txt); c1D the opening on a phone 0 new (run/D-phone.txt). To run once more whole on both (chkp.sh, plain Node, no slot).
- The net (the repo's newest, `against`): c1C over PLAN-B's finals (ds-pb): THE SAME with the list brought up to date (run/net-C.txt, net-C2.txt); to run once more whole with c1D (ds-net holds c1C: copy c1D in).
- Inventory: 0 gone (inv-A.txt, on c1A). chaptertest: only the finale's stale face file (not mine); namescan 0.
- seen.mjs of c1C is running (run/seen-C.txt).
- Pairs for the second judge: pairs2.py -> judge-e5c1b + judge-e5c1b-key.json; stills: phone jn (new) / jo (today), taxi new = jn/bb; desk kd/jn, kd/jo (all drawn at home).
- The page: out/e5c1-page.diff (docs/V35.0-E5C1.md section 5), applies on the tip.

## 04:22 UTC: e5c1's second round finished
- out/e5c1.diff (59089e3b7fd7): the WHOLE movement, over PLAN-B's packet on the tip; makes c1F.js 8ae77bf9cb34. Takes the place of masters/v35.0/accepted/move-e5c1.diff.
- out/e5c1-over-planb.diff (22752c177890): the second round alone, over PLAN-B's whole chapter (mend/final/e5c1.diff of 04:13); makes c1N.js 6a0ad1b10b79 (its F2CITY.B 2.2 -> 4.7, because his eyes come to his glass later). The lists that go with it (tools/filmcheck/e5c1/*, tools/net/allow/e5c1-1.json) are in out/e5c1.diff.
- out/e5c1-page.diff: docs/V35.0-E5C1.md section 5.
- Motion: c1F 0/0, c1M 0/0, c1N 0/0. Net (c1E over the packet) THE SAME, 135 allowed; c1N over PLAN-B's: run/net-N.txt. Inventory 0 gone. seen: one painted shadow only.
- The second judge's folder: judge-e5c1b (15 pairs, ASK.txt), key judge-e5c1b-key.json.
- Left to do: tell MAIN, PLAN-B (a490ec84b169bd257) and L-CAM (af89e49f735d28317); the final answer.
- 04:29: the net of c1N over PLAN-B's whole chapter: the only new differences are ten rows of ending B, all of them his windows going out 2.5 s later (F2CITY.B 2.2 -> 4.7).

# SECOND PIECE OF WORK, from 04:33 UTC, 25 Dec 2026: EPISODE 4 CHAPTER 5's MOVEMENT (folder e5-move/e4c5)
MAIN's words: "nask.mjs: put it in tools/net or tools/filmcheck as its own small diff with a line in docs/WORKFLOW.md section 5 (a question asked inside a chapter in plain Node, 8 s) ... NEXT, BEGIN NOW: EPISODE 4 CHAPTER 5's MOVEMENT (docs/V35.0-ALL-CHAPTERS-PLAN.md section 7: one lane, one craft, working ahead). Read docs/V35.0-E4C5.md, the survey's part 5 (his picks 5.3: THE FIGHT AND THE NAGA'S FILM ARE HIS, message by message: nothing in them moves), docs/V35.0-MOTION-FIRST.md's rows for it, tools/filmcheck/films/e4c5.js. THE ROAD: PLAN-A (a10494edeb57ef2f1) has the people's library (src/people, seam 112) and its trial on e4c5: heads 97 to 52, hips 101 to 56, turns 42 to 0 by the library alone: ask it for the chapter's lines as they stand and take them over: from now on e4c5's movement is yours, not its. Lay them first, then what is left by your own hand in masters/v28.0/parts, film by film: devotee, prepare, bagtied, collector, the four endings, the room and yard; `open` only where somebody jolts. Nothing removed; a take of his own delivered bodies (Pho, Ton's?) is not altered: docs/ANIMATION-LIBRARY.md and the models docs say whose is whose. PLAN-B's faults for e4c5 (mend/final/e4c5.diff) and H-OWED's Continue lie on the shelf: cut over them. Then your folder for a judge as you did twice, both screens. After it: e4c3, e4c2, e4c1. This machine's disk is short (2.4 GB): built trees and pictures on the second machine."
(e5c1's second round is on the shelf as masters/v35.0/accepted/e5c1-move.2.diff; a judge has its fifteen pairs since 04:30.)
- 04:44 PLAN-A'S WORDS ON e4c5: one line, tried in films only (nothing edited in parts): after `const cast = {};` (b_xpeople.js:21): `if (ctx.lib) ctx.lib.people(THREE, { who: { ton: { P: () => cast.ton, not: ['play'] }, jun: { P: () => cast.jun, not: ['play'] }, pho: { P: () => cast.pho, not: ['play'] } } });` Library: ag/plan-a/people/out/people5.wip.diff (applies on 9c37f597, src/people only; people-5 handed to MAIN within the hour). Koh, shopkeepers, Zavier never tried by name. TON'S `give` (c_yfilm.js 1432-1445, giveOff5, giveFix5): his group is moved aside by the take's own offset while he is held by the hips: read his HIPS, never P.group. Tried and thrown away: easing his group's way; more walk than the chapter has while he is held; anchoring where his group stood at the film's first picture. WALKS AT THE WRONG PACE, mine to mend at the source: bagtied Pho 86.9-89.0 s (0.81 m/s under 1.54 steps/s of 0.78 m: slides 33 cm a step); bagtied Ton 87.2 (21 cm); devotee Ton 15.9-18.6 (64 cm); intro Jun 25.0-29.0 and Ton 24.2-27.9 (23, 28 cm). Still thrown more by the library than today (its to mend): devotee Pho 54.4-55.7, Koh 2.43 and 44.43, together p5praihide 2 (18.4, 21.9). Walk reader on card 2: /root/pla/walkscan.sh, /root/pla/run/walks.py.

# 25 Dec, 05:20 UTC: the NEW E5-MOVE (after the container's restart); works on the second machine, /root/e5m
- /root/e5m/tree = the tip's parts with mend-e4c5 and continue-e4c5 (tag `base`, assembles to 53aebcafa8ef); m1.py, m2.py ... the recipes in order; cycle.sh <name> m1.py m2.py ... lays them from the base, assembles <name>.js, runs the motion check (both frames, plain Node, about a minute) and q/why.js (what was thrown under each thrown head: place, turn, take) into run/<name>.*. Backup: /workspace/e5m.
- THE FOUR ROOTS (m1.py, c_yfilm.js): fmWalk read restOf5's third word as a rate (every rest before and after a walk stood frozen on its last picture, and leapt there); a second take of a mix leapt to its end (rests at each line's start and end, walks as they stop); paths' corners turned in one picture; turns as fast as 1,700 degrees a second.
- 05:25: e5c1's SECOND ROUND JUDGED (told by MAIN): 13 of 15 mine, 1 the same (13), 1 lost: 12, ending D to his glass on a phone ("hardly moves from 4 to 6, then swings over a quarter of the screen twice"): keep today's there or spread the turn. TO DO: that one mend, then e5c1's final diff over the newest tip with its net rows, known lists, commit lines; and the reader's list for the lift into docs/V35.0-E5C1.md (the page's diff).
