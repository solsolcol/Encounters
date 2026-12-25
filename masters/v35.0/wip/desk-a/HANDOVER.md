# DESK A · handed over 25 Dec 2026, 08:10 UTC (Chad's R260: everything put away until his week begins again)

EVERYTHING THAT MATTERS IS IN `final/` BESIDE THIS PAGE (text only). The rest of this folder is work long merged, or can be made again; it need not be kept. No address, key or password is in `final/`.

## What the lane is for
The camera of the older chapters, one at a time, backwards: episode 4 chapter 3, 2, 1, then episode 3 chapter 5, 4, 3, 2, 1 (Chad's R238 to R244: every older chapter lifted to the finale's level, NOTHING REMOVED, clearly better than what is there, perfect on phone and desktop). Read first: `docs/V35.0-CAMERA.md` (the manual), the head of `src/films/over.mjs` (every word a declaration may use), and the chapter's own page `docs/V35.0-<KEY>.md` (its section 2 is the direction, its section 3 what nobody touches). A piece = a script of exact replacements over the chapter's parts (`mineNN.py`), the diff made from it, four checks, a folder of pairs for a judge who does not know which is new. Only MAIN merges and deploys.

## Finished (each lies on dd1c8c5d)

1. **`final/E4C2-CAM.diff`** (sum 9d9c857885b6; made by `mine42.py`; the chapter becomes 6f94b38f643f). JUDGED SEVEN OF SEVEN FOR THE NEW (5 5 4 4 4 4 3); after it two small mends from that judge's own words, seen at full size on both screens: on a phone the wrist's last picture holds his whole chin and no cut hand; on a desktop both raised hands have their arms. READY FOR THE SHELF, no other judge.
   What a player sees: a person behind the lens in the shop, the visit and the call; the lens settles on Lersi Chin's face as he works, comes nearer for "I said on you.", lies lower for the wide of the clearing; soft where the page asks it.
   Checks: the version before the two mends had all four green. The final one's (ask 25080135-DESKA) had not begun when we stopped: ASK AGAIN (command below).
   Commit's words: `v35.0: episode 4 chapter 2's camera (DESK A): a hand behind the lens, his face near for what matters; judged 7 of 7`
2. **`final/E4C3-CAM.diff`** (36d8a7e9e296; `mine43d.py`; chapter 87d2a53fd865). JUDGED SIX OF NINE; the three lost are the two steps ALREADY TAKEN OUT of this diff: the half step back as the man cries out (`y_stage.js`, the three lines "the distance he keeps" with `kb = smo(sgk(t, T.cry + 0.05, ...))` after `fitShot(PM, [GO_B[0], lp(0.92, 1.0, k), GO_B[1]], ...)`), and the look up at the dancers' hands ON A PHONE (`kh = isNarrow() ? 0 : ...`; a desktop keeps it). ALL FOUR CHECKS GREEN on exactly this diff (25075410-DESKA: 9 films, no new fault on both frames; 0 gone; every chapter; text). READY FOR THE SHELF, no other judge.
   What a player sees: the flowers first and then him; the look goes up to the dancers' raised hands (desktop); Ton and his mat nearer; "Tomorrow we begin." the nearest picture of the chapter.
   Commit's words: `v35.0: episode 4 chapter 3's camera (DESK A): nearer where it matters; judged 6 of 9, what lost is out`
3. **`final/PAGES1.diff`** (3910cc079fc5): docs only: what the two judges saw wrong in BOTH versions of e4c2 and e4c3, each with whose it is, and what the shot before "Tomorrow we begin." is for (his eyes follow his own bai sri from his teacher's hands to the altar where the woman who serves the master sets it down; the black tablet stands where Chad's photograph of the hall has it, and moving it is his to say).
4. **The finale's black glass is a mirror** (his reflection comes round, he moves as he speaks): ALREADY MERGED BY MAIN (c29537b5 v35.0 build 245: she stands straight, the night clerk rests his arms on his desk, and the strange words come out of his image in the glass). Nothing left of it here; its judge's pairs, if an answer is still owed: `judges/G-BRIEF.md`, key `judges/G-KEY.json`; what loses is one block of `glass.py`, whose words stand in the parts now.

