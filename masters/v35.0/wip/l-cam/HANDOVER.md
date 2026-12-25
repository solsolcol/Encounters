# L-CAM, handed over on 25 Dec 2026, 08:15 UTC (for a new helper who knows nothing)

THE LANE: every older chapter's films get the finale's camera (Chad's R244: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"), under his R240 to R242: clearly better on a phone AND a desktop or left as it is, nothing removed, a tie keeps his.
How: the engine's hundred-and-eleventh seam, `filmLife` (src/films/over.mjs, its head has every word; docs/V35.0-CAMERA.md the law; docs/V35.0-<KEY>.md section 2 each chapter's own direction). It is laid on the lens only while a picture is drawn: a hand, a breath, soft focus by distance, a face brought whole into the picture, now and then an ADDED close picture (`cut`). His shots, turns, lines and seconds stay as they are. No colour is ever laid where Grandmaster Pho stands (`look: 'plain'`). Never on a game or a fight.
Read first: docs/WORKFLOW.md, docs/V35.0-CAMERA.md, docs/V35.0-MOTION-FIRST.md, this page. The helper reads and cuts diffs; only MAIN commits, merges, deploys.

## 1. The shelf: six cameras, each ONE patch over commit e2726816 (build 244's chapters, the finale at 245)

| file in shelf/ | sha256 (first 16) | bytes | what a player sees change | checks | verdict |
|---|---|---|---|---|---|
| e5c4-camera.diff | e24028553ce8dd1a | 36018 | the held night, faces whole at the hospital, the tree and the balcony; on a phone the lens is there as they come through the door | motion check phone + desktop NOTHING NEW, net the same with its list, seen, data (before build 244; its cut since is the same patch) | blind judge 6 of 6, both controls the same: ACCEPTED |
| e5c3-camera.diff | 5b180912e11ab969 | 44072 | the first look through the hotel's glass steadier and past the plant, Desmond's face in the lift, soft rooms | motion check phone + desktop NOTHING NEW, inventory, seen, data (25074118-LCAM) | judge 6 of 6, controls the same: ACCEPTED; three small mends after it (leaf, counter, gold buttons) seen by me at full size, right |
| e5c2-camera.diff | 3e7991b3176c98fa | 19208 | while IT has Darren he stands dead centre and nothing moves; else a hand on the lens; focus goes from Pho's face on the phone to Darren | the same four, all green (25073649-LCAM) | no judge yet |
| e5c1-camera.diff | 68f62c15f803b495 | 39289 | two added pictures of Grace on the sofa; softer rooms; nothing moves in the circle | the same four green (25073705-LCAM), but BEFORE the engine's mend `heads.mjs` (below): ask again | no judge yet |
| e4c5-camera.diff | 0fa8eacf9a2d3cd4 | 37999 | Mr Koh near on "I lie down, I feel a weight, here"; the focus slips twice before anybody names the smell; the fight's own camera untouched | none yet (stepped: no error) | no judge yet; its pictures looked at by me: good |
| e4c4-camera.diff | 338038bbcb321af7 | 37121 | her son's face on "Amma... you're standing" (ending A; B on a phone), everybody round her on "My boy." (C); the least steady in the trance | none yet (stepped: no error) | no judge yet; the added pictures of B and C NEVER LOOKED AT |

e5c1, e4c5 and e4c4 each carry the same edits of the ENGINE (ch/seat.py): whoever sits in a chair can be pictured; what he holds before his own eyes is not in an added picture; `up`, `at` for a phone and a desktop apart; `only` one kind of screen; `eye` puts the lens by hand; people drawn only in a mirror or a night window are nobody; and the engine test's proof of them (fixturetest.mjs). The first to go in brings them; the others are then CUT AGAIN (section 3), and seat.py passes what is there.
e5c4 twice: `e5c4-camera.diff` lies on the tip; `e5c4-camera.over-PLAN-B.diff` (6ef876cf4a9b7fbf, 30898 bytes) lies on the tip WITH PLAN-B's newer e5c4.diff (07:50; it mends the balcony's straight edge its own way, and mine then gives way by itself).

