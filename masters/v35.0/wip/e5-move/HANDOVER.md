# E5-MOVE · HANDOVER, 25 Dec 2026, 08:15 UTC (wound down at Chad's word, R260)

For a new helper who knows nothing. You need the project on GitHub (branch `claude/vigilant-maxwell-frsy11`) and this folder's text files. EVERYTHING THAT COUNTS IS IN `handover/`;
all else in this folder (t3, look, hd, judge-e5c1 ...) is scratch and may be gone.

## 1. What the lane is for

Chad's R238 to R242: every older chapter is lifted to the finale's level, NOTHING IS REMOVED, only improved. This lane is MOVEMENT: nobody is thrown, snaps, spins or glides; a hand does not leap as one
gesture gives way to another; a turn takes the time a person takes; a look goes by its ANGLE over the time a head takes, eased at both ends; people walk at the pace of their own feet. Not this lane's: the
operator's camera and its breath (the check's kind `still`: L-CAM), faces (F-CAST), light, bodies' own shapes (H-BODY, PLAN-A), other faults (PLAN-B, PLAN-C). His own delivered bodies and takes are never
altered; no finger, wrist or hand is bent by code (R35 to R37); in e4c5 THE NAGA'S FILM (`together`) AND THE FIGHT ARE HIS, message by message: nothing in them moves.
You commit nothing: MAIN reads each diff whole, commits, builds, deploys. Report a piece only when it is whole, ten plain lines, and end each report with "still on the list and seen, worst first":
`python3 handover/tools/seenlist.py <key> tools/filmcheck/<key>` prints it.

Live already: e5c1 to e5c4. Whole here: e4c5. Nearly whole: e4c3, e4c2, e4c1. After them: episode 3 backwards from e3c5, then episodes 2 and 1 (nothing begun).

## 2. The four pieces (in `handover/`, sums in SUMS.txt; all lay on dd1c8c5d at 08:05)

Lay one: `git apply handover/<key>.diff`. If the project has moved and it does not lie: `git apply --3way --include='masters/*' --include='docs/*' --include='tools/net/*' handover/<key>.diff`, then
`python3 -I tools/assemble.py --chapter <key>` and make the known lists again (section 4). The parts are the source (e4c5 masters/v28.0, e4c3 masters/v26.0, e4c2 masters/v25.0, e4c1 masters/up/e4c1), the
file in src/chapters/e4 is generated. Each diff holds: parts, chapter, its page (docs/V35.0-E4Cn.md section 6), the net's rows (tools/net/allow/<key>-2.json) and, but for e4c3, the shorter known lists.
The recipes that made them (Python, unique strings) are in handover/recipes: m1 to m5 = e4c5, n1 = e4c3, people1 + people2 + p1 + p2 = e4c2, people2 + r1 + r2 = e4c1; rows*.py = the net's rows; doc45.py = the pages.

| | file | the chapter's sha1 | the motion check, both frames | known faults before -> after | inventory | net | who is seen |
|---|---|---|---|---|---|---|---|
| e4c5 WHOLE | e4c5.diff | f5ec8474399f | 0 new | 361 / 358 -> 86 / 85 | nothing gone | the same with its 20 rows | nobody less than half |
| e4c3 | e4c3.diff | 3dd36871684f | 0 new | 72 / 77 -> 34 / 36 (lists not laid yet) | nothing gone | 57 meant, and 4 more that row 6 now names (not asked again) | not read |
| e4c2 | e4c2.diff | 412daefd1660 | 0 new | 89 / 94 -> 16 / 20 | NOT ANSWERED | THE SAME, 119 meant by 9 rows | see below |
| e4c1 | e4c1.diff | 29b1d6ab3709 | 0 new | 166 / 168 -> 26 / 28 | NOT ANSWERED | NOT READ, rows not written | NOT ANSWERED |

- **e4c5**: reported whole; MAIN read the diff line for line; its judge had begun (twelve strips, brief `judge-e4c5-ASK.txt`, key `judge-e4c5-key.json`: "new" = mine). If he has spoken for it, it goes in with the
  next build of older chapters; commit words `e4c5.commit.txt`. Still on its list and seen, outside the Naga's film: intro 26.62 to 26.79 s, the lens, 33 degrees/s in a picture (the violet's own lens, his R161
  and R184: left on purpose); bagtied 2.13 s and 0.10 s, the lens's way, 0.27 and 0.26 m/s. Beside it `e5c1-page2.diff`: one line for e5c1's page (its lift's fault).
- **e4c3**: what a player sees is in `e4c3.commit.txt`. ONE MEND IS MISSING, the woman who serves him: section 3. Its judge's brief `judge-e4c3-ASK.txt`; its strips were pictures and must be made again (rows in
  `judge-e4c3-key.json`: film, screen, t0, step).
