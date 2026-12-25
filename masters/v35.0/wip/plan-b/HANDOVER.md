# PLAN-B: hand-over, 25 Dec 2026, 08:10 UTC (Chad's R260: everything stops at 100 % of his week; begin again on Monday)

For a helper who knows nothing. You need the project on GitHub (branch `claude/vigilant-maxwell-frsy11`) and the TEXT files of this folder; `HERE` below is this folder wherever it now lies. Read first: CLAUDE.md, docs/WORKFLOW.md, docs/V35.0-ALL-CHAPTERS-PLAN.md, docs/V35.0-E5C4.md.

## 1. What this lane is for
The faults a PLAYER SEES in the older chapters of episodes 5 and 4 (things standing in one another, a picture's edge, a light, a body), taken from each chapter's page, section 5 ("what blind judges still saw wrong"). Nothing is removed from an older chapter (R241, R242), each change must clearly beat what is there on a phone and on a desktop (R240). I commit nothing: one patch a parcel to MAIN, with its checks.

## 2. Done and LIVE (build 244, 25 Dec, 07:12 UTC): nothing left to do
Seven chapters' mends: e5c3, e5c1, e4c4, e4c5, e4c1, e4c3, e5c2. What each changed: final/README.md. Judged blind: 17 of 18, then the one lost was put back; the man in e5c1's glass 3 of 3.

## 3. The piece in hand: docs/V35.0-E5C4.md, section 5
**`plan-b.patch`** (this folder's top; sha256 begins ba5fb1e5a9f8847a; `git apply --check` passed on 0a49c0b1). In it: (a), the tool and the recipe of (b), and both pages' words. NOT judged, NOT checked: it does not go live as it is.

### (a) The town beyond the balcony ended in a straight edge: WRITTEN AND SEEN GOOD, its three checks left
masters/v32.0/parts/c_ymorning.js (and the chapter put together from it): the picture goes on 38 degrees past each end, turned back on itself. Seen laid flat: a pair of towers at one end, a block's corner at the other, both believable.
SEEN (GitHub's pictures of 25 Dec, ask 25075619-PLANB, old and new on a phone, new on a desktop: A 88.9, B 72.7, C 80.6 and 83.0, D 64.9; tree/view-sheet.jpg): C 80.6 on a phone, the straight edge and the bare pale sky beside it are gone, the block goes on to the picture's side; on a desktop the end wall takes over from the town with no gap. The other moments look into the room: only the flat's own walls there, nothing of the picture's end. To see it again: tree/ask3.sh (its job list tree/w3/vw.json, its difference tree/w3/e5c4.v1.diff, both over the live chapter file d14c86829ab3), then `farm.py files <the ask>`.
LEFT: 1. a small pair for the judge: C 80.6, both screens. 2. motion check both screens: `PLAIN=1 CH=e5c4 [FRAME=phone] CHFILE=<file> node tools/filmcheck/filmcheck.mjs`. 3. net: `node tools/net/net.mjs check e5c4`, one row for 'the view from his balcony' (more points, the same picture). 4. `node tools/inventory.mjs e5c4 --run`.

### (b) The seven people's arms: MADE AND MEASURED, NOT LAID, NOT SEEN, NOT JUDGED
MAIN's three conditions, word for word: "only for a body MADE HERE (show me in one line where each of the seven was made: masters/<v>/people; a body Chad delivered is not touched without his word); only the shoulder and the elbow, the hand, the wrist and every finger as the take made them; and no arm nearer to its own body than its own width allows (tools/probes/armclip.js on every take you change, with the prayer hands, the seat, the climb and whatever is carried among them: none of it may move). In play and in films, one file each, and e5c3 wears three of them (Desmond, and who else?): the same file there, so its films are stepped too. Then a judge's folder: twelve pairs, both chapters, phone and desktop. Ryan's lids go to F-CAST as the first of the nine (told)."
WHERE EACH WAS MADE: Ryan, Jason, Uncle Benny, Auntie Rose, Mei Ling: masters/v32.0/people (RECORD.md). Desmond and Auntie Lily: masters/v31.0/people. None was sent by Chad. Ravi and Mala are episode 4 chapter 4's, their arms brought in long ago: left alone.
e5c3 WEARS ITS OWN FILES: p53desmond, p53lily (the same two bodies) and p53pim; the p54 files are worn by e5c4 alone. So TEN files: seven p54, three p53.
THE RECIPE: masters/v32.0/people/arms.sh in the patch (its numbers also in tree/tools/recipe.json). Changed: stand, walk, listen, chat, and the hanging arm of a one-handed talk. As they came: Hands_Pockets, Relax_Stand, the runs, Fall_Down, Kneel_Stand, every seat, Talk_with_Hands_Open. tools/carriage.mjs learned one word for it: `only=L|R`.
MEASURED (32 pictures a take, tree/tools/armall.mjs, all the numbers in tree/arms/run2.txt): standing hands 5 to 9 cm off the clothes are now 0.5 to 2, forearms never more than 0.4 cm into a loose hem.
STILL WRONG, FIRST THING TO DO: Jason's stand (Long_Breathe_and_Look_Around): his LEFT ELBOW goes 2.6 cm into his shirt; try `fold=28,24;elbow=26,28;palm=18,24;arms=16,-14,14,-11` without `rest`. Benny's right walking arm: 5 pictures of 32 a little deeper: 17 for 16.
CHANGED AFTER THE LAST READING, so read again: Ryan's and Desmond's Listening_Gesture and Stand_and_Chat (right arm nearly as it was), Lily's and Rose's right walking arm (17.8, 18.8). The three p53 files were being read when this was written (end of run2.txt).
NEXT COMMANDS, from the project with the patch laid (`git apply HERE/plan-b.patch`):
```
sh masters/v32.0/people/arms.sh /tmp/arms                                   # ten files from assets/, about five minutes; nothing in assets/ is touched
for k in p54lily p54rose p54ryan p54jason p54desmond p54benny p54meiling p53desmond p53lily p53pim; do node tools/sametakes.mjs assets/$k.glb /tmp/arms/$k.glb; done      # every other take the same to the last bit
cp HERE/tree/tools/armall.mjs HERE/tree/tools/armgap2.mjs tools/            # (for the reading only, not to commit)
N=32 node tools/armall.mjs assets/p54lily.glb /tmp/arms/p54lily.glb --cm 34.3 Idle_3 Walking Talk_with_Right_Hand_Open      # each one's thigh (--cm) stands in arms.sh
```
then the page's own measure, tools/probes/armclip.js, through `RUN=lab CH=e5c4` (and CH=e5c3) of tools/probes/e5c3arms.mjs on a farm machine with the ten files in place; the motion check of e5c4 and e5c3 on both screens; pictures of twelve moments, before and after, for a judge who does not know which is new: e5c4 opening 49 s, the fence, the turn 3 s, A 112, B 20, C 87, D 18, D 48; e5c3 its lobby and lift scenes with Desmond, Lily and Pim standing. If the arms win: `sh masters/v32.0/people/arms.sh` (into assets), and the ten files go with the patch.

### (c) Section 5, read again as it is live: written into the page by the patch
Gone: D 24.6, C 80.5, Lily's lean, the sleeve at D 54.6. Not the light's fault: the turn (his torch goes round with his head). Others': Ryan's lids and the smiles (F-CAST's nine heads), the fall (E5C4-MOVE: a slip backwards, needs another take), people at the right edge at D 48 and A 112 on a phone (L-CAM).

### (d) Left over from e5c1's glass (small; the judge's words are in the patch, on its page)
In the shader of the man in the glass (mend/edits/e5c1-glass.py and e5c1-after.py show the very lines): soften his mask's edge over nine taps and drop its specks; his light not over the leaves (B); the phone's numbers drawn as they were before him.

## 4. Tried, not worth trying again
The whole turn of the collector's heads (mend/extra-e4c5-gaze.not-taken.diff): lost 2 of 2. Arms narrower than arms.sh for the broad when they walk: 8 to 12 degrees went 2 to 3.5 cm into the hips. `rest` with 2 cm allowed: a forearm 1.4 cm in the blouse. Diffs cut from the working tree instead of `git show HEAD:`: they do not lay. Asks on the tip while others lay things there: they refuse to build; name the live build.

## 5. Files that are no text
tree/arms/*.glb: made again by arms.sh. tree/live/*.jpg (60 pictures of build 244, both screens), tree/z*.jpg, edges.jpg: made again by tree/ask1.sh and ask2.sh with the job lists in tree/w and tree/w2. farm/: what GitHub's machines sent home, by the asks named in tree/*.log. Everything else here is text: STATE.md (the diary), final/ (the seven's diffs and README), mend/edits (each mend as old and new lines), mend/final.py (`python3 -I final.py e5c4`: one chapter's mends as one diff over the tip), tree/tools (arms.py, again.py, walk.py, where.mjs), tree/q (questions asked inside the chapter: tint.js, view.js, thigh.js).

THE THREE OF EPISODE 5 CHAPTER 3 (32 pictures a take; elbow, forearm, hand from the clothes in cm, before > after):
```
===== p53desmond
Idle_3                       L  | middle   5.4 >  1.2   5.8 >  0.4  10.9 >  0.8 | deeper than it was 0 of 32
Idle_3                       R  | middle   5.0 >  1.7   6.4 >  1.1  10.1 >  0.8 | deeper than it was 1 of 32: 7.6s 5.0 to -1.8
Walking                      L  | middle   2.7 >  2.3   5.0 >  3.8  12.9 > 13.2 | deeper than it was 0 of 32
Walking                      R  | middle   3.6 >  2.4   6.8 >  5.0  13.7 > 11.5 | deeper than it was 1 of 32: 0.7s 3.4 to -3.0
Listening_Gesture            L  | middle   1.7 > -0.1   3.8 >  1.1   6.6 >  1.8 | deeper than it was 2 of 32: 2.8s 1.2 to -1.3, 0.1s 1.3 to -0.6
Listening_Gesture            R  | middle  -0.2 > -1.2   1.7 >  0.3   6.2 >  3.0 | deeper than it was 25 of 32: 0.4s 0.0 to -1.5, 1.0s -0.2 to -1.7, 3.9s 0.1 to -1.4
Stand_and_Chat               L  | middle   2.8 >  1.1   5.0 >  2.3   8.1 >  3.0 | deeper than it was 1 of 32: 3.6s 1.4 to -0.8
Stand_and_Chat               R  | middle   2.2 >  0.2   5.1 >  2.1   9.9 >  5.4 | deeper than it was 3 of 32: 4.1s 1.4 to -0.6, 3.3s 0.8 to -1.1, 3.1s 0.5 to -1.2
===== p53lily
Idle_3                       L  | middle   4.2 >  2.5   3.7 >  0.3   6.5 >  0.9 | deeper than it was 1 of 32: 4.5s 4.5 to -3.2
Idle_3                       R  | middle   2.9 >  2.0   2.5 >  0.4   4.4 >  0.7 | deeper than it was 0 of 32
Walking                      L  | middle   1.1 >  1.0   1.5 >  1.6   6.8 >  9.6 | deeper than it was 1 of 32: 0.1s 0.7 to -3.5
Walking                      R  | middle   1.2 >  0.6   2.5 >  2.0   8.6 >  8.6 | deeper than it was 1 of 32: 0.1s 1.1 to -2.9
Talk_with_Right_Hand_Open    L  | middle  -0.0 > -0.1   0.8 >  0.4   4.3 >  3.1 | deeper than it was 0 of 32
Talk_with_Right_Hand_Open    R  | middle   1.5 >  1.5   4.0 >  4.0   8.3 >  8.3 | deeper than it was 0 of 32
===== p53pim
Idle_3                       L  | middle   5.3 >  3.0   7.0 >  0.4   9.9 >  1.2 | deeper than it was 0 of 32
Idle_3                       R  | middle   5.2 >  2.6   7.0 > -0.2   9.2 >  0.9 | deeper than it was 1 of 32: 3.6s 5.1 to -0.6
Walking                      L  | middle   4.9 >  3.7   5.4 >  4.2  10.8 >  9.8 | deeper than it was 0 of 32
Walking                      R  | middle   5.4 >  4.5   6.7 >  5.3  10.5 >  9.2 | deeper than it was 0 of 32
Talk_with_Right_Hand_Open    L  | middle   3.8 >  2.4   4.8 >  1.2   8.2 >  2.7 | deeper than it was 0 of 32
Talk_with_Right_Hand_Open    R  | middle   6.9 >  6.9   9.4 >  9.4  14.7 > 14.7 | deeper than it was 0 of 32
```
