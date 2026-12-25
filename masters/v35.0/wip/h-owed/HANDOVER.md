# H-OWED · HANDOVER, 25 Dec 2026, 08:10 UTC (Chad's R260: the work is put away until his week begins again)

For a new helper who knows nothing. You have the project on GitHub (branch `claude/vigilant-maxwell-frsy11`, read CLAUDE.md and docs/WORKFLOW.md first) and the text files of this folder.
The rules that bind you: only MAIN merges and pushes a build; you hand over one clean diff; no edits in the shared working tree (work on copies from `git show HEAD:<file>`); never a bare `git pull` or `git fetch` (13 GB of sources); the repository is public.

FIRST COMMAND (the scripts carry the old folder's path): in this folder run
`N=$PWD; grep -rlF "/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed" --include=*.sh --include=*.py --include=*.mjs . | xargs sed -i "s#/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed#$N#g"`
then the same with `.../scratchpad/ag/h-farm/farm` to any folder of yours for the farm's answers (`export FARMDIR=<it>`), and `S=/tmp/claude-0/.../scratchpad; K=$S/ag/h-owed` in farm/*.sh to your own.

## 1. What this lane is for
THE EXAM: the finale (episode 5 chapter 5, `e5c5`) played whole as a player plays it, by real feet and taps, phone and desktop, to all four endings; what is found is mended or handed on; then the older chapters. The tools are `exam/exam-tools.patch` (it adds the folder `tools/exam` to the project; made from `exam/src` by `python3 exam/mkpatch.py`; never merged: MAIN was offered it for the project). The list of what was tried and what no script can try: `untried.md`. The log of every step: `STATE.md`.

## 2. Finished and LIVE (nothing to do)
Everything up to parcel 33 (`hand/33-continue-over-play.diff`, live since build 244). The finale by every way in, every ending, every save: green.

## 3. Finished, NOT MERGED: ONE PARCEL, `hand/36-as-people-live-whole.diff` (sha1 begins c5546dae4c81, 30,036 bytes, over dd1c8c5d). It is hand/34 + hand/35; MAIN has read both whole and said: sound.
Cut again over a newer tip: `python3 -I w9/two.py && python3 -I w9/older.py "Ma, where she stands," && cat hand/34-as-people-live.diff hand/35-slots-older.diff > hand/36-as-people-live-whole.diff`

WHAT A PLAYER SEES CHANGE
1. e5c5, both ninth-floor bedrooms: the 1 cm of open floor between the minibar and the armchair is shut (he slid through it into the corner behind the chair and needed 19 to 24 s to find the way out).
2. Every chapter: an alarm, a call's banner or a voice helper took the sound with the page in sight and it stayed away until the screen was touched. It is asked for again each second (`soundAsk`), and the line that was cut off does not run on over the next.
3. Every chapter, desktop: another window brought up while Space is held in DON'T MOVE was counted as a flinch (10 sanity). Not any more (`lettingGo`).
4. Every chapter, phone: with one thumb walking or looking, the bag, the menu, the sound button and the torch answer the other thumb (`otherThumb`; a browser makes no click of a second finger's tap).
5. e4c4: as play begins he was shut into 2.3 square metres between Mala and the brass bowl (the folder: 70 of 100 reached it, the middle one after 24 s). The bowl stops him at its own edge now: 25.3 square metres, 90 of 100, 13.5 s. This alone is the reason for the next build of older chapters (MAIN's word). Three more cracks of half a centimetre to five and a half beside it are shut.
6. e2c1: a trap behind two pairs of beds that all but touch; ch5: 1.8 cm behind Ma. Shut.

MAIN'S TWO QUESTIONS (07:57) AND THE ANSWERS
(1) One press, never two, on an iPhone's order of events too: the first cut forgot at the next touchstart, so a late click after a quick second tap WOULD have been a third press. Now two short lists (`owed`, `alone`, two seconds long): as many of the browser's clicks are let through as fingers tapped alone, one is swallowed for each press made here. Fixture: thumbBagAlone, thumbBagUnderStick, thumbOnceLooking (one finger looks, the other taps the sound button: one press), thumbLateClick (two quick taps with a late click after each: two presses; then a lone finger's tap still counts).
(2) With the sound off nothing asks; on the title before any touch nothing asks and nothing plays. Fixture: soundComesBack, soundLeftOff, soundNotAsked.

THE COMMIT'S WORDS
`v35.0: the finale and the older chapters as people live: a crack behind the armchair, the sound an alarm took, the other thumb on the bag, menu, sound and torch; e4c4 no longer shuts him in as play begins`
`Chapters: e5c5 e4c4 e2c1 ch5` / `Films: none` / `Gone, meant: nothing`

ITS CHECKS: section 3b below.

## 4. IN HAND: CHAPTER 1'S LAMP IN THE OLDER 23 (task 418; R230)
THE FAULT: `src/chapters/ch1.js` (part masters/up/ch1/parts/light.js) lays `fireLight`, a PointLight(0xff7a26, 14, 16, 1.7) at (-1.2, 0.95, -7.5), on the scene itself, and its `dispose()` (part play.js, `scene.remove(world);`) never takes it off. So it burns, at about 11 (14 times its flicker's middle 0.79), in every chapter entered from the title's list, by Continue or by the advance, and never by `?ch=`. Chad has only ever seen the older chapters with it and shaped them so: therefore by picture, not by rule. e5c5 is done (`render: { ownLamps: true }`, seam 114).
WHAT MAIN ASKED: for each of the 23, entered by the title's list, phone and desktop, three moments where the lamp reaches what is seen (the opening, play where he begins, the best answer's ending), with it and without; what changes by less than 2 levels in the mean goes out without a judge; the rest to a blind judge, at most forty pairs, a brief that says only what place it is; where the new one wins the lamp goes out; a tie or a loss keeps it AS THE CHAPTER'S OWN, so that every door leads to the same picture; `ways` green in all 24; one diff, the judge's folder and key, one message.
DONE: the tool (`exam/lamp-tool.patch`, made over HEAD by `python3 -I w9/mklamp.py`: `node waystest.mjs <key> --lamp --three [--desk] --out <dir>`), the ask (`farm/ask70.sh`, 23 jobs, about 3 minutes a job on a rented machine), the maker of the judge's folder (`python3 w9/lampjudge.py <folder of the answers>` -> `w9/judge/` with BRIEF.md, and apart from it `w9/judge.key.json`; needs PIL).
NUMBERS SO FAR (mean change of the whole picture in levels of 255; opening / play / ending; at how many of 18 moments it is 2 or more): table in 4b.
NEXT, EXACTLY
1. `ON=card2 bash farm/ask70.sh` (or card1; it makes the patch afresh and asks), wait, bring the PNG pairs home as text cannot carry them (docs/WORKFLOW.md section 4, "Files there and home"), or run lampjudge.py on the machine itself and bring only `judge/`.
2. `python3 w9/lampjudge.py <the answers' folder>`; read twenty of its pictures yourself; hand `w9/judge/` to MAIN for a judge (never the key beside it).
3. The one diff: (a) ch1, part and file, in dispose() after `scene.remove(world);`: `scene.remove(fireLight); fireLight.dispose();` (that ends the stray in every door, all chapters); (b) where the lamp stays, in the chapter's part and file, on the line after `scene.add(world);`: `{ const burner = new THREE.PointLight(0xff7a26, 11.06, 16, 1.7); burner.position.set(-1.2, 0.95, -7.5); scene.add(burner); owned.push(burner); }` with a comment that says why (every one of the 23 has that line and an `owned` list its dispose() clears; in e2c4 `owned` is declared one line after it). Parts: masters/up/<key>/parts/world.js; e4c2 masters/v25.0, e4c3 v26.0, e4c4 v27.0, e4c5 v28.0, e5c1 v29.0, e5c2 v30.0, e5c3 v31.0, e5c4 v32.0, parts/b_world.js; (c) waystest.mjs: the first row of `KNOWN` and `lamp1` with its two calls go; (d) main.js `lightMemKey` (about line 24149) and `LIGHT_SEEDS`: read whether a chapter whose number of lamps changes needs a new key, as `:own` was for e5c5, so that the first visit does not warm the old states; (e) docs/SEAMS.md, the row of `render.ownLamps`: a line that the root is mended.
4. Its checks: `ways` for all 24 (node waystest.mjs <key>, with --endings, with --card), the fixture, chapter, the nets of the chapters that got the lamp (the net enters by address: there one lamp more is meant).

## 5. THE LAST EXAM, HELD: only at MAIN's word, when the finale's last build is live
`bash farm/last-exam.sh <the commit of that build>` : ten jobs on GitHub's free machines, what each is stands at its top (`DRY=1` prints them). It needs `exam/exam-tools.patch` (and adds hand/24 only if the project lacks it). If the tip has moved so far that the patch does not lie, `python3 exam/mkpatch.py` makes it again from `exam/src`.

## 6. TRIED, NOT WORTH IT AGAIN
- `soon` on a desktop once said "a press not taken: curtains (E)": tried on 102 spots round them, E is offered on all: a lost key of the lab, not the game's.
- "a line cut short" in the ways mute, second, skips, skiplast, int: his own mute, his own skip, or an alarm: meant (named so in exam/src/broken.mjs).
- e4c2 (2, the clearing) and e4c3 (6, start and festival): cracks inside crowds that end nowhere: left, listed.
- Lifting one finger of two in a lab: a touchMove that leaves it out lifts nothing; a touchEnd that LISTS it does.
- What no script here can do: a real iPhone's sound after a call, a real Samsung Internet, an hour's heat, real earphones.

## 7. FILES THAT ARE NO TEXT
owed-kit*.tgz and exam/exam-tools.zip: old copies of what the patches hold, not needed. Pictures: made again by the asks. `saves/`: the finale's saves as text (JSON), used by exam.mjs. Local tries want a build: a snapshot's path in `D=` (`npm run build` makes `dist/`).

## 3b. The checks of hand/36 and their answers
OVER THE FINAL CUT, the farm's own check (`python3 -I tools/farm/farm.py check --patch <this folder>/hand/36-as-people-live-whole.diff --by H-OWED-CHK36`; it was 25080347-HOWEDCHK36), home at 08:07: the finale's motion, 26 films on both screens: PASSED, no new fault; the faces on their lines: PASSED; the older chapters' motion: PASSED on both screens for one, on the first screen for the other; the inventory of three chapters: nothing gone. Not home then: the nets of e2c1, ch5, e4c4 and the last motion's second screen.
OVER THE FINAL CUT, my own (25080032-HOWED36: `bash farm/ask72.sh`): the fixture with its seven new tests, the slots, the sound taken, the window left, the other thumb; and THE CONTROL (25080032-HOWEDcontrol: `bash farm/ask74.sh`): the new tests over the engine as it is, where they must fail. At 08:07 only "e2c1: no slot" was home. The rest: MAIN's record has my last line of 25 Dec with the short answers; their whole words were copied to the rented store, `/workspace/howed/answers-36/` (it outlives a machine). If neither is there: ask again by the two commands. ASK THEM AGAIN IN ANY CASE when the tip has moved.
OVER THE CUT BEFORE IT (25074441-HOWEDmended), same mends but two: endings B and D as people live 4 of 4 clean each, C 3 of 4; the window left, desktop: clean; three hours away: clean; the thumb kept down: clean; names and parts: green; the sound taken, desktop: clean; on a phone two lines at once after the sound came back in PLAY (mended since: `soundAsk` lets the cut line go in play as in a film).
ONE THING NOT LOOKED INTO: ending C on a phone, a minute away late in the film of 156 s: "a minute away changed something: a game has begun". Most likely the film's next beat fell due in the very step of the return (the check's own strictness, as four others of its kind were). Look at it first: tools/exam/broken.mjs e5c5 --what away --screens phone --end C.
The four nights that show each fault on the engine as it is lie in the farm's words of 25071121-HOWEDtried (build 242).

## 4b. Chapter 1's lamp: how much it changes a picture (25075355-HOWEDlamp3, nine of twenty-three chapters home at 08:07; entered by the title's list; the strongest moment of each kind; levels of 255 in the mean)
| chapter, screen | opening | play where he begins | the best answer's ending | moments of 18 changed by 2 or more |
|---|---|---|---|---|
| ch2 desktop / phone | 4.69 / 6.06 | 5.50 / 3.91 | 2.85 / 2.07 | 15 / 6 |
| ch3 desktop / phone | 2.73 / 6.67 | 0.10 / 1.58 | 5.10 / 8.54 | 9 / 11 |
| ch4 desktop / phone | 5.73 / 6.48 | 5.27 / 6.86 | 3.73 / 6.59 | 15 / 15 |
| ch5 desktop / phone | 3.87 / 3.92 | 5.26 / 5.80 | 3.55 / 3.84 | 17 / 15 |
| e2c1 desktop / phone | 2.21 / 3.63 | 5.80 / 15.08 | 6.21 / 3.30 | 11 / 13 |
| e2c2 desktop / phone | 6.13 / 3.26 | 19.50 / 13.11 | 14.88 / 13.89 | 11 / 11 |
| e2c3 desktop / phone | 4.29 / 5.84 | 5.26 / 7.21 | 2.18 / 2.23 | 4 / 4 |
| e2c4 desktop / phone | 0.38 / 0.77 | 0.32 / 0.05 | 0.30 / 0.42 | 0 / 0: OUT WITHOUT A JUDGE |
| e2c5 desktop / phone | 7.97 / 8.31 | 0.76 / 0.47 | 1.53 / 0.27 | 3 / 2: only its opening goes to the judge |
Left to measure: e3c1 to e3c5, e4c1 to e4c5, e5c1 to e5c4 (H-FARM measured e3c4's play at 94 % of the points changed). The pictures of the nine are on the second rented machine only; the ask makes all of them again in about twelve minutes.

## ADDED BY MAIN, 08:20 UTC: what came with the last call of this lane (hand/36-as-people-live-whole.diff, 34 and 35 in one, sha1 c5546dae4c81, over dd1c8c5d): DO NOT MERGE IT YET
1. The fixture had shown no result by 08:17, nor had its control on the unmended engine: the answers to MAIN's two questions are written into code and tests, not proven.
2. THE SOUND CHECK IS RED ON A DESKTOP on this final cut: from 461 s at least to the end the sound stayed away until he touched the screen, at eight moments or more; clean on the cut before it (34 as MAIN read it), clean on a phone now. Its last change or the crowded machine's sound card: not looked into. First step: `ON=github bash farm/ask72.sh`. If it stays red, take 34 and 35 as they were (both read whole by MAIN) with the other-thumb part of 36.
3. Two short answers of the farm's check are unread (jobs 09 and 10).
Green on the final cut: motion (the finale's 26 films and the three older chapters, both screens), faces on their lines, nothing gone from e2c1, ch5, e4c4, no slot left in the four, another window brought up, three hours away, the other thumb. The full words of all these checks: /workspace/howed/answers-36 on the rented store (it outlives the machine).
Chapter 1's lamp: nine of the 23 chapters are measured (numbers above); e2c4 can lose it without a judge.
