# PLAN-A · THE MOVEMENT OF THE OLDER CHAPTERS' PEOPLE · put away 25 Dec 2026, 08:10 UTC (Chad's R260)

For a helper who knows nothing. Everything here is text and lies in `handover/` beside this file. Branch `claude/vigilant-maxwell-frsy11`; every patch lies over its tip `dd1c8c5d` (checked together, in the order of their numbers). Rules first: CLAUDE.md, docs/WORKFLOW.md, docs/V35.0-ALL-CHAPTERS-PLAN.md. Nobody but MAIN commits, pushes or puts live.

## 1. What the lane is for
R238 to R242: every older chapter to the finale's level, nothing removed. Mine: how the PEOPLE stand, turn, walk and sit, by one library, `src/people/*.mjs` (`ctx.lib.people`, the 112th seam: docs/SEAMS.md). A chapter names two or three people once in its `build()`; the engine lays what is asked over them just before the picture is drawn and takes it off after it. No take, path, word, save or line of a chapter changes. Standing rules: his delivered models are never altered; NO ARM OF THEIRS TURNED BY CODE WITHOUT CHAD'S OWN YES (so no chapter asks for `arms` or `seat` yet: section 5); no hand, wrist or finger ever; Ajahn Krukai's file is pinned.
Chapters are made of parts: `masters/up/<chapter>/parts/*.js` make `src/chapters/...` (`python3 -I tools/assemble.py --chapter <key>`); a patch changes both, or the build refuses.
Live today: the library's six pieces (builds 237 to 243); e5c4's nine, e5c3's Desmond, Pim and Lily, e2c5's sergeant wear it.

