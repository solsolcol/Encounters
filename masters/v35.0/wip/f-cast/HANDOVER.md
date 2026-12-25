# F-CAST: HANDOVER (25 December 2026; wound down at Chad's word, R260)

Everything named here lies in `PARCELS/` beside this file. It is text; nothing else in this folder is needed. The project's own
rules come first (CLAUDE.md, docs/WORKFLOW.md, docs/FACE-STANDARD.md): only MAIN merges and ships.

## 1. What this lane is for
Faces. (a) The finale (episode 5 chapter 5): the last two faults of Cheryl's and of Zavier's face: two parcels, MADE, MAIN has
read both whole; what is missing is one more run of the checks and two blind judges. (b) Episode 5 chapter 4: its nine people
each with a head that can move: made, measured, not yet judged; Ryan's lids first. They wait on the shelf until the finale is
closed. (c) After that the other chapters' people, in the order of `CAST.md` (in this folder: who stands where, what each
head would cost).

## 2. The parcels (made over e2726816; lay them in this order)
| file | sha256 begins | what |
|---|---|---|
| 1-hers.diff | 6a40a9a350dd58cf | Cheryl; her new head's file is in it (assets/p55cherylh.glb 7,235,792 bytes, sha256 e16e8c6fe7963b9e), p55sky.glb and w55cuts.glb made again for it. 25 files |
| 2-his-over-hers.diff | 5651eb1c9e298854 | Zavier; code and one doc only, NOTHING of his head's file, no brow, lid or lash (R200). 6 files |
| both-slim-for-the-farm.diff | 71347731cafa3743 | the same two, only what the farm's checks read (a patch over 2 MB is not sent; one that names files the rented machine's thin tree has not does not lie there) |
| 3-nine-over-hers-dfb2baf3.diff | 17b536e26d7da281 | the nine of e5c4 without their heads' files; over dfb2baf3 + an earlier form of 1 |
| heads/*.txt, nine-faces-e5c4.json | nine-heads.sha256 | the nine heads as text (tools/headpack.py opens them to the same bytes over the body the game has now, assets/<name without the last f>.glb as of e2726816), and their lines' file |

    P=<this folder>/PARCELS; cd <the project>; git apply --check $P/1-hers.diff && git apply $P/1-hers.diff && git apply $P/2-his-over-hers.diff
    python3 -I tools/assemble.py --chapter e5c5        # must say sha1 a34cf4f371e0 over e2726816; over a newer tip another

IF THE PROJECT HAS MOVED and a file is refused: src/chapters/e5/e5c5.js is never laid by hand (`--exclude` it, then assemble);
c_yfilm.js of hers: `python3 -I $P/tools/film.py <the project's masters/v33.0/parts/c_yfilm.js>`; all of his:
`python3 -I $P/tools/his.py <the project>` (each edit stops and shows the line it did not find); tools/face/pass.json: her row is written by
`tools/face/facecheck assets/p55cherylh.glb`; w55cuts.glb: `node tools/cutlists.mjs e5c5` (the build itself says when);
masters/v34.0/light/light.json, p55sky.glb: keep the project's, add the `shade.spots` rows of 1-hers.diff again, then tools/light/skyspot.mjs
(masters/v33.0/people/herspots.sh or tools/face/herspots.sh has the whole recipe in order). tools/relay.sh did all of this at once here (its paths are this machine's).

## 3. HERS: what a player sees
The first time one sees her at the door (the knock, a desktop, 4.2 s; two judges had said "one eye turned in towards her nose, chin
up, close to smiling: nobody who has just heard banging stands at a door like that"): her eyes level and on him, the chin 9 degrees lower, no
smile, fright held. FOUND, each measured: her irises are painted 0.80 and 1.49 mm toward her nose, so she was cross-eyed in EVERY film
(tools/face/straight.py: the points of each eye set straight, now 0.20 mm each; no paint touched); her first line was noted "half laughing"
(masters/v34.0/faces/notes/e5c5.txt: frightened and holding it; only ch55k1 and ch55k2 are performed again); the engine sent her eyes 7.8
degrees aside just then (act3.py HELD, EASE; c_yfilm.js KNOCKLOW). With it MAIN's list of 05:28: brown smudge by the right eye, black corners of the
mouth, the pit and pale line on the jaw, the dot at a shut eye's inner corner, the half-open lid's hard step (lids.mjs, lidatlas.py).
LEFT, known: the lower teeth end grey and straight (needs a new head file: not asked); a few mm without lashes at the inner corner; the
blink at 6.10 s as the door opens.
SEEN FULL SIZE: the knock, desktop, 6.6 to 8.07 s: right. Since then only her mouth's corners come down a fifth less in that one line.

## 4. HIS: what a player sees
Chad, R185: "he keeps having a smirk and smug for no reason". A judge of the glass: "one corner of the mouth up, nearly smiling". FOUND: it is his
MODEL'S OWN mouth: the left corner 0.85 mm high against his eyes, his whole head made leaning 1.75 degrees with it: 2.1 mm over the mouth. Not
the mirror (it only turns it over), not a feeling left running. MENDED for the whole finale (MAIN's ruling of 07:55): `level` and `lean` in c_zface.js SELF55
(laid last, on the head itself: mix.mjs person, cast.mjs write). While the strange words come out of him (every zv55v line, all endings and the exchange): lids
about 1 mm wider and held, inner brow a breath up, nothing knits, the eyes level on his own in the glass, the jaw doing only the words, a swallow in
each line's longest silence (c_zface.js GRIP, GULP, HUSH55, GRIP55; c_yfilm.js gripOf). DESK A's nod had never reached him (his look there is named `in`, the nod was
laid on `glass`): it does now, 0.18 = the two degrees meant.
SEEN FULL SIZE: a phone, ending A 52.20, 53.60, 55.00, 70.60, from straight before him and in the glass: corners level, head upright, eyes open, no smile.
NOT SEEN: the nod at 0.18; a desktop; ending D. Seen and not touched: his upper teeth at these small openings are a white bar with a step in the middle.

## 5. Checks
- Her head: facecheck 42 of 42. Both: facecode 12 of 12 (brows, lids and lashes read the same: his head's file is the same bytes). Faces on the lines: no
  fault, hers alone and both, the final form (node tools/face/lates.mjs, 10 s, no browser).
- Motion check (26 films, phone and desktop: no new fault), every chapter, text: PASSED (ask 25075656-FCAST) on the form BEFORE three small changes
  (his nod 0.075 to 0.18, two names moved from c_yfilm.js to c_zface.js, her corners a fifth less). TO BE ASKED AGAIN, 4 minutes, free:
      FARMDIR=/tmp/enc-farm python3 -I tools/farm/farm.py check --patch $P/both-slim-for-the-farm.diff --by F-CAST --on github
  (over a newer tip make it anew: git diff --binary <tip> <with both> -- src assets/faces-e5c5.json masters/v33.0/parts)

## 6. NEXT, in this order
1. Lay 1 and 2 over the newest tip, assemble, ask the checks (section 5).
2. On the rented machine (tools/gpu/up.sh sets it up; `source /root/env.sh; export ENC_RANK=1`): two trees, `t` = the tip, `q` = the tip with both, each built
   (`npm run build`). In the thin tree there: git apply with --exclude for docs/*, masters/v34.0/faces/*, masters/v34.0/light/*, masters/v33.0/light/*, src/chapters/*, then assemble.
3. Pictures: ENC_DIST=<tree>/dist OUT=<folder> [DESK=1] node tools/gpu/hsame.mjs e5c5 <what>=<second>,<second> ... (whole frames, full size). His
   face from straight before him, or her head through the film's own lens: EVAL=zf.js or kz.js with CHFILE made by door1.mjs (Appendix A: the runner as it was).
   hsame's clock: the knock = rec.mjs's + 3.87 s; ending A = + 3.53; ending D = - 4.81.
4. TWO BLIND JUDGES, each a folder of pairs A/B, shuffled, the key OUTSIDE it (tools/judge2.py makes one):
   HERS, 8 pairs + 2 controls (the same build twice): knock 7.60 desktop, 8.07 phone, 17.80 desktop, 31.80 phone; C 117.97 and 147.50; near and from in front: the desk
   (the opening's lobby, a second where she faces the lens) and D 145.20.
   HIS, 8 pairs + 2 controls: in the glass, near: A 52.20 phone, 53.60 desktop, 70.60 phone, 76.6 desktop (zv55v4), D 47.00 phone, 62.0 desktop (zv55v9); away
   from the glass, near: the taxi, the corridor, one ending.
   THE BRIEF, no more than this: "Two pictures of the same second of one game's film, A and B. Which would you keep if this were the finished film, or are they the same? First
   the face: the eyes, the lids, the mouth, what he or she seems to feel at this moment (she has just heard banging in the wall / something else is speaking through his
   mouth and he is calm by nature); then anything broken. One line a pair, and the worst thing you see in any picture." A loss or a doubt keeps the old one (R240).
5. To MAIN: both diffs over the newest tip, the judges' answers, the keys. The commit's words:
   "Cheryl's eyes look where she looks and her first sight at the door is fright, not a smile (R125, R185); Zavier's mouth stands level and his head upright in the whole finale, and his face
   answers the words that come out of him (R185)" and the lines `Films: e5c5` and `Gone, meant: none`.
6. THE NINE OF E5C4 (nine-README.md says how they are made and laid; STATE-lane.md every step and number):
   a. Over the newest tip with 1 merged: git apply --reject 3-nine-over-hers-dfb2baf3.diff. The project has changed meanwhile: build.py, docs/inventory/allow.json,
      masters/v32.0/parts/a_head.js and d_play.js, tools/filmcheck/page.js (by hand; three were joined before: tools/*.ok); src/chapters/e5/e5c4.js by assembling only.
   b. The heads: for each: python3 -I tools/headpack.py open assets/<name>.glb heads/<name>f.txt assets/<name>f.glb; sha256 against nine-heads.sha256; nine-faces-e5c4.json is
      assets/faces-e5c4.json. Or made again: tools/gpu/faceenv.sh, then masters/v32.0/people/heads.sh all (12 minutes; then facecheck each).
   c. node tools/twins.mjs e5c4 --write (rows for the new bodies in masters/v32.0/assemble.py), assemble, build; nine-known.json: the limits each face does not hold and why
      (add lid_red Benny 1.08, Jason 1.07, Mei Ling 1.09), into tools/face/standard.json and pass.json.
   d. FIRST LOOK: RYAN'S LIDS at the balcony, ending C 80.6 s and ending A 112 s, phone and desktop, near ("the worst thing in the picture": pale, like plaster). The half-way lids of parcel 1
      have never been seen on him. Then the painted smiles where they should be afraid: D 18 s (desktop), D 48 s (phone), B 20 s, the opening 35 and 49 s.
   e. Motion check phone and desktop, the net (tools/net/allow/e5c4-2.json), inventory, chaptertest; memory and first-drawn shapes on a phone on an EMPTY machine (on a crowded one the
      curtain's own 90 s limit lifts it early and shows false late shapes).
   f. ONE judge: the moments of d, and each of the nine speaking once and listening once.

## 7. Tried, not worth it
Repainting her irises (R200; the points do it) · looking for the smirk in the mirror or in a feeling · wider lids than his rise allows (1.17 mm; his look down into the glass takes them down) ·
a new head file for grey teeth · bending the check (faces on the lines' made-up stories) instead of the one line that threw a corner.

## 8. What is no text
Her head, her sky, the cuts: in 1-hers.diff. The nine heads: heads/*.txt (or the recipe). The pictures here: judged or old, not needed. On the rented machine: /root/fcast, nothing that is not made
again by section 6. Zavier's face goes to no outside service. The files named in NOT-FOR-GITHUB.txt hold spent upload addresses: never into the public project.

## Appendix A: the picture runner as it was (tools/kz2.sh)
```
# kz.sh <tag> <DESK 1|''> <game folder> <what=second ...> : her head enlarged at these moments, with her face's numbers
T=$1; D=$2; G=$3; shift 3; export ENC_RANK=1; source /root/env.sh; cd /root/fcast/her; node door1.mjs $G $G/dist ch-$T.js > /dev/null; cd $G; ENC_DIST=$G/dist CHFILE=/root/fcast/her/ch-$T.js DESK=$D LEAD=24 OUT=/tmp/zz-$T EVAL=${ZJ:-/root/fcast/kn/kz.js} timeout 900 node tools/gpu/hsame.mjs e5c5 "$@" > /root/fcast/kn/$T.txt 2>&1; cd /root/fcast/kn; rm -rf out-$T; /root/faceenv/mpenv/bin/python -I ../her/zoomout.py $T.txt out-$T; grep "NUMS\|PAGEERROR" $T.txt | cut -c1-900 > $T.nums; tail -n 1 $T.txt | cut -c1-160; echo RUN_DONE
```
### door1.mjs, its head
```
import fs from 'node:fs'; const [, , root, dist, out] = process.argv; const { openDoor } = await import(root + '/tools/lab/door.mjs'); const d = dist + '/assets/', f = fs.readdirSync(d).find(f => /^e5c5\.[0-9a-f]+\.js$/.test(f)); fs.writeFileSync(out, openDoor(fs.readFileSync(d + f, 'utf8'))); console.log(f, fs.statSync(out).size);

```
### the trees (four.sh, from STATE-lane.md)
```
- 07:46 machine 59cdb0b7 stopped answering (its control server refuses) in the middle of my motion check and his pictures. All I need is HERE: her/parcel.diff + base.txt, knock/his/his.py, knock/{kz2.sh,kz.js,zf.js,door3.mjs}, her/{door1.mjs,zoomout.py}; on a new machine: four.sh (t tip, w hers, z his, q both) is in this file's words: lay tip, git apply parcel (the excludes), his.py, assemble --over, build; motion.sh; then pictures
```
### judge2.py, its head
```
# judge2.py <old: folders o-0 (phone) and o-1 (desktop)> <new: w-0, w-1 in the same folder> <out> <seed> : pairs of whole pictures, X and Y by lot, side by side for a phone and one over the other for a desktop; one pair of the same picture twice. The key beside the folder, not in it
import cv2, numpy as np, json, os, random, sys
P, OUT, SEED = sys.argv[1:4]; R = random.Random(int(SEED)); os.makedirs(OUT + '/for-judge', exist_ok=True); M = [(0, 'ending_C-117.97'), (0, 'ending_C-147.50'), (0, 'ending_D-145.20'), (0, 'ending_D-146.00'), (0, 'knock-017.80'), (1, 'ending_C-117.97'), (1, 'ending_C-147.50'), (1, 'ending_D-146.00'), (0, 'CONTROL')]
R.shuffle(M); key = {}
for i, (d, m) in enumerate(M, 1):
    same = m == 'CONTROL'; q = 'ending_C-148.20' if same else m; a, b = (cv2.imread('%s/%s-%d/%s.png' % (P, k, d, q)) for k in ('w' if same else 'o', 'w')); assert a is not None and b is not Non
```