ORDER: the day the finale is closed: e5c4, e5c3, then e5c2, e5c1, e4c5, e4c4 as each is judged. The movement lanes (E5-MOVE's e4c5, e4c4's movement, PLAN-B's arms) go in BEFORE a camera of the same chapter; then the camera is cut again.

THE COMMIT'S WORDS (each): "v35.0: <title>'s camera: <the table's sentence>" and under it
Chapters: <key>
Films: e5c4 intro fence turn endA endB endC endD · e5c3 intro door lift endA endB endC endD · e5c2 intro turn call teach endA endB endC endD · e5c1 intro keepsake cord home endA endB endC endD · e4c5 intro devotee prepare bagtied collector endA endB endC endD · e4c4 intro trance lost endA endB endC endD
Gone, meant: nothing. (e5c1, e4c5, e4c4 also: "Engine: the added pictures' five mends, proved by the fixture".)

## 2. What is left

1. The engine test with the mends: `python3 -I tools/farm/farm.py harness fixture --patch $L/hand7/e5c1-all.diff --by L-CAM --mins 60`: it must say 1 of 1; if `life proof parts` is printed, its `added` list names what failed (there, otherScreen, inAChair, handsAway are the new ones; never seen green yet).
2. e5c2: its pictures (section 3), 8 pairs, a judge. Then e5c1 (look at cord 14 and 24 s on a DESKTOP first: Marcus must not stand behind her without a head; if he does, put the lens by hand: `eye: [null, [x, y, z]]` in ch/e5c1/mine.py). Then e4c5, e4c4 (endC 15.9 s and endB 18.6 s phone first: two other places to try stand in hand7/ask4.sh, C1 and C2).
3. The nets (tools/net/<key>.json.gz) of these six are older than the live chapters: when they are written again, `net check` with the patch, and each refusal that is mine becomes a row of allow/<key>-N.json (the form: allow/e5c4-2.json); the diff takes it in by itself.
4. After the chapters: THE ABRUPT LENS (main's word): the join itself eased, the outgoing move's speed carried into the incoming one (a cubic through both speeds over a third of a second), in src/films/hand.mjs softStep and over.mjs; docs/V35.0-MOTION-FIRST.md points 2 and 4; then every older chapter with TRY=camera, `lens` well under half of today's. Then e4c3 and down.

## 3. THE NEXT COMMANDS

This folder on a new machine: every script holds the old machine's path. Once:
```bash
OLD=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; NEW=<the new scratchpad>; mkdir -p $NEW/ag && cp -r <this folder> $NEW/ag/l-cam; L=$NEW/ag/l-cam; grep -rlI "$OLD" $L --include=*.sh --include=*.py --include=*.mjs | xargs sed -i "s#$OLD#$NEW#g"
mkdir -p /root/lcam/seam2 /root/lcam/with; cp $L/lcam-tools/*.sh $L/lcam-tools/*.mjs /root/lcam/; cp $L/lcam-tools/with/* /root/lcam/with/; sed -i "s#$OLD#$NEW#g" /root/lcam/*.sh /root/lcam/with/*.mjs; ln -s /home/user/Encounters/node_modules /root/lcam/seam2/node_modules
```
CUT A CAMERA AGAIN OVER WHAT IS PUSHED (it fetches, lays my edits on the tip's own parts, assembles, takes the lists and the page in; writes shelf/<key>-camera.diff, and hand7/<key>-all.diff for the machines):
```bash
bash $L/ch/relay.sh e5c2 e5c1
```
"DOES NOT LAY: AssertionError ('<part>', 0)": somebody changed the words one of my edits hangs on: open ch/<key>/mine.py, find that edit, hang it on the new words. (It must be run with room on the disk: a full one says the same.) My edits per chapter: ch/<key>/mine.py; the page's lines: ch/<key>/page.py; ch/ACCEPTED: the judged ones.
STEP IT WITHOUT A BROWSER, both screens, from the phase play begins each film in (needs a built dist: `D` in the script), then who stands where in each added picture:
```bash
bash /root/lcam/engine.sh; bash /root/lcam/walk2.sh e4c4 mine; python3 $L/run/cutsee.py $L/ch/e4c4/w5/mine-p.json 0.4621 endC; python3 $L/run/cutsee.py $L/ch/e4c4/w5/mine-d.json 1.7778 endC
```
AN ADDED PICTURE ASKED OF THE REAL PAGE (where its lens went, everybody's place, the picture; other places tried on the spot): /root/lcam/with/shotwhy.mjs through `farm.py ask ... --with`, as hand7/ask4.sh does.
THE CHECKS (green for e5c3, e5c2, e5c1): in hand7: `farm.py ask "motion check <key>, phone" "PLAIN=1 CH=<key> FRAME=phone node tools/filmcheck/filmcheck.mjs" "motion check <key>, desktop" "PLAIN=1 CH=<key> node tools/filmcheck/filmcheck.mjs" "every chapter" "node chaptertest.mjs && node tools/namescan.mjs && node tools/inventory.mjs --check <key>" "seen" "node tools/net/seen.mjs <key> --new src/chapters/<e?>/<key>.js --jobs 4" --patch $L/hand7/<key>-all.diff --by L-CAM --mins 60`.
PICTURES AND PAIRS (python with cv2 and numpy; look at every joined picture whole before a judge has it):
```bash
python3 -I tools/farm/farm.py film e5c2 intro=16-20 turn=25-34 call=7-45 teach=13-31 endA=31-46 endB=13-40 endC=19-46 endD=20-64 --every 3 --patch $L/hand7/e5c2-all.diff --pages phone,desk --pairs 8 --out $L/st2f --by L-CAM
cd $L; python3 run/join2.py st2f st2f/j turn-phone-030.0 turn-phone-033.0 call-desk-012.0 call-desk-042.0 teach-phone-021.0 teach-phone-027.0 endB-desk-015.0 endB-desk-024.0 endC-phone-036.0 endC-phone-045.0 endD-phone-024.0 endD-phone-060.0 endA-desk-033.0 endA-desk-036.0 endC-desk-021.0 endC-desk-024.0
python3 run/mkjudge.py 2512 $L/judge-e5c2-cam $L/st2f/j "turn-phone:030.0,033.0" "call-desk:012.0,042.0" "teach-phone:021.0,027.0" "endB-desk:015.0,024.0" "endC-phone:036.0,045.0" "endD-phone:024.0,060.0" "endA-desk:033.0,036.0,same" "endC-desk:021.0,024.0,same"
```
The judge gets that folder and JUDGE-ASK.txt's words, never the key beside it. The others: `film <key> --every 3` whole, then eight pairs, two of them `same`.

## 4. Tried, and not worth it

- An added picture of her son in e4c4's endings C and D: Pho stands right behind him or beside him from every place there is room for; "nobody in front of Pho" is Chad's.
- Pressed-in dark edges look gone in the farm's STILLS of any film with a look (e5c2 endC 8 to 16 s, e5c1 endA 27 s): they are there in the game (asked of the real page: 0.5 of 255). Only the still maker's undrawn steps lose them: no pair from there.
- Sparks and dust on the lens: out for good (a judge's word). `soft: 1` does not cure an abrupt lens. A close picture of somebody whose face does not move yet is fine in a still and dead in motion: few, and short.
- The step of a film from play without its phase (tools/lens/walk.mjs as pushed) puts people where no player finds them: lcam-tools/walkp.mjs is the mended copy, worth putting in its place.
- Two farm asks sent in the same second get one name and one is lost: a few seconds between them.

## 5. What is no text

Pictures (st2f, judge-*): made again by the commands above. ch/<key>/base, base.js, mine.js, parts: made again by relay.sh. ch/<key>/w5/*.json: by walk2.sh. /root/lcam: section 3. Nothing else is needed.