- **e4c2**: `e4c2.commit.txt`. Left to ask: inventory, data. `seen` names two things on a phone in the opening at 17.8 to 18.4 s: "Box 24 at -1.9 1.7 0.7" and "at -1.9 2.1 0.7", 0.6 and 0.4 s where it was 1.3 and
  1.0: two small boxes at the picture's edge, because the lens rides on her as she turns more slowly: meant, say so. Still on its list and seen: Lersi Chin's two hands in film `clear` at 30.03 s, 17 cm in a picture,
  UNDER the picture's foot as the bowl changes places (nobody sees it); the lens at `call` 29.63 s (desktop, 9.4) and endD 30.53 s (phone, 11.3), a hair over the limit. Judge's rows: `judge-rows-e4c2.json`.
- **e4c1**: `e4c1.commit.txt`. Left: its net (ask, read, write rows1.py after rows2.py's pattern: lens of the named looks, bodies e4pong, the master, the uncle ..., movers `group #*`, stock seen a fifth of a second later),
  inventory, seen, data. Still on its list and seen: `intro` 44.96 to 50.56 s "faster than he walks" (the camera beside the pickup drives as fast as it does) and 12.16 to 13.36 s (the lens slides along his cases): both
  meant, better named in tools/filmcheck/e4c1/allow.json with that reason (shape: tools/filmcheck/ch3/allow.json); `storm` 6.30 s (a cut in the dark between two flashes: meant, the same); then nine single pictures of 10 to 12
  degrees/s, a hair over the limit of 10 (endA 17.07, 59.57; endB 5.07, 25.87, 36.77, 46.07; endC 19.67; endD 13.87). Judge's rows: `judge-rows-e4c1.json`.

## 3. The piece in hand: e4c3, the woman who serves him (MAIN's ask from a judge; NOT BEGUN IN CODE)

Ending A at about 88.9 to 90 s (and the same close in endings B, C, D: `closeFrame` in masters/v26.0/parts/y_stage.js, about line 697): after a black the look rests on the bai sri on the altar while she (`cast.aunt`, body
`e4bench`) steps back from it. Filmed on a phone at 89.0 s: the black back of the tablet on its floor stand covers her whole head; she leans back, hips before her heels, both knees bent; at 89.6 s she walks out of the
picture's left edge still in the crouch; at 90.2 s the look has gone to the old man. She is the whole picture on a phone.
WHY: line 770 poses her in `give` from 3.7 to 5.7 s; measured (tools/stance.mjs): knees 42 and 46 degrees at 4.0 s, 33 and 31 at 4.4, 45 and 30 at 4.8, hips at 0.90 to 0.96 of their height. `Idle_3` at 4.8 s stands: hips
1.005, knees 24 and 2, head 5 cm before the hips.
WHERE (the hall's sheet: u to the east, v from the north wall, world = hallAt(u, v)): his kneeling eye 2.10, 4.16; the bowl 0.50, 2.10 (altar's front at v 2.2); she 0.58, 3.15; the tablet's stand 1.15, 3.00 (b_world1h.js,
`hallMany('w3htabletstand', ...)`), its plate reaching west, in the line from his eye to her head.
WHAT I WAS GOING TO DO (not tried):
1. She stands AT the altar and does not walk: AUNT_TABLE's z to `HIN.zN + 2.2 + 0.35` or so (his own complaint of 17 Nov stands: her body must stay clear of the platform: measure 6 cm or more), `pose(Au, 'Idle_3', 4.8 + a
   slow tenth of a second, false)`, and `handsTo(Au, baiGrip(TABLE_BAI, BAI.s, [her x, her z], 'on'), k)`, k from 1 to 0 between T.give + 2.9 and T.give + 3.9 (smoothstep): her two hands leave the bowl and come down
   beside her. `handsTo` and `baiGrip` (c_cast.js 1039 to 1053) are the chapter's own, used on him and on those who wait: call them after `pose`, as there.
2. The tablet's stand is moved ASIDE FOR THIS SHOT ONLY, in the black (`tabled` turns true at T.give + 2.3): to about u -0.6, v 3.6, 78 degrees west of north from his eye, outside a phone's frame (the bowl is at 38
   degrees, half a phone's width 11, half a desktop's 28). A change of place, nothing taken away; in play and in every other shot it stands where his photograph 4 has it. hallMany makes instanced meshes and gives no
   handle: keep the meshes of that key and set their `position` by an offset, as a pure function of the film (on while `tabled`, off in `endStage()` and in the chapter's reset, so a skip, a seek and a replay put it back).
   Say both in docs/V35.0-E4C3.md section 6.
3. Look at it full size on a phone and a desktop, in ending A and in one more ending; motion check; net (new rows: her body and the stand's mover, from the close's start on); then the known lists again, then the judge.
DESK A looks at why that shot begins on her: ask MAIN what became of it before you change the lens.

## 4. The exact next commands (from the project's root)

```
git apply handover/e4c3.diff                                  # then section 3 in masters/v26.0/parts
python3 -I tools/assemble.py --chapter e4c3 && node --check src/chapters/e4/e4c3.js
PLAIN=1 CH=e4c3 node tools/filmcheck/filmcheck.mjs; FRAME=phone PLAIN=1 CH=e4c3 node tools/filmcheck/filmcheck.mjs        # needs a build in dist/ (or ENC_DIST=<a build> CHFILE=src/chapters/e4/e4c3.js)
PLAIN=1 CH=e4c3 node tools/filmcheck/filmcheck.mjs --rebase; FRAME=phone PLAIN=1 CH=e4c3 node tools/filmcheck/filmcheck.mjs --rebase
node tools/inventory.mjs e4c3 --run; node tools/net/net.mjs check e4c3 --words 200; node tools/net/seen.mjs e4c3 --new src/chapters/e4/e4c3.js
node chaptertest.mjs && python3 -I tools/assemble.py --same e4c3 && node tools/clashscan.mjs
```
The farm runs all of these on free machines: `python3 -I tools/farm/farm.py ask "<name>" "<command>" ... --patch <diff> --by <you>` (docs/FARM.md); `handover/tools/ask.farm.sh` shows my asks word for word. Three asks were still
waiting on GitHub at 08:06 and may have answered: 25074522-E5MOVEb (e4c3's lists), 25074544-E5MOVEb (e4c2: lists, net, inventory, seen), 25074604-E5MOVEb (e4c1: the same): `python3 -I tools/farm/farm.py files <name>`.
Films and strips for a judge: `handover/tools/machine/README.txt` and `handover/tools/strips.py`; pictures are never kept in the project. For e4c2 and e4c1: film today's file and mine, both screens, make the strips with a
lot, copy judge-e4c3-ASK.txt as the brief (change the sentence that says who is who), give the judge the folder without the key.

## 5. What was learned, and what is not worth trying again

- The check's limits: a head 16 mm in a picture (1/30 s), hips 14, hands 46, feet 75, a head going round more than about 10 degrees in one picture, a body 230 degrees/s, a lens's look about 10 degrees/s changed in a picture. A
  turn of A degrees, eased at both ends, wants about the square root of A/40 seconds.
- THE MENDS THAT SERVE EVERY CHAPTER THAT COPIED THIS PEOPLE'S CODE (recipes/people2.py): `glideW` (a weight on a spring: `ease` sets off at its greatest pace, which threw heads 2 to 3 cm and hands 5 or 6 at each line's
  beginning and end); `turnGlide`; `lookTo` with `lensWent` (a look is laid whole only on a cut or a seek); `films.frame` lays the people and draws again on a cut's own picture. Try these first in episode 3.
- A TAKE HELD AT EXACTLY ONE MOMENT for some pictures is not written again by the mixer, and a look laid on it stacks: a head stood 32 degrees round. A curve through a take has no flat stretch (n1.py, m5.py).
- The seated take of Pong and the taxi's uncle leaps at 2.67 s, a join INSIDE it, not at its loop's seam: `softSeam` finds such joins by itself (r2.py).
- Two looks on one curve, one after the other, cross each other: fit the pan to its final aim (`roundTo` in p2.py).
- A look that slides from point to point goes round at 200 degrees a second in its middle: turn it by its angle (`aimEase`, `aimTurn`).
- Not worth a judge's row (nothing to see): e4c2 endB 41.4, endC 29.1, endD 11.3 s. Not worth mending: the kind `still` (L-CAM's), Lersi Chin's hands under the frame.
- Two asks with the same patch: the farm takes back the older one that still waits (`--keep` keeps both).

## 6. Files that are no text

None is needed. Films lay on the rented machines (gone with them), strips in judge-e4c5 and judge-e4c3 here; both are made again by the commands named above. The known lists, packed (`base64 -d | xz -d | tar x` in
tools/filmcheck): handover/lists/<key>.b64; they are in the diffs already.