## In hand: episode 4 chapter 1
**`final/E4C1-CAM.diff`** (715111fbcbf0; `mine41.py`; chapter 09dd75a4b926). WHOLE, NOT JUDGED. In the master's room the lens is perfectly still and has no hand; each time his eyes come back to the master the man is 14 cm nearer (endings B, A, D); on the road and in the yard the hand comes back; in the taxi, at "sorry, uncle.", the sharpness goes for the first time and does not come back. I looked at it on both screens at full size: nothing cut, the shadow and her figure as built, the written last lines still readable.
Checks: motion check green on both frames, every chapter green, text green; inventory "0 gone or shortened" but marked red because that machine had no `jsdom` (its fault, not a loss): ASK AGAIN.
LEFT: (a) the four checks once more; (b) the six pairs to a fresh judge, with `judges/41-BRIEF.md` (the judge never sees `41-KEY.json`: it says which row is new); (c) what loses goes out of `mine41.py`, cut again, checks, to MAIN; its page's sections 4 and 5.
Commit's words: `v35.0: episode 4 chapter 1's camera (DESK A): a room with nobody behind the lens, and he is nearer each time`

## Next: episode 3 chapter 5 (nothing written yet; its parts and page are read, this is the design)
Parts: `masters/up/e3c5/parts` (tail.js registers; films_times.js holds every clock; films_counter.js opening, `made`, `card`, `home`; play_question.js red, shy, little; endings.js, endings_scenes.js). `filmLife: LIFE35` beside `films:` in tail.js, as `LIFE41` in `final/mine41.py`. The opening bobs by itself (11 mm): never `walk`.
- intro: hand 0.4, float 0.6, place 4; and in films_counter.js O2 the lens closes 72 to about 54 on the owner as he looks up and is glad (OFT.o2 to OFT.beckon), open again as he walks on (OFT.door).
- made: hand 0.2; focus from the monk to the three on their tray about 5.5 s after MFT.m2; on a phone the first 3 s a hand higher. card: HIS TEN ANGLES STAY TO THE FRAME: hand 0.25, place 0, float 0; only the sharpness moves: on the child in s2, s4, s5, s9, on the owner in s3, s8, s10, and in s6 from the child to him over 0.9 s (the stage needs `filmHead(name)`: 'owner' gives `cntLive.owner.group`, a child's name its place `kidFace(i)`).
- home: 0 (his locks), hand 0.4 only in H1 before HFT.ins and in H3 from HFT.h3.
- red: 1.4 from RFT.contact to RFT.leave, his look arriving before he does (in `pathAt` the look's share runs ahead of the eye's), nearer at the altar. shy: 0.6, and 0.25 once he is under the desk. little: 1.0 with float 1.8 from LFT.into to LFT.come. Before and after each: his own 0.4.
- ending A: his hand falls from 0.4 to 0 by END.A.a5; the locked shots come back each a hand lower (a6 0.98 to 0.92, a6b 1.02 to 0.86, a6c 0.98 to 0.88, a6d 1.40 to 1.24, a7 0.97 to 0.90: each looked at: its thing must still be seen); then ONE PICTURE ADDED after the music box has stopped (56.85 s): 2.6 s held still from under his own desk (UNDER, UNDER_EYE, looking at [RISER.x, 0.55, 0.35], the shy one's own place in SFT), so END.A.fade and .epi 2.6 s later; every late cue of `scStay` hangs on T.fade and T.epi.
- ending C, shot c3 (three nights): his joined hands (`api.handPose('pray', 1, { y: -0.28 })`, as c1 has them) before the altar each night, the lens 8 cm nearer and the hands quicker each night. Ending B 0.4. Ending D 0.3, and 0 from DT.court to DT.home (the garden stays as it is). The epilogue 0.3.
Then e3c4, e3c3, e3c2, e3c1 the same way.

## The exact commands (from the project's root; `F` = where `final/` lies)
Lay a piece: `git apply --check $F/E4C3-CAM.diff && git apply $F/E4C3-CAM.diff && python3 -I tools/assemble.py --same --brief`
If a diff no longer lies on the tip, cut it again from its script (example e4c2; for e4c1 use `masters/up/e4c1` and `--strip-components=3`; the finale's `glass.py` no longer finds its places: use the diff):
```
mkdir -p /tmp/w42 && git archive HEAD masters/v25.0/parts | tar xf - -C /tmp/w42 --strip-components=2
python3 -I $F/mine42.py /tmp/w42/parts
python3 -I tools/assemble.py --chapter e4c2 --parts /tmp/w42/parts --out /tmp/w42/e4c2.js && node --check /tmp/w42/e4c2.js
H=HEAD bash $F/olddiff.sh masters/v25.0 e4c2 /tmp/w42 $F/E4C2-CAM.diff
```
The four checks: `python3 -I tools/farm/farm.py check --patch $F/E4C2-CAM.diff --keep --by DESK-A` (motion check on both frames, inventory, every chapter, text), read with `python3 -I tools/farm/farm.py wait <ask>`. One ask at a time: two in the same second overwrite each other.
Before and after pictures, no card needed: `python3 -I tools/farm/farm.py film e4c1 endB=9-54 endA=14-31 endD=5-23 --pages phone,desk --every 1 --patch $F/E4C1-CAM.diff --by DESK-A`, then `... film e4c1 endA=74-93 endC=53-70 --pages phone,desk ...`: `/tmp/enc-farm/films/e4c1-<ask>/judge/` is a judge's folder (X and Y by lot), `judge-key.json` beside it the key.
With a rented machine (`tools/gpu/up.sh`): `final/go.sh`, `final/m43.py` (sheets and judge's pairs) and `final/after41.py` (exactly the six pairs of the brief) under `/root/da`.

## Tried, and not worth it
TAXI2 (the finale's taxi a second way): lost four of four, CLOSED at MAIN's word, no third form. e4c3: the half step back; the look up on a phone; an old man waiting near the lens (a crowd's body, torn at the collar). e4c2: the lens 35 cm lower (his hand holds nothing in the middle of the picture; 22 cm stands). A lens that follows a living head (the room swims).

## Leads that are nobody's yet
The finale's opening, the walk in at 44 s: her pink case, 60 cm behind her, shows beside HIS hip under his open hand; a step aside for either, or the lens (heights there: `WORLD.porchY(z)`). e4c1's page also asks for lightning on the master and his face (light, faces: not the camera's).

## What is no text
Pictures only (`judge-*/for-judge/pairs`, `o1` to `o41`, `pk*`): all made again by the commands above. Films on the rented machines: the same.