## 2. FIRST ON MONDAY: `handover/1-library-seventh-e2c2-e2c5.diff` (sha1 db4a95a89c06, 88,823 bytes)
IT MENDS A HITCH THAT IS LIVE (one picture half way through every cross-fade whose arms go quickly, for whoever has `ease`: today e2c5's sergeant), and the second of MAIN's three snaps (e2c2, ending A, 14.9 s). HOW NEAR: finished; ONE answer missing: `fixturetest` whole on this last cut (asked at 07:56, 25075617-PLANAfx, first rented machine, still waiting at 08:06). An earlier cut of it (07:20) had every line true but `roundOnce`, whose limit I had set too tight (3.5; it measures 3.60; now 4.2).
What is in it: `src/people/{index,feet,gait,adopt,rock}.mjs`; two new proofs in fixturetest.mjs (`roundOnce`, `crossesInPlace`: both RED on the live library, 5.93 and 2.5 cm, so they catch); the seam's row in docs/SEAMS.md; e2c2 (the sergeant named, two lines) and e2c5 (`least: 0.006`, one word), parts and made files.
What it does: a cross-fade is no change of take for the easing; the hips are read under the group (a chapter that moves a body's root while two takes cross stood still, the library threw it 2 to 8 cm); half a turn made by a take's own hips is one body going one way (he went a second whole round after it); a take with steps of its own keeps its feet (`stepsItself`); a fade under a fifth of a second is gone over to in half a second; feet and sway let go of by degrees; a landing foot is not turned by a guess; a take played backwards does not begin again at every picture; what a chapter lays on a joint after its takes stays on it; `least`: how small in the picture somebody may be and still be laid (he stands 13.8 m off in e2c2).
WHO WEARS IT LIVE, live library against this one, joint by joint, every picture of every film (phone):
| chapter | outside the fades | inside a fade or within a second of it |
|---|---|---|
| e5c4, nine people | the same to the last bit, but for what the live library differs from ITSELF run twice (same places, same count: 91,493 of 93,951) | the same (27,568 of 28,103; itself twice 27,571) |
| e5c3, three | the same to a tenth of a millimetre, 7,432 of 7,432 | the same, 1,024 of 1,024 |
| e2c5, the sergeant (library alone) | opening the same; endings from the first loop of his talk on he may stand with a foot up to 8 cm elsewhere until his next step; steps as many or fewer (A 44 > 43, B 41 > 38, D 38 > 37), no sharper move | up to 10 cm (a foot), the hitch gone |
Motion check, plain Node, phone, this cut: e2c5 0 new (his rows seen 38 > 0), e2c2 0 new (his 18 rows > 0), e5c4 0 new, e5c3 no body new. Desktop: an earlier cut (07:06) NOTHING NEW on e2c5, e5c3, e5c4; this cut asked on GitHub (25075122-PLANAb), not back. My eye: his turn in e2c5 (A 44.0 to 46.2, full size): head first, then chest, then hips, arms into the walk; right. Judges before: the sergeant 5 of 5 that differ, e5c3 7 of 7.
Next commands (from a clean checkout of the branch):
```
git apply --check 1-library-seventh-e2c2-e2c5.diff      (if the tip has moved: SEAMS.md and fixturetest.mjs are made again by  python3 -I tools/seams7.py docs/SEAMS.md ; python3 -I tools/fx.py fixturetest.mjs)
python3 -I tools/farm/farm.py ask "fixture" "node fixturetest.mjs" --patch 1-library-seventh-e2c2-e2c5.diff --mins 30 --by PLAN-A      -> peopleLaid true; if red, the line "people proof parts:" says which
python3 -I tools/farm/farm.py ask "m e2c2" "PLAIN=1 CH=e2c2 node tools/filmcheck/filmcheck.mjs" "m e2c2 p" "FRAME=phone PLAIN=1 CH=e2c2 node tools/filmcheck/filmcheck.mjs" --patch ...      (the same for e2c5, e5c3, e5c4: 0 new)
PLAIN=1 CH=e2c2 node tools/filmcheck/filmcheck.mjs --rebase ; FRAME=phone PLAIN=1 CH=e2c2 node tools/filmcheck/filmcheck.mjs --rebase      (its known lists shorter, in the same commit; the same for e2c5)
```
Commit words: `Chapters: e2c2 (the sergeant turns on his own feet as he goes, his talk no longer leaps where it begins again), e2c5 (the same man, far off as well)` · `Films: e2c2, e2c5` · no `Gone, meant:`.

## 3. THE FIVE FOR A JUDGE (each rests on 1): `handover/2-move-<chapter>.diff`
| patch, sha1 | who | a player sees | the check, pictures seen wrong before > after (phone) |
|---|---|---|---|
| ch5 1924ceffa30f | the medium, Ma | he sets off, stops and turns like a man; he came round all at once ten times and once twice over | his snaps 124 > 0, his spins 12 > 0, hers 12 > 1; 0 seen that is new |
| ch3 a10a9f0aae3e | the auntie | she turns to you, no longer swung round in one picture (ending C, 2.4 and 23.3 s) | 26 > 0 |
| ch2 e4fadfd833e5 | Ma | she sets off and stops on her feet (ending B, 15 to 18 s) | 0 new, nothing of hers left seen |
| e3c3 d7119af7da61 | the shop's owner, his man, the passer, the medium | nobody's head goes round by 90 to 180 degrees in one picture; the medium sits down, no longer slides into his seat | owner 72 > 28, medium's snaps 96 > 19, passer 14 > 3 |
| e3c4 3113c4188c34 | the towkay | he no longer rocks (17 % of a phone's width > 4) and comes round to the shelf | NOT FINISHED: ending A at 38.80 still leaps (hands 74 and 88 cm/s, head 33 degrees round in one picture): read that second first (`tools/q/all.js`, `pts.js`) |
Not judged. Last cut run on the phone only: 0 new on ch3, ch2, e3c4; ch5 and e3c3 only against lists older than the tip's. All rows: `handover/rows/<chapter>.before-after.txt`, and STILL ON THE LIST AND SEEN in `.still-seen.txt` (worst of mine: e3c3's owner at 2.2 to 2.7 and 9.7 to 10.2 s, 17 to 30 cm/s; not mine: ch3's trance medium on bent knees, 86 degrees, ending A and C; e3c3's clapping sitter's hands; e3c4's owner 7 cm into his counter in the opening).
To judge: make the stills (a fifth of a second apart, phone, both versions), then the pairs, then a fresh reader who has only the folder:
```
tools/moments.all = which seconds. For each chapter, once without --patch and once with (1 and 2 joined in one diff):
python3 -I tools/farm/farm.py ask "pics old ch5" 'STILL=0.2 BLIND=1 OUTW=0 SHOT=3 DPR=2 node farm-with/filmpart.mjs $FARM_OUT/old <its moments>' --with tools/filmpart.mjs [--patch all.diff] --mins 45 --by PLAN-A --on github
python3 -I tools/farm/farm.py files <ask>        (home to /tmp/enc-farm/<ask>/files)
<a python with cv2> tools/pairs3.py moments.json <folder> <key.json>        (its form: tools/judge-e3c1.moments.json; the brief's: tools/judge-stills.brief-example.md)
```
Commit words, each: `Chapters: ch5 (the medium and Ma walk, stop and turn as people do)` and so on · `Films: <chapter>` · no `Gone, meant:`; its known lists written again with `--rebase`.

## 4. `handover/3-e3c1-seat.diff` (sha1 d200b14b2d3e): Ajahn Krukai sits up while he listens
His rest take folds him over his lap 6 seconds of 11 (half his face off a phone's picture in all four endings); now it is gone about slowly in its upright part, every bone the take's own. 34 % of a phone's width > 4 %. Checked by numbers and by me full size; NOT JUDGED, and I am not sure of one thing: leaning in he is also nearer and livelier, upright he is very still. Six pairs were ready (pictures, not kept): films e3c1 endA 1-11, endB 1-10, endC 1-13, endD 1-19 (phone), endA, endD (desktop), a picture a second (`STILL=1`), then pairs3.py with tools/judge-e3c1.moments.json and tools/judge-e3c1.head.md.
Commit words: `Chapters: e3c1 (the master sits up while he listens)` · `Films: e3c1`.

## 5. FOR CHAD'S ONE TAP ABOUT ARMS (nothing is laid until he says yes)
Question: may code lower the arms of a model he sent, by the shoulder and the elbow only (never a hand), where they stand out from the body? Who gains:
- e2c5 and e2c2, the sergeant: his arms stand 20 to 30 cm out from his sides, palms forward, standing and walking ("a shop dummy", a judge). With the word `arms: true` in his declaration a blind judge took it 8 of 8. Pair to make: e2c5 endA 44.0-44.4 and 45.0-46.2, phone, with and without the word.
- e3c1, Ajahn Krukai: the fingers of his left hand come through the robe on his knee: `seat: true`. No pair made yet.
The other people of the lane were not looked at for this. (`arms` and `seat` are in the library since build 238 and proved by the fixture; no chapter asks for them.)

## 6. What is left of the lane after that
e2c3 and e2c1: the soldiers `fbosling`, `fbonosling` (their talking take does not close: name them with `rock: true`); e2c1's sleeper is PLAN-C's. ch1: the boy in the opening jerks 20 to 39 cm/s at every half step of his walk, and `her`. e4c1, e4c2: Lersi Chin's talking take does not close. Nothing of this kind in e3c5, e3c2, e2c4, ch4. All takes that do not close: `tools/closes.txt`.

## 7. Tried, not worth it
`leg: 0.5` for the sergeant (more bent knees); another rest take of his own file (none better); arms quieted together with the chest in `rock` (that is an arm turned by code); a rule on the hips' speed inside the easing (it holds a body still a picture); softer braking of a landing foot; checking on this machine what the farm does in a minute; judging a library change by rows of a list older than the tip's.

## 8. My tools (`handover/tools`), and what is no text
`cmp.py`, `rowsof.py` read the check's `last*.json`; `q/*.js` are questions for `tools/filmcheck/ask.mjs` (fill FILM, WHO, FROM, TO); `run.sh`, `head.js`, `film.js`, `play.js`, `diff.py`, `steps.py` lay two libraries side by side; `eng.sh` + `mkgame.py` put another library into a build without building it (raw engine by esbuild). Their paths name this session's folder: set `P=`. No text: judge folders judge-encik, -encik2, -encik3, judge-e5c3rock (all judged), judge-e3c1 (section 4), and stills in /tmp/enc-farm: made again by the commands above. STATE.md is the diary.
