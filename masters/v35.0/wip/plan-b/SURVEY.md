# THE SURVEY OF NINE CHAPTERS (PLAN-B, 24 Dec 2026, for his R238, R240 and R241)

In the order they will be done: e5c4, e5c3, e5c2, e5c1, e4c5, e4c4, e4c3, e4c2, e4c1.

**The words of his every line here stands under.** R238: bring every older chapter to the finale's level. R240: "carefully curated and done with my taste, so you need to surpass it clearly", the framing "perfect on mobile and desktop". R241: "You should not remove or delete anything from the older chapters, but you can add to them"; R242: "you can add more things or new things or improve, enhance, refine, upgrade, but not delete or remove anything". R244: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too" (0.11).
So each film's verdict is one of three: **LEAVE** (it is right: why), **LIFT** (what is added to it, or how a thing that stays is shown better, one by one), **ADD** (a new moment or shot beside what is there, and why the chapter wants it). Nothing below takes a line, shot, beat, choice, game, prop, person or sound away.

**How the numbers were got** (scripts beside this file): `static.mjs` walks every film and ending of each chapter in plain Node (its length, its cues, its lines); `frames.mjs`, run on GitHub's free machines, opens the built chapter with nothing drawn, plays every film on three pages (a phone's 390 x 844, a phone with its browser's two bars 384 x 650, a desktop's 1,280 x 720; 1,920 x 1,080 has the same shape and the same picture) and writes the lens and every head five times a second; `read.py` makes the tables; `glb.py` reads every model file; `voices.mjs` the voice registry; `level.sh` counts what each chapter's code already uses. What the faces are seen to do comes from the census of 24 Dec (masters/v34.0/faces/cast/CAST.md), which I checked against mine and did not count again.
**What these numbers cannot say:** they are geometry. A wall, a hand or another person may hide a face they count as seen, and whether a picture is beautiful is not in them. Every verdict below is to be proved on the films themselves (the second machine's "before"), a phone and a desktop, by judges who do not know which is new.

## 0 · WHAT IS THE SAME IN ALL NINE (said once)

**0.1 What none of them has.** Counted from the code: not one of the nine uses the focus by distance (`kit.focus`), the colour grade (`look`'s grade, seam 94), the acted faces (`ctx.faces`), lips, the operator's lens (`FRAMED`, `faceF`, `heldF`, `goWith`, `frameFace`, `frameLate`), poses eased one into the next in films (`blendOf`), light on people from the place's own lamps, a baked room, or a real reflection. Not one of them makes a lamp of its own: everything stands under the engine's three lights (sky, key, fill), and every lamp seen is painted light on walls and floors, which falls on nobody. (Two exceptions, both small: e5c4 lays its street lamps' warmth on the people by where they stand, `NIGHT54`; film blur, `kit.smear`, is used in play by four: e5c4's game and strain, e4c4's strain, e4c3's breath, e4c2's fog.)
**0.2 What all of them have already, and must keep.** Spirit Vision with all its sounds in e4c4 to e5c4 (R31 of V33); the walker's bob in e5c4's films (R104); the HUD's one layout; the levels of a body by its distance (every chapter from e4c3 on, in films too but for e4c4's: 0.6); captions; saves at every phase.
**0.3 One piece of work serves many: the parts to lift once into every chapter's own folder** (never an engine default: each chapter declares it, absent it is what it is today, bit for bit):
| piece | where it is in the finale | what each chapter then writes of its own | once, hours |
|---|---|---|---|
| Focus by distance | `kit.focus` (engine) | a table: film, moment, what the shot is about, how strong; none in play | 1 |
| Colour grade | seam 94, declared `render.grade` | its own few numbers, bracketed on pictures; his colours kept (black, gold, the Prai's orange, the vision's blue) | 1 |
| The acted face | `src/faces`, `c_zface.js`, `c_cast.js` hooks, `masters/v34.0/faces/e5c5.sh` | who its people are, the acting notes, moods, one file `assets/faces-<chapter>.json` | 6 (make it a recipe that takes any chapter's key) |
| The eased pose | `blendOf`, `easeBody` (masters/v33.0/parts/c_yfilm.js) | nothing: laid over the takes as they are; the places where a snap is MEANT named | 2 |
| Light on people by the lamps | `PL`, `PLN` (b_worldz_people.js), `p55sky`'s way for bodies | the list of its lamps (place, colour, reach), read off its own painted pools | 4 |
| A baked room | masters/v33.0/light, masters/v34.0/light | which rooms (below); the painted pools stay under it, turned down as the real light comes up | 3 |
| The operator's lens | `FRAMED` and its verbs; docs/research/V34.0-LENS.md section 5 | nothing cut or re-cut: the shots stay; small life in the hold, faces placed by their eyes, late a breath behind the voice | 3 |
| The motion check | tools/filmcheck, one FILMS table a chapter (page.js) | its films, people, solids, and what is MEANT; today only the finale has one | 2, then 1 each |
| Footsteps on the prints, breath | tools/filmcheck/walks.mjs, `steps` | its floors' sounds. Today: stepped by hand-written cues in e5c1 (tiles, shoes), e4c5, e4c4, e4c3 (the hall's tiles), e4c2 and e4c1 (at the walks away), e5c3 (two endings); NOT ONE step sound in e5c4 or e5c2 | 2 |
| Loading | the pre-roll and the seeds of light | its own lists (tools/seedlights) | 1 each |
**0.4 The order inside every chapter** (each step a build that can go live alone): (1) its "before" kept, filmed on both pages; (2) the motion check's table and what it finds; (3) **the camera, first of all he sees (R244): the operator's hand, each face where a film puts it, heads and speakers in the picture on both pages, focus**; (4) eased poses, walks, steps, breath; (5) light on people from the lamps, the grade; (6) faces, eyes, lips; (7) baked rooms; (8) the ADDs; (9) the blind judging, both pages; what does not clearly win goes back to what it was.
**0.5 The people are shared, so faces are made once** (each serves every chapter named):
| who | chapters | the face made first for |
|---|---|---|
| Grandmaster Pho (`pho`, and the copy with finger bones `p5pho`) | e5c2, e5c1, e4c5, e4c4, e4c3 | e5c2 (62 s readable), then the four others for nothing but their lines |
| Desmond, Auntie Lily | e5c4, e5c3 | e5c4 |
| Mala, Ravi (`p4…`, and the tree chapter's copies `p54…`: the same body with one take more) | e5c4, e4c4; far off in e5c2 | e5c4 or e4c4 |
| Ton | e4c5, e4c3 | e4c5 |
| Pong, the woman in green | e4c2, e4c1 | e4c2 |
| Mr Koh, Jun, Ravi, Mala, the Wai Kru's eight | walk past, far, in e5c2 | no face needed there |
| one chapter only | Ryan, Jason, Benny, Rose, Mei Ling, the pontianak, the lady in red (e5c4); Pim (e5c3); Darren (e5c2, e5c4's stand-in file); Grace, Marcus (e5c1); the collector, Koh, Jun, Zavier's fighter (e4c5); Amma (e4c4); Lersi Chin (e4c2); the first master, Pa Noi (e4c1) | |
**HIS OWN MODELS (Pho, Lersi Chin, Pong, Pa Noi, the first master, the woman in green) need one word of his before a face is laid on them**: their files are never changed (v12.4), but shut eyes and an open mouth were never in his scans, so what is seen of them would be new. Pho is drawn unlit but for his robe (look D, "never put lit against it again"), so only what moves an outline or the paint will show on him. Everyone made here by Meshy needs no word.
**0.6 ONE FAULT TO MEND FIRST, WHOEVER GETS THERE**: e4c4's films draw Amma, Mala and Ravi from their lighter bodies however near the lens comes (0.67 to 0.95 m), their full bodies loaded and hidden, 185 s of readable faces, live since v27.0, against his v26.5 (docs/OPEN-ITEMS.md G). It is pure gain, nothing of his changes.
**0.7 HOW A FACE STANDS IN THE PICTURE TODAY** (`pass.py`: every moment a face is 14 % of the picture's height or more and turned to the lens). Until Dawn's eyes stand 31 to 36 % of the way down where the face is small and 38 to 41 % where it fills the picture, 5 to 12 % of the width off the middle, with room on the side they look to (docs/research/V34.0-LENS.md, 306 of its pictures; the finale's `frameFace` holds to it):
| chapter | page | a readable face, s | eyes stand at (% down) | empty over the hair, % | looks straight down the lens, s | dead in the middle, s |
|---|---|---|---|---|---|---|
| **the finale**, for scale | phone | 409 | 37 | 18 | 72 (17 %) | 135 (33 %) |
| **the finale** | desktop | 452 | 33 | 8 | 82 (18 %) | 210 (47 %) |
| e5c4 | phone | 120 | 54 | 35 | 13 (11 %) | 46 (39 %) |
| e5c4 | desktop | 165 | 56 | 37 | 21 (13 %) | 54 (33 %) |
| e5c3 | phone | 112 | 46 | 26 | 33 (29 %) | 51 (46 %) |
| e5c3 | desktop | 112 | 45 | 23 | 33 (29 %) | 80 (71 %) |
| e5c2 | phone | 254 | 42 | 22 | 62 (24 %) | 72 (28 %) |
| e5c2 | desktop | 235 | 45 | 16 | 48 (20 %) | 138 (59 %) |
| e5c1 | phone | 143 | 37 | 24 | 103 (72 %) | 61 (42 %) |
| e5c1 | desktop | 156 | 45 | 30 | 103 (66 %) | 136 (87 %) |
| e4c5 | phone | 105 | 46 | 30 | 17 (16 %) | 27 (26 %) |
| e4c5 | desktop | 204 | 51 | 41 | 44 (21 %) | 95 (47 %) |
| e4c4 | phone | 85 | 49 | 39 | 30 (35 %) | 22 (25 %) |
| e4c4 | desktop | 148 | 37 | 26 | 46 (31 %) | 61 (42 %) |
| e4c3 | phone | 100 | 35 | 25 | 99 (98 %) | 19 (19 %) |
| e4c3 | desktop | 184 | 36 | 25 | 167 (91 %) | 141 (77 %) |
| e4c2 | phone | 170 | 45 | 30 | 77 (45 %) | 162 (95 %) |
| e4c2 | desktop | 186 | 45 | 27 | 62 (33 %) | 170 (91 %) |
| e4c1 | phone | 47 | 38 | 25 | 24 (51 %) | 34 (72 %) |
| e4c1 | desktop | 58 | 37 | 20 | 32 (56 %) | 49 (85 %) |
So: **e4c3 and e4c1 already hold a face as a film does; LEAVE their faces where they stand.** e5c4 (54 to 56 %) and e4c4 on a phone hold it under a third of a picture of nothing; e5c3, e5c2, e4c5 and e4c2 stand it in the middle like a passport, and e4c2, e5c1 and e5c3 dead centre for most of their talk. Turning the lens a few degrees up or aside, inside his shots, their places, moves and lengths untouched, is the cheapest clear gain in the nine, and it is the thing he named: "Right now its all straight on framing that is really bad" (V33 plan, R85).
**0.8 THE WALKS, LEFT AGAINST RIGHT** (tools/gaitsym.mjs over every walking take of the nine, on a free machine). For scale: the walk he called a limp (R207) reads 5 % in the step, 12 % in the push, 9 % in the time on the ground; the finale's own walks since then 0 to 2 %.
- `Walking`, the one walk nearly everyone in the nine wears, is one take of Meshy's: the left step 9 to 14 % longer than the right on every body but Pho's (his own, 6 %), the push even (1 to 3 %), the time on the ground 0 to 11 %. A small unevenness, in every chapter. **Mala's reads 95 % (18 against 50: one foot hardly lands) and Jun's 49 %**: these two are to be looked at first (e4c4, e4c5, e5c4).
- `Running` pushes 22 to 27 % harder with one leg on every body, and Benny, Desmond, Jason, Ryan, the soldier and the pontianak have one foot down a third to a half longer: seen in e5c4's ending D. `Run_02` is even (4 to 8 %) and Desmond already has it: ADD it to the others for the run, his order and staggering (R88) as they are.
- The work: an even walk ADDED to each body beside its own and played in its place where a walk is seen side on, as Cheryl's `Quick_Walk` was (from the finale's `tools/gaitsym.mjs` and its own even takes laid on by `tools/retarget.mjs`: no credits), each judged moving; the old take stays in the file.
**0.9 WHO SPEAKS AND IS NOT SEEN** (`unseen.py`: every line in a film said by somebody with a body in the chapter; never Master Zavier, whose eyes these are). A voice over the one who hears it is good film; a voice over a wall, a back or the wrong person is not. The seconds are listed by the script; each chapter's section 6 says which matter.
| chapter | lines | the speaker's face in the picture, a phone | a desktop |
|---|---|---|---|
| e5c4 | 64 | 44 | 45 |
| e5c3 | 21 | 18 | 18 |
| e5c2 | 26 | 16 | 16 |
| e5c1 | 64 | 25 | 25 |
| e4c5 | 45 | 35 | 35 |
| e4c4 | 44 | 27 | 31 |
| e4c3 | 33 | 27 | 27 |
| e4c2 | 33 | 25 | 26 |
| e4c1 | 29 | 15 | 16 |
(By phone, and rightly unseen: 33 in e5c1, 8 in e5c2, 5 in e4c2.) What is left and matters most: Ravi's and Mala's lines as Amma stands (e4c4, every ending), Lily's warning and her "Ryan. What are you looking at?" from behind (e5c4, the opening), Desmond in the lift (e5c3), Pho's three answers to Mr Koh, over his own back (e4c5).
**0.10 GRANDMASTER PHO BESIDE PEOPLE IN THE DARK.** His look (D, unlit but for the robe) is his and closed. Beside people drawn by three weak lights it makes two exposures in one picture, plainest in e4c4 (measured there), then e4c5's court and lift lobby by night, e5c2's café by the phone. Light on the OTHERS from the lamps the place already shows is what joins them; nothing is laid on him.
**0.11 THE HAND BEHIND THE LENS (R244, "a camera guy feel and natural camera shake"), and what he has ALREADY SAID of the camera in each chapter.** It goes into every film of the nine but these:
| chapter | his words on its camera | so |
|---|---|---|
| e4c2 | "the camera bounces several times" at the note, "bounces one time" at the forum thread and as it "pans into the phone"; "very jerky and weird" as they walk away in B and C; "very abrupt and sudden" (V25.5: H5, H10, H11, G1, G3, L3) | **THE ONE TO FEAR: five complaints of a moving lens.** The hand goes in here last and smallest, never on the note, the phone, the thread or the two walks away; read again by framebounce and filmlive as v25.5 was |
| e4c5 | "Rumble has to be more subtle so it doesn't affect visibility" (R152); "some slight screen shake" at the burst (R180); the Naga film's timing (R162); the fight's lens a little higher, twice (R102, R110) | none on the Naga's film, none in the fight; the eight other films |
| e5c4 | "natural bobbing" in every walking shot (R104); "slight bobbing", "zoom in and out, creative framing, etc, screen shake, slow motion" (R33, R40) | the bob is a walker's and stays as it is; the hand on what stands still, never both at once; none on the turn's first picture (its stillness is the fear), none in the game |
| e5c3 | "camera bobbing naturally", "different panning shots" (R45); "camera just keeps cutting so quickly" (R55); the fall "more dramatic" (R52); never flown (R59, R60) | the talk, the door, the lift; in C and D only a breath where he stands still |
| e5c2 | "a more natural camera shake and bob that looks like running" (R116); "abrupt jerky" of Darren's talk (R28) | everywhere but the run; his phone held up at arm's length is a natural place for it |
| e5c1 | the lens high on the stair (R21), the slit at the door never seen (R22), the screen's shake at each flip (R96) | small in her room, a little more as the presence leans at three o'clock; the opening's moves are his, the hand under them must never open the slit |
| e4c4 | no stutter in the pan over the estate (R51) | the flat, her rising and the close; none on the estate's pan |
| e4c3 | the tent's edge never over Pho's face (V26.8) | the smallest of all on Pho as he speaks (41 s of one held picture of him ends all four), checked against the tent's edge; more in the crowd |
| e4c1 | no jerk as the shop gives way to Thailand (v24.21), Pong's walk out not jerky (v24.32) | the yard, the room, the cab (it has an engine); in the storm he stands still between flashes, and so does it |


---

# 1 · e5c4 · The Thing In The Tree (S1·19)

**In one line:** the newest, the heaviest and the most his own: his game, his ghosts, his five picks. Its films are already long unbroken walks through his eyes, so what lifts it is faces, light from its lamps, ghosts with jaws and eyes, and an outdoors mended in four small places. Its cutting stays.

## 1.1 The facts
- `src/chapters/e5/e5c4.js`, 14,615 lines, GENERATED by `masters/v32.0/assemble.py` from 20 parts in `masters/v32.0/parts` (the game alone, c_zgame.js, 238 KB). Tracker V32.0-E5C4-BUILD, plan -PLAN (§0 R1 to R116), -CODEREVIEW. 360 voiced lines, 1,111 s, more than any chapter of the nine; 133.2 MB.
| film | s | shots | middle shot s | longest s | dead still, s | lens (degrees, a phone) | talk s | longest without a voice | faces in it on a phone (share of the picture's height at the most, seconds) |
|---|---|---|---|---|---|---|---|---|---|
| open | 87 | 2 | 78.0 | 78.0 | 0 shots, 0 | 64 to 66 | 71 | 4.5 at 82 | p54benny 7% 10 s, p54rose 5% 22 s, p54ravi 5% 5 s, p54lily 5% 35 s, p54desmond 5% 17 s, p54jason 4% 50 s |
| fence | 66 | 1 | 66.0 | 66.0 | 0 shots, 0 | 62 to 62 | 48 | 7.4 at 0 | p54meiling 22% 32 s, p53desmond 11% 0 s, p54jason 9% 16 s, p54rose 7% 28 s, p54benny 6% 16 s, p54mala 6% 7 s |
| turn | 17 | 4 | 6.8 | 7.2 | 0 shots, 0 | 38 to 66 | 9 | 4.8 at 6 | p54ryan 9% 17 s, p54jason 8% 0 s, p54desmond 8% 0 s, p54ravi 5% 0 s, p54benny 5% 0 s, p54mala 4% 0 s |
| endA | 142 | 16 | 8.0 | 25.6 | 3 shots, 8 | 38 to 66 | 105 | 5.2 at 84 | p54ryan 50% 78 s, p53lily 30% 16 s, p53desmond 12% 6 s, p54jason 12% 24 s, p54desmond 9% 17 s, p54ravi 9% 22 s |
| endB | 109 | 12 | 5.2 | 21.6 | 3 shots, 8 | 38 to 66 | 72 | 8.6 at 3 | p54ryan 43% 72 s, p53lily 24% 14 s, p54rose 16% 27 s, p54jason 14% 12 s, p54meiling 14% 11 s, p54benny 12% 11 s |
| endC | 121 | 13 | 5.0 | 25.0 | 3 shots, 8 | 38 to 66 | 87 | 7.1 at 76 | p54ryan 48% 68 s, p53lily 22% 6 s, p54lily 5% 27 s, p54jason 4% 25 s, p54meiling 4% 25 s, p54desmond 3% 25 s |
| endD | 96 | 14 | 6.6 | 19.6 | 2 shots, 4 | 22 to 66 | 68 | 6.0 at 58 | p54ryan 44% 51 s, p53lily 28% 4 s, p4ravi 17% 18 s, p54benny 15% 31 s, p4mala 12% 20 s, p54rose 12% 30 s |
| **all** | **638** | | | | | | | | |
| who | whose body | file: near / full triangles, bones, takes | says (lines, seconds; in films) | face readable in films, s (talking), largest on a phone, px | what the face needs |
|---|---|---|---|---|---|
| Ryan, who sees it | made here (Meshy, his way) | `p54ryan`: 40,000 / 300,000, 24 bones, 10 takes | 27, 72 s; 18 | 130 (17), 763 | recipe takes it as it stands |
| Auntie Lily | made here (Meshy, his way) | `p54lily`: 40,000 / 300,000, 24 bones, 10 takes | 26, 86 s; 14 | 43 (15), 551 | recipe takes it as it stands |
| Desmond | made here (Meshy, his way) | `p54desmond`: 40,000 / 300,000, 24 bones, 12 takes | 17, 50 s; 4 | 5 (3), 182 | his glasses kept still, the lids set behind them |
| Jason | made here (Meshy, his way) | `p54jason`: 40,000 / 300,000, 24 bones, 9 takes | 26, 70 s; 13 | 23 (8), 252 | his resting smile taken out as the first shape, his eyes set by hand (they are narrowed) |
| Uncle Benny | made here (Meshy, his way) | `p54benny`: 40,000 / 300,000, 24 bones, 11 takes | 21, 66 s; 4 | 6 (0), 264 | his resting smile taken out as the first shape, his eyes set by hand (they are narrowed) |
| Auntie Rose | made here (Meshy, his way) | `p54rose`: 40,000 / 300,000, 24 bones, 10 takes | 25, 67 s; 7 | 46 (10), 290 | a small smile taken out first |
| Mei Ling | made here (Meshy, his way) | `p54meiling`: 40,000 / 300,000, 24 bones, 10 takes | 21, 52 s; 4 | 38 (4), 369 | a closed smile taken out first |
| Ravi (says nothing here) | made here (Meshy, his way) | `p54ravi`: 41,611 / 310,487, 66 bones, 9 takes | nothing | 5 (0), 332 | serves e4c4 too; far off here |
| Mala (says nothing here) | made here (Meshy, his way) | `p54mala`: 41,565 / 310,759, 66 bones, 9 takes | nothing | none | serves e4c4 too; far off here |
| the pontianak | made here (Meshy, his way) | `p54gpontianak`: 30,000 / the same, 24 bones, 10 takes | nothing | none | three shapes of her own (the jaw, the eyes, the cheeks): she strikes at 0.5 m |
| the lady in red | made here (Meshy, his way) | `p54gredlady`: 30,000 / the same, 24 bones, 5 takes | nothing | none | three shapes (a slow smile, the jaw, the eyes) |
| the headless soldiers | made here (Meshy, his way) | `p54gsoldier`: 23,708 / the same, 24 bones, 7 takes | nothing | none | no head |
| the pocong | made here; a bound shroud, no rig | `w54pocong`: 24,000 / the same, 0 bones, 0 takes | nothing | none | a painted face, no rig |
- **Places** (one night, outdoors, then a morning): the hawker centre at Changi Village and its forecourt, the footway and road of 305 m to the hospital (seven painted street lamps, tubes, the bus stop, taxi stand, car park, the bank and drain, the bamboo, the great tree 212,000 triangles), the hill, stair and Old Changi Hospital; Zavier's flat and balcony by day (shared build with e5c1's). None baked. The street lamps' colour is laid on people by distance (`NIGHT54`): the only lamps in the nine that light a person at all. His torch is the engine's one real beam.
- **Sound:** a bed a place; the walk in's own music (u54min, R91), a film piece each (u54mopen, u54mfence, u54mheld, u54mswell, u54mendA to D, u54mmorn), the game's score in layers that answer what is on the road; the whispered chant that comes and goes (R110, R111); the pour (R102). NO footstep sound exists anywhere in a chapter that walks 300 m each way with nine people behind him. Breath: his, in the game.
- **Games:** the walk in (lead the nine, BLOW at three places); THE WAY BACK, an on-rails shooter in five stretches and a boss (tap to blow the golden breath, CHANT ALOUD, LOOK DOWN; the pocong, the headless soldier, the pontianak, the lady in red; a grab torn free by tapping; ranks, streak, results card); ending A's played walk (hold). HUD of its own: the breath, THE NINE's plate, rings, streak, boss, two foot buttons.
- **Cost on a phone:** 184,000 to 480,000 triangles a frame (tracker line 192); lens drawn to 400 m (the only one of the nine).

## 1.2 Beside the finale, item by item
| the finale has | here | the work, in a line |
|---|---|---|
| faces that act, lips, eyes | none; 296 s of readable faces, four fifths of it SILENT fear (Ryan 130 s, 17 of them talking) | Ryan first: his fear is the story. Then Lily, Desmond. The four who were made smiling (Jason, Benny, Rose, Mei Ling) get "the smile taken out" as their first shape: it closes his open item (C21, 5) with no new body, no credits |
| bodies that breathe and answer | takes at rest; heads turn to the speaker (R112, his) | the actor's body on the four at the front; the rest a breath out of step |
| walks even, footfalls | walks matched to the ground (R69), Quick_Walk and jog (R77, R81) | the ten takes read left against right (below, 1.4); steps on asphalt, on the grass verge, nine people's, quieter with distance: ADDED under what is there |
| eased poses | R88's staggered turns are his; the rest cross-fade | `blendOf` over the nine in films |
| operator's lens | long takes, bob in every walking shot (R104, his) | the bob stays; a breath of life in the three held shots; faces placed by their eyes |
| focus, motion blur | blur in the game's whips only (R42, his ask) | focus in the films only: Ryan sharp, the branches soft; the tree in Ryan's shoulder. NONE in the game: the player must read what comes |
| light on people from lamps | half (NIGHT54) | the lamps' real cones with a dark side and a thin edge, the torch's bounce off the road on faces; the moment under the dead lamp darker by contrast |
| colour | none | a night grade: deep blacks, the gold kept warm, red kept red |
| steps, breath, music level | music right (R58's measure passed, build 100); no steps | as above |
| quick moments answered | yes: every hit, miss, grab and streak answers (R97, R103) | nothing: LEAVE |
| loading | its opening takes its order from which file lands first (H-SPEED: 28,000 to 80,000 pixels a picture differ between two runs of one build, once a whole other frame) | the order fixed by name, first of all: until then no before-and-after of it can be trusted |

**Special to it: the shooter and its ghosts.** The four ghosts strike at 0.42 to 0.9 m with still faces: a jaw that drops, eyes that widen, cheeks that sink for the pontianak and the lady in red; cloth that keeps moving for the pocong after a hit; the soldier's empty collar with depth in it. The look laid on them (R41's spirit shader, photographed and chosen) stays. Nothing of the game's pace, rules, charges or marks moves: his R97 to R103 tuned them.

## 1.3 HIS PICKS (KEEP), by moment
| moment | his words, and where |
|---|---|
| the opening | "it will be better if the characters turn slightly to face the person that they are talking about, then slightly turn back to face the camera ... ease the speed" (R112): KEEP the turns, their size and their pace |
| the walk in | "eerie or creepy background music" (R91); the chant that comes and goes and fades (R110, R111); nobody left behind or darting (R69, R77 "Yes give the animation", R81 "Yes group ease into light jog"); the mixed stands (R66); the trees and hawker centre never "drawing in" (R68: the 400 m lens) |
| the hawker centre | "match how it really looks in real life" (R106); the finished forecourt and car park (R89, R90) |
| the bank | R107 "I didnt ask you to redo the shrubs", then R108 "if u already have the 3d model now then use it": the simpoh air stays; no more shrubs |
| the look of the road | R6 "Do you see how incomplete your road and outdoor environment looks like"; the hollow hedge box on the verge ("what is this incomplete model", R67) made whole, every such piece looked for; Rose never seen through the shelter's panel, no stray hand or sleeve at the frame's edge as Ryan is walked, nobody barefoot (R55, R56: three of my own pictures he had to ring in red) |
| the hospital | "exactly like the real thing, not only the outside but also the inside" (R7); the premonition in Spirit Vision, red smoke round the whole building (R101, his scene) |
| the game | on rails, always forward, he leads and they follow (R32, R34); the golden breath, never a gun (R23); the four kinds (R24, R31 headless); from every side, not all ahead (R38, R39); the lens that goes to treetops, tilts, zooms (R40, R33); motion blur on the dramatic parts (R42); hard, with something at stake (R25, R30); free Ryan (R28); each clear hits hard, misses and the side a hit came from, tear free, the streak, the results card (R97); fewer pocongs at the start, a better death, the card's closing (R98); CHANT ALOUD needed and strong (R100); the shake and the groan at a hit (R103); short instructions (R70); the two foot buttons that grow and glow (R84), the chant's own mark (R87) |
| voices and sound | "There must be a lot of voicelines" (R35), "never any silent moments" (R36) |
| the tree's hold on Ryan | "Just get rid of those black lines" (R52): NO line, strand or ribbon, ever; red smoke, never white (R57) |
| ending B | the balcony morning filled (R53, R54); the group's walk to the tree natural, clear of the bus stop (R113) |
| ending D | the light on the trees, not torches in hands (R86, his idea); everyone stops and turns at Benny's fall, staggered, some walk back; the run staggered too (R88) |
| every ending | nobody vanishes on a cut (R85); the pour splashes (R102); every walking shot bobs (R104); Ryan through the door and his hands clear of his thighs (R65) |
| the kind of game | "Light-gun, like Time Crisis" (R13), an on-rails shooter (R18), its last stage the devotee "stuck and enthralled by an entity on the treetop" fought for "in a boss like moment" (R26), "intense and highly cinematic" (R27), its music, lines and climax to "an extremely high standard" (R29) |
| Spirit Vision | whole here and in every chapter, its ambience and beats (R79, R80, R116: it broke twice) |
| WHAT HE CALLS AN IMPROVEMENT | small fixes to the set are "not real improvements" (R94); "Not just graphics or look, but also mechanics, ui, hud, gameplay ... your thinking is too shallow" (R95) |
| closed | the eye's rare double tap: "Leave it" (R92). The way back never goes in the chapter list (R97). OF THE TEN PUT TO HIM HE LEFT FIVE UNTICKED (R97), never to be offered again as new: the walk in as a first act, rallying a stopped devotee, stretch titles and distance, a win moment at the tree, an easier retry with a harder mode |

## 1.4 Known faults still open
Violet holes in the ground at both ends of the drain (18, 127, 138, 268 m) · the black forest behind the bank begins with a bare straight edge at 46 m, its ends like boards at 263 to 283 m · across the road from 143 m the far trees' tops smooth humps with cut sides · his torch lights the bushes and hardly the slope under them, so they float (C21, 8 to 11) · the opening's order of loading (H-SPEED) · four resting faces that smile (C21, 5) · by his ear still: five voices, the music's seven pieces (C21, 1 and 2).

## 1.5 The films, one by one
| film | verdict | what |
|---|---|---|
| open (after dinner) | **LIFT, ADD** | ONE take of 78 s from the road, the nine standing before the hawker centre, the lens turning from one to the next (R112 tuned their heads): it stays. ADD inside it the four short close pictures of 1.6, Ryan's first: today no face in it is taller than 60 points on a phone. The stalls' white light behind them as an edge, the road's lamp on their fronts; lips; focus with who speaks; the real place's cutlery and kettle at three quiet seconds |
| fence (hospital, premonition) | **LEAVE** | the scene and its red smoke (R101); LIFT only: the lens tipped down off the black sky onto the faces (1.6); his torch and the sky's light on the faces beside him, Lily's and Jason's lips, steps on the stair |
| turn (Ryan stops) | **LIFT** | 17 s that decide the chapter: Ryan's face going empty is the shot; his eyes going up and staying, the dead lamp's dark with one edge of light; focus from the nine to him. ADD one held close of his face, two seconds, before "Zavier": the finale's kind of beat, nothing of the talk moved |
| endA (walk him out) | **LIFT, ADD** | the played walk stays untouched. Ryan's face as he turns to him; his eyes coming back; the morning's door by daylight |
| endB (ring and chant) | **LIFT, ADD** | the breath's gold on Ryan's face as light, not only mist; the eight faces round, still ones in front as M9 set them |
| endC (his own eyes rise) | **LIFT, ADD** | Ryan's head tipping over is a body beat: his eyes, his open mouth, seen once from in front (1.6). The heavy fall felt in the lens (it is); the shoes going past the half-shut eyes |
| endD (beams, the run) | **LEAVE** | R86's and R88's staging; LIFT the run's footfalls and breaths, Benny's fall's sound, faces at 26 s only |
| the morning at home (all four) | **LIFT, ADD** | ADD the low picture up at his face under the water, once in each (1.6); on a phone the door shots hold both of them, Lily and Ryan, and the leaving is seen. One baked balcony and hall by day serves the four, and e5c1's flat |

## 1.6 The framing today
**What the pictures show** (build 199, every 3 s, a phone and a desktop, each looked at):
- **The opening never lets a face be seen.** One shot of 78 s from the road: the largest face in it is 7 % of a phone's picture, about 60 points tall, and a phone holds two or three of the nine. The green sign fills more of the picture than any person. The place is right (R106) and his turning heads (R112) are right, and nobody can read either on a phone. ADD four short close pictures inside it, on the words: **Ryan, the first time we see the boy** (21 s, "Enough, Auntie.", and 80 s, "Nothing, Auntie."), Desmond's "No. No, no." (42 s), Lily's warning, "don't anyhow point, don't anyhow say" (51 s: said today with her back to us). The long shot carries on under them, its talk and its turns untouched.
- **Faces stand low under dark** (eyes 54 to 56 % down, a third of the picture empty over the hair): the fence, 9 to 48 s, is Mei Ling's cheek at the frame's edge and a black sky for 40 s. `LIFT`: the lens tipped down to them, focus going from her to who speaks; the hill in the red vision (57 to 60 s) is his and is superb.
- **Ending C, 18 to 27 s: "Legs hanging down. Long..." is said to the back of Ryan's head.** Keep it: it hides what he sees. ADD, once, two seconds from in front: his face tipping over as he says how the head hangs.
- **In all four mornings the lens looks at the top of Ryan's hair**: A 87 to 111 s (his face comes and goes in it, at 93 and 102, and those are the good seconds), B 78 to 96, C 84 to 99, D 66 to 75, a black ball in the middle of the picture (on a desktop nothing else), under the longest thing Zavier says. ADD in each, one low picture up at his face, the water running down it, his eyes shut, then opening: the boy who comes back is what the chapter was for.
- **On a phone the door scenes lose people**: Lily half out of the picture (A 69 to 77 s, B 63 to 66, C 75, D 53 to 59), and an empty flat where a desktop shows them coming or going (B 48 and 102, C 66, 74 and 105 to 108, D 48).
- **Long bare holds**: ending A, the best answer, closes on 25 seconds of one still window (117 to 142 s) under his two last thoughts: ADD in it the two of them, small, crossing below to a taxi, the boy walking by himself and looking up once (if the ground stands in that view; else the light moving over the trees and birds going up); A 23 to 36 s, everybody's backs in the dark; C 30 to 43 s the ground through half-shut eyes, 13 s with nothing on it (ADD the shoes of the nine going past, one pair after another, in the torch's edge); D 78 to 93 s the empty blue stool, which is a good picture and stays (its light may move).
- The run and Benny's fall (D 21 to 37 s) are too dark to follow on a desktop: the lamps' light on the people, not a brighter picture.
- Right as they stand: Ryan's face when he is called back (B 9 to 15 s), the beams on the tree (D 9 to 12), the turn from above (turn, 9 s), the walk's lane of light in play.

By the numbers (three pages: a phone 390 x 844, a phone with its bars 384 x 650, a desktop; heads only):
- **open**: a desktop: Desmond's face cut at the eyes or below them 50.6 to 52 · a desktop: Benny's face cut at the eyes or below them 59.4 to 60.6
- **fence**: a phone: Mei Ling's face cut at the eyes or below them 15.2 to 18.4 · a phone: Jason's face cut at the eyes or below them 22.4 to 24.4, 33.4 to 36, 37.8 to 38.6, 46.2 to 47.2
- **endA**: a phone: Desmond's face cut at the eyes or below them 19.2 to 20.6 · a phone: Lily's face cut at the eyes or below them 69.4 to 77 · a phone: Ryan speaks out of the picture at 112.9, 1.6 s (`ry54A7`) · a phone: Lily speaks out of the picture at 114.8, 3.6 s (`ly54A3`) · a phone shows nobody where a desktop does: 51.8 to 52.8, 114.4 to 116.6
- **endB**: a phone: Ryan's face cut at the eyes or below them 26.4 to 28, 51.4 to 54 · a phone: Lily's face cut at the eyes or below them 62.8 to 66.4 · a desktop: Rose's face cut at the eyes or below them 74.6 to 76.8 · a phone shows nobody where a desktop does: 47.8 to 48.8, 102.4 to 103.4
- **endC**: a phone: Lily's face cut at the eyes or below them 75.6 to 76.4 · a phone shows nobody where a desktop does: 65.6 to 66.6, 73.8 to 74.8, 105.8 to 108
- **endD**: a phone: Rose's face cut at the eyes or below them 50.8 to 52 · a phone: Lily's face cut at the eyes or below them 52.8 to 59.2 · a phone: Benny's face cut at the eyes or below them 56.4 to 59.2 · a desktop: Rose's face cut at the eyes or below them 67.6 to 69 · a phone shows nobody where a desktop does: 47.4 to 48.4
- nothing cut and nobody lost, by the numbers: turn

## 1.7 The estimate
Pieces that can run side by side: (a) the loading order and the four outdoor mends; (b) nine faces, three waves; (c) the ghosts' jaws and eyes; (d) lamps on people; (e) focus, grade; (f) steps and breath; (g) the baked flat (shared with e5c1); (h) the motion check's table. **With ten agents 9 to 11 hours. Credits: none for models, about 2,000 to 4,000 of ElevenLabs' for steps and stall sounds. Risk: HIGH** (its game is his most worked thing and the frame is full: 13 faces add 12 to 21 MB; Marcus, Darren, Ravi and Mala stand far and go without, 7 MB less).


---

# 2 · e5c3 · The Room That Didn't Want Us There (S1·18)

**In one line:** the chapter nearest the finale in kind (a cheap hotel, a corridor, a lift, a dark room) and the best place to start proving the method: three people, small places, 350 s of film. He directed its last third himself, shot by shot; that part is to be lit and acted, never re-staged.

## 2.1 The facts
- `src/chapters/e5/e5c3.js`, 9,933 lines, GENERATED by `masters/v31.0/assemble.py` from `masters/v31.0/parts`. Tracker V31.0-E5C3-BUILD, -PLAN (§0 R1 to R77), -CODEREVIEW. 84 voiced lines, 275 s; 50.3 MB.
| film | s | shots | middle shot s | longest s | dead still, s | lens (degrees, a phone) | talk s | longest without a voice | faces in it on a phone (share of the picture's height at the most, seconds) |
|---|---|---|---|---|---|---|---|---|---|
| open | 35 | 6 | 6.0 | 8.8 | 0 shots, 0 | 48 to 70 | 13 | 11.9 at 15 | p53pim 3% 4 s |
| door | 25 | 1 | 25.6 | 25.6 | 0 shots, 0 | 58 to 58 | 13 | 4.8 at 0 | nobody |
| lift | 19 | 3 | 3.2 | 13.6 | 0 shots, 0 | 66 to 66 | 11 | 6.2 at 13 | p53desmond 31% 3 s |
| endA | 57 | 7 | 7.6 | 17.6 | 2 shots, 14 | 22 to 61 | 42 | 4.6 at 52 | p53desmond 36% 20 s, p53pim 25% 20 s |
| endB | 61 | 11 | 4.2 | 14.8 | 2 shots, 23 | 28 to 60 | 40 | 6.2 at 33 | p53lily 39% 18 s, p53desmond 38% 7 s, p53pim 28% 12 s |
| endC | 65 | 4 | 19.8 | 34.4 | 1 shots, 5 | 50 to 62 | 34 | 15.1 at 4 | p53desmond 36% 5 s, p53pim 21% 5 s |
| endD | 87 | 10 | 7.4 | 23.6 | 2 shots, 15 | 46 to 64 | 45 | 19.2 at 5 | p53desmond 36% 22 s, p53pim 21% 6 s |
| **all** | **350** | | | | | | | | |
| who | whose body | file: near / full triangles, bones, takes | says (lines, seconds; in films) | face readable in films, s (talking), largest on a phone, px | what the face needs |
|---|---|---|---|---|---|
| Desmond | made here (Meshy, his way) | `p53desmond`: 40,000 / 300,000, 24 bones, 9 takes | 19, 65 s; 11 | 53 (25), 624 | as in e5c4: once for both |
| Pim, the receptionist | made here (Meshy, his way) | `p53pim`: 41,364 / 300,000, 24 bones, 5 takes | 5, 21 s; 5 | 41 (24), 455 | her small smile kept for the counter; loose locks kept still |
| Auntie Lily | made here (Meshy, his way) | `p53lily`: 40,000 / 300,000, 24 bones, 7 takes | 4, 18 s; 4 | 18 (11), 695 | as in e5c4: once for both |
- **Places:** the street at night with its spirit house and minimart; the lobby (tubes, desk lamp, the Buddha shelf's bulbs, a television); his room 304 (bedside lamp); the corridor of the third and fifth floors (a tube over every few doors, one failing); the lift; Desmond's room 508 (dark, a stuttering bedside lamp or ceiling tube, the television's static); 214; the breakfast corner and the street at dawn; the town with its mist, clouds and far chedi from the window. All painted light: nine looks (`LOOKS_ON`), no lamp touches anybody. None baked. The nearest rooms in the game to the finale's own hotel: its corridor and lift bakes can be made by the same recipe.
- **Sound:** the fullest after his R56 and R58: a music bed in every phase, nine cues, each line 10 dB over (`mix: duck 0.28, limit`); steps cued in endings C and D only (`u53step`), none in play's corridor for Desmond; breath, heart, tubes, gecko.
- **Games:** BACK AWAY (look, blow, back toward the lift; wear the amulet first). HUD: the vision's eye, BLOW in the middle.
- **Cost on a phone:** no figure on record; the lightest of episode 5 by download.

## 2.2 Beside the finale, item by item
| the finale has | here | the work |
|---|---|---|
| faces, eyes, lips | none. 112 s readable: Desmond 53 (25 talking, 624 px), Pim 41 (24), Lily 18 (11, 695 px) | three heads; two of them serve e5c4. Desmond's glasses, "Paint the frames dark" (R69), stay exactly as painted: the face moves behind them |
| bodies | Meshy's takes, hands lifted off thighs by code at his word (R38 to R40, this chapter's own exception): KEEP | breath, the listener's small weight shifts; the lift of the arms stays as it is |
| walks, footfalls | Desmond's pace mended twice (R15, R26) | his steps on the corridor's tiles in play and film, ADDED; his walk read left against right |
| eased poses | his doors and shots smooth since R45 | `blendOf` on the three |
| operator's lens | his R45, R53, R55, R59, R60, R62: a walked corridor, one take from the lift to the blow | LEAVE those moves; faces by their eyes in the lobby's talk only |
| focus | none | the lobby talk (who speaks), the window (his reflection's plane, then the town), the door ajar |
| motion blur | none | the rush in the door film, the strike in endings C and D: the finale's glimpse kind, short |
| light on people | none: Desmond in the corridor is lit evenly | the corridor's tubes as he passes under them; the failing one; the television's static on a face; Pim lit from her desk |
| baked rooms | none | the corridor, the lift, the lobby, 304, 508 (its darkness is his: the bake only gives it depth) |
| quick moments | his hits groan and speak (R41 to R43) | nothing: LEAVE |
| colour | none | a grade that keeps 508 dark, "remain dark and eerie and creepy" (R46) |

## 2.3 HIS PICKS (KEEP), by moment
| moment | his words, and where (V31 plan §0) |
|---|---|
| the story, the place, the lesson | his taps R3: "Build it as written", the four answers kept, "Parivajjana, MN 2", "Thailand, a small town" |
| the opening | the town from the window, its sky, mist and cloud that move and swirl (R10 to R13, R16, R20, R23 no hard edges); the banging a little earlier (R17) |
| his room | the wallet card, no key (R20); the gap by the door closed (R48), the television on its base (R49), the peepholes flat (R50) |
| the corridor and the door | the bar across the doorway gone (R18); the door film's drama (R10); "Go with Desmond" at a walking pace (R15), his run even (R26) |
| the lift | the lens turns to Desmond by itself as he first goes in (R62); the floor number whole (R10) |
| BACK AWAY | his own design: "first make the player open spirit vision, then player can see the spirit randomly appear at random spots along the hallway, each time closer and closer" (R21); "Look, blow, back away" (R22, his tap); amulet first, harder, a loss that costs (R34); BLOW in the middle, golden (R24, R28); plain short words, "spirit vision not eye" (R32, R33); the groans, the lines after a hit and all along (R41 to R43); the whisper soft and wordless (R24), a little louder (R61) |
| music | "There must always be some music at any point in this chapter" (R56); "all too soft" (R58): both set the measures every chapter is now held to |
| ending A | no toothbrush line, no Nang Kwak at the end: the city and the street (R26, R27) |
| ending B | Pim speaks as it opens (R47); no Itipiso: his whisper, the gold over the two of them, their thanks (R29); an auntie's voice for Lily (R29); the message names the amulet, a phone's own typing sound (R31); its lesson (R30) |
| endings C and D | the walk out of the lift with the head's bob, panning shots, no abrupt cuts (R45); the room dark, lights flickering with their sound (R46); frightening (R53); the groan with pain, the fall, the ending said through to what he learnt (R52, R55); "where are you!" (R54); D a bad ending, not the office's blessing (R36); the corridor walked at a little over a walk, never flown (R59, R60) |
| **the length of ending C** | "Improve it but not lengthen it" (R35): what is added to C goes inside its seconds, never onto them |
| ending D | he groans as he is thrown (R44) |
| clean surfaces | the flicker under the bed, the curtains through the window (R35, R37), arms and hands clear of skin (R7): any new light or baked map is checked for both again |
| Desmond's face | R63 to R76: cleaned and painted at his every mark; the frames dark (R69), no pale patch (R70, R71), the skin round them (R72 to R76). NOT TOUCHED |
| the spirit house | a Nang Kwak, not the Buddha (R6) |

## 2.4 Known faults still open
Pale frayed collars (Desmond's neckline, Pim's collar) seen in their closest shots, a paint fix that re-prepares two bodies (C20, 4 and 9) · the beds are plain boxes with a red runner (C20, 5) · Pim's voice reads 0.40 to itself across four lines, as Desmond's did before he was said again (C20, 12) · the round buttons take no tap while the other thumb holds the stick (engine, C20, 10) · the look between two keys may whip when the aim swings from in front to behind (C22, 4: the finale mended it in its own copy; not measured here) · by his ear: voices, nine cues (C20, 1, 2).

## 2.5 The films, one by one
| film | verdict | what |
|---|---|---|
| open (Two Stars) | **LIFT** | nobody's face carries it but the place: the street's lamps on the road and the walls and the spirit house's bulbs as light, focus from the garland to the lobby glass; the pillar at 18 s out of the middle. LEAVE the window (R16, R20, R23) |
| door | **LEAVE** | the staging; LIFT: the tubes' dying light on his own breath's mist, a frame of blur in the rush, Desmond's face behind him for the one second he is seen |
| lift | **LIFT, ADD** | the film with least in it: 13.6 s of a steel door. ADD in that shot: first the last hand's width of the corridor as the doors meet, its dark standing where they stood; then the two of them in the brushed steel, Desmond shaking as he talks. Then his face, not only the back of his head (15 s): the face shot of the chapter. The lift's own light from above with a dark side; his breath heard |
| endA | **LIFT, ADD** | Pim's and Desmond's talk by lamplight, faces, framed as a film frames (2.6); the window baked. ADD in its last shot, inside its seconds: the monks' walk for alms far down the street at first light, one door opening to them. It is what a Thai town does after any night, and what this ending means: ask, change, sleep, and the morning comes |
| endB | **LIFT** | Lily's face at 695 px; the gold as light on the two; Desmond's head in the picture beside her on a desktop (45 to 52 s); one shutter going up in the last street; the borrowed seats and hands as they are |
| endC | **LEAVE** | (his R45, R46, R53, R55, R59 are this ending). Only: the lift's number whole in its last picture (2.6); light with depth in 508, one edge on the bed's ghost weight, his steps on the prints |
| endD | **LEAVE** | likewise (R36, R52, R54, R60). Only: the same light; the strike's blur; the talk at 42 to 63 s framed as in A; one curtain's light going out on the fifth floor |

## 2.6 The framing today
**What the pictures show** (build 199, every 3 s, a phone and a desktop, each looked at):
- **The talk is passport pictures.** In endings A, B and D Desmond and Pim stand dead centre, straight on, before one bare wall, eyes 46 to 55 % down, a quarter to a third of the picture empty over the hair (A 3 to 30 s and 45 to 48; B 3 to 6; D 42 to 63). On a phone Pim's chest fills more than her face. The words are right; nothing in the picture says one moment matters more than another. This is the chapter's clearest gain: the same shots, the eyes at a third, off the middle, a little nearer as the talk turns.
- **Ending C loses its last picture on a desktop.** The lift's number climbs to 5 by itself, the answer of the whole ending, and as the lens comes in the desktop's top bar cuts it (his R10 named the same number "clipped" once before): half gone at 60 s, a sliver at 63 (a phone keeps it whole to 60 and just loses its top at 63). `LIFT`: the lens tips up with it, on both.
- **Ending B, 45 to 52 s, a desktop: a man without a head** at the left edge (Desmond beside Lily). On a phone he is out of it.
- **The lift film holds a bare steel door 13.6 s** while Desmond talks beside us unseen (its number is above the picture on both pages); then the back of his head. ADD in that same shot: the two of them faint in the brushed steel, and the number coming into the top of it.
- **The door film**: from 6 to 24 s the right half of the picture is a plain wall, two thirds of it on a desktop; the gap that matters is a narrow strip. The wall is where the failing tube's light, and once a shadow that is nobody's, can live (light only; the lens stays).
- **The opening, 18 s: a grey pillar stands down the middle of both pictures** as the lens comes into the lobby, Pim behind the plant on a phone. A step to its side, or the pillar at the edge.
- **Endings A and B close on a street with nobody in it** (A 50 to 57 s, B 53 to 61). His R27 asked for "the city or street"; his R49 of e5c2 says a street has its people. ADD, far down it, from bodies the game has: the monks' walk for alms at first light, one shutter going up.
- **Ending D's last 21 s** are one look up the hotel's front. ADD in it: the light behind one curtain on the fifth floor going out as he says his last line.
- Right as they stand: the street and the spirit house, the walked corridor, 508 in the dark, the red shape in the vision's white, the fall.

By the numbers (three pages: a phone 390 x 844, a phone with its bars 384 x 650, a desktop; heads only):
- **open**: a phone shows nobody where a desktop does: 0.6 to 7
- **lift**: a desktop: Desmond speaks out of the picture at 5.2, 2.2 s (`ds53l1`) · a phone shows nobody where a desktop does: 16.8 to 19
- **endB**: a desktop: Desmond's face cut at the eyes or below them 46.6 to 48.6; at the brow or the side 45 to 46.4, 48.8 to 51.6
- nothing cut and nobody lost, by the numbers: door, endA, endC, endD

## 2.7 The estimate
Side by side: the three heads; the baked hotel (six rooms by the finale's recipe); lamps on people; the corridor's steps and Desmond's; focus, blur, grade; the collars (a paint pass, no credits); the check's table. **6 to 7 hours with ten agents; credits: Pim's four lines about 70, steps nothing (the sounds exist). Risk: LOW to MEDIUM**: small, and his own direction marks exactly what may not move.


---

# 3 · e5c2 · The Language I Couldn't Understand (S1·17)

**In one line:** the chapter that lives on ONE FACE. Darren is on screen 239 readable seconds, up to 1,072 px tall, talking for 46 of them: nothing in the nine gains more from a face that moves. Its rhythm game is his invention and is not to be touched.

## 3.1 The facts
- `src/chapters/e5/e5c2.js`, 11,055 lines, GENERATED by `masters/v30.0/assemble.py` from `masters/v30.0/parts`. Tracker V30.0-E5C2-BUILD, -PLAN (§0 R0 to R127), -CODEREVIEW, -STORY2. 88 voiced lines, 354 s; 75.4 MB.
| film | s | shots | middle shot s | longest s | dead still, s | lens (degrees, a phone) | talk s | longest without a voice | faces in it on a phone (share of the picture's height at the most, seconds) |
|---|---|---|---|---|---|---|---|---|---|
| open | 24 | 3 | 8.6 | 11.2 | 0 shots, 0 | 50 to 72 | 11 | 5.8 at 18 | p52darren 27% 19 s, p5jun 7% 1 s, e4devg 1% 2 s, e4devh 1% 2 s |
| turn | 42 | 4 | 9.4 | 24.2 | 1 shots, 7 | 40 to 72 | 27 | 9.4 at 24 | p52darren 48% 40 s |
| call | 71 | 12 | 5.6 | 11.0 | 0 shots, 0 | 28 to 56 | 31 | 32.1 at 26 | p52darren 48% 44 s, pho 24% 25 s, e4devc 1% 27 s, e4deve 1% 27 s |
| teach | 60 | 8 | 7.2 | 17.8 | 0 shots, 0 | 42 to 56 | 50 | 2.0 at 58 | p52darren 41% 23 s, pho 24% 37 s, e4devc 2% 14 s, p5koh 1% 1 s, e4deve 1% 14 s |
| endA | 47 | 9 | 3.2 | 14.4 | 0 shots, 0 | 30 to 54 | 24 | 9.2 at 0 | p52darren 30% 27 s, p5jun 2% 10 s |
| endB | 50 | 5 | 11.6 | 13.6 | 0 shots, 0 | 36 to 54 | 33 | 3.9 at 46 | p52darren 30% 36 s, p5jun 1% 6 s |
| endC | 51 | 9 | 5.8 | 14.8 | 0 shots, 0 | 30 to 56 | 32 | 3.9 at 6 | p52darren 34% 43 s, e4devb 2% 0 s, e4devc 1% 8 s, e4deve 1% 8 s |
| endD | 73 | 8 | 4.4 | 33.6 | 0 shots, 0 | 36 to 60 | 36 | 13.0 at 14 | p52darren 32% 40 s, e4devd 1% 2 s, p4mala 1% 9 s |
| **all** | **418** | | | | | | | | |
| who | whose body | file: near / full triangles, bones, takes | says (lines, seconds; in films) | face readable in films, s (talking), largest on a phone, px | what the face needs |
|---|---|---|---|---|---|
| Darren | made here (Meshy, his way) | `p52darren`: 40,000 / 300,000, 24 bones, 16 takes | 21, 87 s; 12 | 239 (46), 1072 | recipe takes it; the vision's glow and his black smoke must move with the face |
| Grandmaster Pho (on the call) | HIS OWN model, never altered | `pho`: 168,029 / 168,029, 231 bones, 19 takes | 13, 97 s; 6 | 62 (36), 578 | his word; "as delivered"; only what moves outline or paint shows (look D) |
| the people of the street and the station (Koh, Jun, Ravi, Mala, the Wai Kru's eight) | made here, lighter bodies, far off | `p5koh`: 41,426 / 312,941, 66 bones, 5 takes | nothing | none | none |
- **Places:** Darren's café after closing (counter lamps, the bench's lamp, the till, the drinks fridge's light), the back lane and its bins, the street as Aljunied really is (shophouses, the void deck and coffee shop still open, the viaduct, the station with its people and trains, real names), first light; Grandmaster Pho's room in Thailand seen by his phone. Five looks. Nobody lit by a lamp; the café is one room to bake, the call's room another.
- **Sound:** eleven cues, music in every stretch since R61; the Phi's voice through Darren and Pho's whisper in its language, never captioned (R55); NO footstep anywhere; retching, the bin, the run.
- **Games:** THE TUG OF WAR as a three-lane rhythm game, which cannot be won, as the case says. Its look: threads of light, smoke, moonlight blue, lotus pink, candle amber.
- **Cost:** no frame figure on record.

## 3.2 Beside the finale, item by item
| the finale has | here | the work |
|---|---|---|
| faces, eyes, lips | none: Darren's eyes roll by a repainted sheet (R19), Pho's face lives on the phone's screen (R21) | DARREN: the ordinary man's talk; the moment he goes; the thing speaking through a face that is not its own (still brows, a mouth that works, eyes up); him coming back. The rolled eyes stay the ones he approved, laid into the new lids. Pho by "as delivered" shapes, his word first |
| bodies | Meshy's takes, the shaking Taken2 (R34) | breath while he sleeps on the floor; the vision's black smoke round his head (R57) must follow the moving face |
| walks | he goes into the café clear of the chair (R63); the run in ending D bobs (R116) | his steps on the tiles, the run's on the footway |
| eased poses | his seated talk eased (R28); the phone rises smoothly (R59, R65) | the same rule over Darren's rises and slumps |
| operator's lens, framing | his close shots on a phone hold his whole head through his talk (R28's HOLDHEAD) | LEAVE the fits; add the small life; eyes on the upper third where the fit allows |
| focus | none | the cup and Darren behind it; the phone's screen and the room; the amulet on the shelf |
| light on people | none | the counter's lamp on one side of Darren's face, the fridge's cold on the other; the phone's screen on both of them at 10:57: a dark café with three small lights is the finale's own kind of room |
| baked rooms | none | the café; Pho's room (his robe only is lit) |
| motion blur, quick moments | the rhythm game answers every bar (R33) | nothing: LEAVE |
| music level | set by ear and measure | R58's phone measure not yet run on it |

## 3.3 HIS PICKS (KEEP), by moment
| moment | his words, and where (V30 plan §0) |
|---|---|
| the place, the friend | "Darren's café", "Darren but no apron", "Small Yin amulet", his lesson card "Iṇa (debt)" (R8, R77); the amulet as Meshy made it: "Keep it as it is" (R17) |
| the street | "What the hell is even kemuning? Use a real station name" and people outside, none newly made (R49); "Match the real aljunied" (R51, R52); built up and lit (R53, R54); the station's surroundings (R41) |
| the opening | suspense as it hands to play (R56), no abrupt cut of music (R63); Darren clear of the chair (R63) |
| the turn | his rolled eyes' colour (R19), his body shaking and groaning (R34), the talk that says where the signal is (R43, R44), the lines after his confession (R38); dramatic music after it, not the calm bed (R64) |
| laying him down | a line and his groan (R31), brooding music (R32) |
| the rhythm game | three lanes, held bars, faster (R23), keys on a desktop and three fingers on a phone (R24); not cartoonish: the spirit world's look (R25, R26); a sound for every bar, right, wrong or missed, and lines as it gets harder (R33) |
| the call | Pho's face on the video (R21); he WHISPERS in its language, never hums (R45, R46); never captioned (R55); no spirit voice once he is done (R58); the phone comes up smoothly (R59, R65); music under him (R60, R61); "you ok?" "im thirsty" (R35, R36) |
| Spirit Vision | black smoke round his head (R57); his line at the thread (R39) |
| Darren's body | made again from the clean picture ("Redo from clean picture", R12), the back of his hair smoothed after his red ring (R18): a new head is laid on THIS body, its hair as it is; his hands clear of his legs as he slumps (R30) |
| how full it is | "its so quiet throughout the whole chapter" (R37), "There is little real interaction between zavier, darren and pho ... just really flat overall" (R42): answered with lines, stings and music, all of them stay; how the lines are written is his law (R3) |
| voices | Darren said again in another voice (R28) |
| ending B | hands clear of the table (R74) |
| ending C | no swinging door at its start (R126); the amulet onto the shelf clear of everything (R127); the throw heard, his sickness voiced (R115); typing heard (R62) |
| ending D | he challenges the amulet himself (R75, his rewrite), the run shakes as a run, something on the phone's screen (R116); Darren's call ends on the busy tone (R117) |
| the captions' box, the bars, every HUD thing | R66 to R113: law |

## 3.4 Known faults still open
Darren's shoes go through the table's foot while the thing has him, seen by a player who walks round and looks down (C17, 7: the foot turned an eighth of a turn) · a light seam on the shelf's top board in ending C (C20, 6) · his lighter body opens a seam at the right elbow past 2.2 m (C17, 5) · the vision's thin glowing lines climb in steps (C16, 5, the engine's: his word) · the look between two keys (C22, 4) · by his ear: Darren's voice, the maker's, eleven cues, the rhythm music (C17, 1 to 3b).

## 3.5 The films, one by one
| film | verdict | what |
|---|---|---|
| open (after closing) | **LEAVE** | the street and the door as he had them made; LIFT: his face as he opens (weary, glad), the café's lamp behind him as an edge, steps in |
| turn | **LIFT**, the first film to do in the chapter | 42 s, all on his face: the talk, the hand of the thing closing. The eyes going up under real lids; the second voice under his: his mouth a breath late on its words |
| call | **LIFT** | his face by the phone's light; the thing's mouth; the let-go. Pho on the screen: lids and lips if he says yes |
| teach | **LIFT** | 60 s of two talking heads: listening faces matter more than lips; a slow focus from the screen to Darren |
| endA | **LIFT** | its shape stays (napkin, shelf, the message at first light). FIRST his head into the picture on both pages (3.6), then faces, dawn light |
| endB | **LIFT** | R74's hands stay. FIRST his head into the picture through the whole call (3.6), then his face and the phone's light on it |
| endC | **LEAVE** | its events (R115, R126, R127); LIFT the lane's one lamp on him, retching breath, focus on the bin |
| endD | **LEAVE** | R75's, R116's and R117's work; LIFT his face on the floor when Zavier comes back. ADD the two breaths of dark before the café's light finds him |

## 3.6 The framing today
**What the pictures show** (build 199, each looked at):
- **THE WORST FRAMING FAULT OF THE NINE: Darren has no face in the good ending.** The shots across the table (`msg`, `msg2`, `listen`, `table2` in ending A, their twins in B; c_yfilm.js, aimed at the phone, 0.90 to 0.92 m) stand his head in or above the top bar. A desktop: A 6 to 10.8 s and 27 to 30 s a chest and a chin, 11 to 20 s no forehead; B 14 to 27.6 s, the whole call, no face at all. A phone: A 6 to 10.6 and B 14 to 18 the eyes or brow cut. The phone he holds up covers the frame's foot, so there is room: the lens a hand further back and higher, both whole (`LIFT`, nothing cut).
- **The call and the teaching, a desktop** (call 57 to 64 s, teach 24 to 27): his face as he lies stands at the frame's foot, cut at the mouth by the bar, then covered by the phone, under two thirds of a blank floor. A phone holds it.
- The close talk before the turn (3 to 33 s) is right on both pages: it grows from the chest to the whole face. LEAVE its lens.
- Pho on the screen: clear on a phone, small in a wide room on a desktop, his eyes 45 to 50 % down. His look (D) is his and stays.
- Ending C: his face in half-shut eyes and by the bins reads; it is only dark. Ending D: his face on the floor holds the last 30 s in one shot; at 36 to 39 s the black of the lane and the café need the eye led (one lamp).
- Ending A's morning (33 to 46 s): on a phone a pillar fills a third of the picture at the end and there is nobody; a desktop has a car and people.

By the numbers (three pages: a phone 390 x 844, a phone with its bars 384 x 650, a desktop; heads only):
- **endA**: a phone: Darren's face cut at the eyes or below them 6 to 6.8; at the brow or the side 7 to 10.6 · a desktop: Darren's face cut at the eyes or below them 6 to 10.8, 27 to 30.2; at the brow or the side 11 to 20.2 · a phone shows nobody where a desktop does: 33.6 to 45.8 · a desktop shows nobody where a phone does: 27 to 30.2
- **endB**: a phone: Darren's face cut at the brow or the side 14.2 to 18.2 · a desktop: Darren's face cut at the eyes or below them 14.2 to 27.6 · a desktop shows nobody where a phone does: 14.2 to 27.6
- **endC**: a desktop: Darren speaks out of the picture at 2.3, 3.8 s (`dr52ec1`) · a desktop shows nobody where a phone does: 2.2 to 5.6
- **endD**: a phone shows nobody where a desktop does: 15 to 16, 29.4 to 32.8
- nothing cut and nobody lost, by the numbers: open, turn, call, teach

## 3.7 The estimate
Side by side: Darren's head (the long one: two ways of being, his and its); Pho's face file (he sets the "as delivered" way for all five chapters: three hours, after his word); the baked café; lamps on people; steps; focus and grade; the check's table; two small mends. **6 to 8 hours; credits none but ElevenLabs steps (about 500). Risk: MEDIUM**, all of it in one face: if it is wrong it is wrong for four minutes. Judged alone, moving, before anything else of the chapter goes in.


---

# 4 · e5c1 · The Love Spell That Followed Me Home (S1·16)

**In one line:** 834 seconds of film, the most of the nine after e5c5 itself, in two rooms he had built, re-lit and corrected frame by frame over 126 messages. Its four endings share one barrier and one dawn, so what is done to those two is done four times.

## 4.1 The facts
- `src/chapters/e5/e5c1.js`, 14,938 lines, GENERATED by `masters/v29.0/assemble.py` from `masters/v29.0/parts` (its films in two files, c_yfilm.js and c_yfilm2.js, 464 KB). Tracker V29.0-E5C1-BUILD, -PLAN (§0 R0 to R128). 89 voiced lines, 361 s, Grandmaster Pho 40 of them; 110.5 MB.
| film | s | shots | middle shot s | longest s | dead still, s | lens (degrees, a phone) | talk s | longest without a voice | faces in it on a phone (share of the picture's height at the most, seconds) |
|---|---|---|---|---|---|---|---|---|---|
| open | 63 | 5 | 10.0 | 20.4 | 0 shots, 0 | 52 to 67 | 21 | 14.7 at 48 | p51marcus 25% 24 s, p51grace 13% 6 s, p5pho 11% 11 s, pho 8% 1 s |
| keepsake | 18 | 3 | 5.6 | 8.2 | 0 shots, 0 | 40 to 52 | 7 | 6.8 at 4 | pho 20% 5 s, p51grace 13% 6 s, p51marcus 11% 6 s |
| cord | 52 | 6 | 10.0 | 12.0 | 2 shots, 21 | 38 to 50 | 28 | 9.8 at 0 | pho 20% 8 s, p51grace 13% 33 s, p51marcus 10% 33 s |
| home | 58 | 6 | 6.8 | 17.2 | 0 shots, 0 | 34 to 66 | 2 | 43.0 at 0 | nobody |
| endA | 148 | 13 | 5.0 | 56.0 | 1 shots, 3 | 34 to 72 | 104 | 12.3 at 30 | p5pho 39% 36 s, p51grace 8% 0 s |
| endB | 169 | 15 | 5.6 | 46.8 | 1 shots, 4 | 29 to 72 | 111 | 13.5 at 51 | p5pho 35% 34 s, p51grace 8% 0 s |
| endC | 164 | 14 | 5.6 | 55.6 | 1 shots, 3 | 34 to 72 | 108 | 14.3 at 3 | p5pho 33% 36 s, p51grace 8% 0 s |
| endD | 161 | 13 | 5.6 | 53.4 | 1 shots, 3 | 34 to 72 | 102 | 16.6 at 2 | p5pho 36% 37 s, p51grace 8% 0 s |
| **all** | **834** | | | | | | | | |
(The endings' long stretches "without a voice" are the barrier, where Pho's chant plays from a take my table does not count as a line.)
| who | whose body | file: near / full triangles, bones, takes | says (lines, seconds; in films) | face readable in films, s (talking), largest on a phone, px | what the face needs |
|---|---|---|---|---|---|
| Grandmaster Pho, seated | HIS OWN model, never altered | `pho`: 168,029 / 168,029, 231 bones, 19 takes | 40, 224 s; 16 | 158 (93), 819 | as e5c2: once for all five |
| Grandmaster Pho, standing (the opening) | a copy of his model with finger bones | `p5pho`: 168,029 / 168,029, 251 bones, 19 takes | nothing | none | the same face laid on |
| Grace | made here (Meshy, his way) | `p51grace`: 40,520 / 306,784, 24 bones, 6 takes | 6, 13 s; 3 | 44 (7), 253 | recipe proved on her; loose locks still; her irises looked at |
| Marcus | made here (Meshy, his way) | `p51marcus`: 41,474 / 312,450, 24 bones, 7 takes | 5, 12 s; 3 | 48 (6), 290 | the painted gap of his lips closed first |
- **Places:** the shophouse row at blue hour with its sunset sky; the stair; Grace's front room by lamp and candle, the black window that reflects; the condominium's corridor (ceiling light bars); Zavier's flat by night, at three o'clock, and at dawn, the city and the blocks across. Five looks; every glow painted; the reflection in her window is a second set, not a mirror.
- **Sound:** eight cues, the heart at 112, tiles and shoes stepped by hand in his flat, the clock, waves; Pho's chant in his own voice.
- **Games:** THE SEESAW (the bowl kept level: tap the high side), three o'clock's pressure, CLOSE THE CIRCLE in every ending.
- **Cost on a phone:** the places 0.17 to 0.45 million triangles; her room with everyone 1.03 to 1.33 million (tracker line 347): **the heaviest interior of episode 5; nothing is added there without something being made lighter unseen.**

## 4.2 Beside the finale, item by item
| the finale has | here | the work |
|---|---|---|
| faces, eyes, lips | none. 250 s readable: Pho 158 s (93 talking, 819 px: the largest face of his in the game), Marcus 48, Grace 44 | Pho's face is the chapter; Grace's crying and her long breath out (R93's silence) want a face more than a line; Marcus last |
| bodies | both remade at his order in his own A pose (R42 to R55); "When grace talks, her head can subtly move" (R86) | the listener's body; breath; her hands stay where R104 and R106 put them |
| walks, footfalls | steps cued on tiles, shoes and stair by hand | read against the feet as they land; Pho's bare step |
| eased poses | he named every snap (R74, R102) and each was mended by hand | the rule under them for what he has not met |
| operator's lens | the opening's high stair (R21), the window's turn (R63, R75) | LEAVE; small life in the held close shots of Pho by phone at three |
| focus | none | the packet and Pho's face; the clock's 3:00; the thread at his hand |
| motion blur | none | the snap of the cord; the threads' lunge in D |
| light on people | none | candle and one lamp in her room; the tube on the stair; the city through his glass and the phone's screen at three; the gold ring's light on the floor and on him |
| baked rooms | none | her room (night), his flat (night, dawn): his flat serves e5c4's four mornings too (the same rooms, copied) |
| colour | none | blue against amber is already its idea: a light grade only |
| music level | R68, R81 mended what did not play | measured on a phone's band (R58's way) for the first time |

## 4.3 HIS PICKS (KEEP), by moment
| moment | his words, and where (V29 plan §0) |
|---|---|
| **what "better" means here** | "Not lengthening the chapter, just improving it" (R108); "Im not talking about changing things but improving whats there" (R109): every LIFT and ADD below lives inside the seconds it has |
| the people | Marcus without glasses (R7, R8), "Keep him"; Grace "Keep the current one" (R13), then both made again in his A pose (R46 to R55): never remade |
| the opening | the lens high, looking down as they climb (R21); the stair not seen through the door's slit (R22); Pho's legs inside his robe (R26, R27); Marcus standing idle, fingers straight (R42); clouds and a sunset sky (R58); no car (R96 of e5c2); Grace onto the sofa without a jerk, her legs clear of it (R56, R74, R85) |
| her room | "it should be the lady's house" (R3); the phone its right size, its light on it (R59); the window found easily, the order that changes, Pho's words for it (R63, R75, R87); she stands to face the glass (R64); Marcus moved aside from the door (R91) |
| the keepsake | no fumbling with the bag: a zip, a cut, the thing on the table (R65, R76) |
| the seesaw | his design (R67), cues on the seesaw itself, no box (R70, R71), every tap tells (R78), the shake and the cost at each flip (R96), the lines (R95), no drops before it (R88), the caption clear of it (R90); Pho's chant inside it only, in his own voice (R66, R77) |
| the cord | the object sizzles, smokes and screams (R94); Grace speaks in the silence (R93); Pho's hands never pour, the full jar floats (R89, R97) |
| his home | the corridor and its ceiling bars (R98, R103), the clock's numbers centred (R99), the blocks across (R103) |
| three o'clock | the red pulse at the edge while it presses (R105); no panting under the cards (R107) |
| voices | Pho's, his own and Marcus's back to their earlier takes: "too dramatic" (R73, R80) |
| the gold rings | beams of light with a soft edge and bloom (R111); his picks of my improvements 1, 2, 3, 6, 9 (R110) |
| hands | "Either fix them, or skip the unnecessary ones" (R17); flat on the thighs, one above the other (R20, R57, R104, R106); Pho's arms never mangled again (R82); Marcus's hands: "just ignore that one" (R100, closed) |
| after the seesaw | no long silence before the cord goes to the bowl (R92); the jug empty once poured (R60); Grace rises with her legs clear of the sofa (R16, R61); the doorways of his flat closed at their tops (R84); no flicker in his flat (R83) |

## 4.4 Known faults still open
Hairline dotted seams on a few wall and door edges on a desktop (C16, 4) · the vision's thin lines climb in steps (C16, 5) · the look between two keys (C22, 4) · the shot's hold that runs out at its limit (C16, 2, seen in this chapter's first cut and mended here, open in e4c5) · by his ear: the music.

## 4.5 The films, one by one
| film | verdict | what |
|---|---|---|
| open (blue hour) | **LEAVE** | every shot, all his by now; LIFT: the tube's and lamp's light on faces, focus from the row to Marcus, steps matched to the feet, Grace's face at the door |
| keepsake | **LIFT** | 18 s, Pho's face and the packet: a slow focus between them; the candle on him from below |
| cord | **LIFT** | Grace's whole release is a face film: the breath out, the crying, her phone buzzing and her eyes going to it and away (R101) |
| home | **LIFT** | 43 s without a voice: the flat baked, his own steps, the city's light. ADD one thing alive in it (rain on the glass, or a train far off) at its longest quiet |
| endings A to D, the call | **LIFT, ADD** | nobody else is in the room: light (screen, city), breath, blur; Pho's voice as recorded; ADD the shape in the black glass behind the phone, inside the seconds there are (4.6) |
| the barrier (all four) | **LIFT** | the gold ring as a real light on floor and hands; threads burning with their own light; R111's look kept |
| the dawn (all four) | **LIFT** | Pho's face at 819 px in daylight: the first shot his new lids and lips must hold |

## 4.6 The framing today
**What the pictures show** (build 199, each looked at):
- **The opening is the best-shot film of episode 5 after the finale's**: the row, the stair from above, the door, the black window that shows the room behind him. Right on both pages. LEAVE its lens; only the hand under it.
- **The packet, 5 to 11 s of the keepsake film, lies in a pool of light burnt to plain white** on both pages (at 6 s a third of a phone's picture is over 235 of 255): the most important object of the chapter has no edges and its cloth no shadow. `LIFT`: the candle and lamp brought down until the cloth's weave and the red thread read.
- **The two on the sofa**: 12 s and 12 s of one still picture (the cord, 7 to 33 s), Grace small under half a picture of wall, eyes about half way down; nothing in it moves but them. `LIFT`: a slow coming in on her through those seconds, the candles alive on her face.
- **Grandmaster Pho after it (45 to 52 s) sits at the foot of the frame**, eyes 60 % down on a phone, his chin on a desktop's lower bar.
- **The call is one dim picture in every ending**: his phone held up before the window (before a grey sofa in D) for 15 to 21 s, half-shut eyes round it, while Pho talks (A 9 to 24 s, B 27 to 48, C 24 to 42, D 18 to 36). His words carry it and the picture gives nothing. ADD inside it: the thing itself in the black glass behind the phone, a shape that was not there a line ago; the phone's light on his own hand's edge as it shakes.
- **After the ring, 9 to 15 s of the same two empty chairs** on the balcony (A 81 to 93, B 102 to 116): the calm is right; the sky could begin to change in it, so the dawn is seen to come.
- **The dawn's talk**: Pho dead centre, straight on, before a bare cream wall for some 34 s of each ending; a phone holds him well (eyes a third down), a desktop has him small in an empty room. The window's bars of first light belong on that wall and on the floor beside him; he a little aside of the middle.
- The eyelids that frame the night are his and stay.

By the numbers (three pages: a phone 390 x 844, a phone with its bars 384 x 650, a desktop; heads only):
- **open**: a phone: Pho speaks out of the picture at 21.3, 1.4 s (`ph51o1`) · a phone: Marcus speaks out of the picture at 35.1, 2.2 s (`mk51o2`) · a phone shows nobody where a desktop does: 34.4 to 36.6, 46.2 to 47.6 · a desktop shows nobody where a phone does: 9 to 10
- **keepsake**: a desktop: Pho speaks out of the picture at 0.8, 2.8 s (`ph51k1`)
- **cord**: a phone: Pho speaks out of the picture at 27.8, 5.4 s (`ph51c2`) · a desktop: Pho speaks out of the picture at 33.5, 4.4 s (`ph51c3`)
- nothing cut and nobody lost, by the numbers: home, endA, endB, endC, endD

## 4.7 The estimate
Side by side: Pho (with e5c2's); Grace and Marcus; his flat baked (night and dawn, shared); her room baked; lamps on people; the shared barrier and dawn as one piece; steps and breath; focus and grade; the table of the check (18 films' worth of people). **8 to 10 hours; credits: a few hundred for one added sound. Risk: MEDIUM to HIGH**: more corrections of his per second of film than any other, and the heaviest room.


---

# 5 · e4c5 · The House With Nine Prai (S1·14 and S1·15)

**In one line:** his Final Fantasy fight and the Naga's film are the most worked minutes in the whole game (R1 to R189): they get light, faces and focus round them and nothing in them moves. The other eight films (the walk, the devotee, the preparation, the bag, the collector and his four endings) are quieter, older and gain a lot.

## 5.1 The facts
- `src/chapters/e4/e4c5.js`, 18,650 lines, the longest file in the game, GENERATED by `masters/v28.0/assemble.py` from `masters/v28.0/parts` (the fight's stage 329 KB, its rules 125 KB, its films 359 KB). Tracker V28.0-E4C5-BUILD, plan -PLAN (§0 R1 to R189), -DEBUG. 187 voiced lines, 655 s, Grandmaster Pho 111 of them; 142.4 MB.
| film | s | shots | middle shot s | longest s | dead still, s | lens (degrees, a phone) | talk s | longest without a voice | faces in it on a phone (share of the picture's height at the most, seconds) |
|---|---|---|---|---|---|---|---|---|---|
| open | 33 | 4 | 9.4 | 11.0 | 0 shots, 0 | 26 to 68 | 22 | 7.8 at 20 | e4ton 34% 13 s, p5jun 33% 13 s, p5pho 24% 14 s, p5koh 2% 4 s |
| devotee | 56 | 5 | 4.6 | 34.4 | 0 shots, 0 | 37 to 66 | 34 | 10.3 at 0 | p5koh 26% 42 s, p5pho 26% 14 s |
| prepare | 51 | 7 | 7.8 | 14.0 | 0 shots, 0 | 46 to 62 | 15 | 12.3 at 27 | p5zavier 47% 7 s, p5pho 27% 21 s, p5praihide 15% 26 s, p5praicome 14% 14 s, p5praiheavy 14% 20 s, e4ton 11% 32 s |
| together | 37 | 13 | 2.0 | 11.4 | 0 shots, 0 | 44 to 78 | 7 | 14.0 at 0 | p5zavier 29% 17 s, e4ton 18% 10 s, p5koh 15% 10 s, p5pho 14% 20 s, p5praihide 11% 13 s, p5praiheavy 5% 7 s |
| bagtied | 91 | 12 | 3.6 | 29.8 | 0 shots, 0 | 40 to 72 | 55 | 21.4 at 0 | e4ton 40% 21 s, p5zavier 27% 1 s, p5jun 13% 12 s, p5pho 12% 67 s, p5koh 12% 26 s |
| collector | 24 | 3 | 4.4 | 17.4 | 0 shots, 0 | 40 to 62 | 14 | 7.1 at 0 | p5collector 32% 14 s, pho 8% 4 s |
| endA | 54 | 7 | 5.6 | 19.6 | 0 shots, 0 | 34 to 52 | 30 | 17.0 at 4 | p5collector 29% 12 s, pho 14% 24 s |
| endB | 58 | 7 | 5.6 | 17.2 | 0 shots, 0 | 34 to 52 | 32 | 17.7 at 14 | p5collector 31% 12 s, pho 13% 20 s |
| endC | 50 | 6 | 11.0 | 15.2 | 0 shots, 0 | 34 to 52 | 22 | 17.0 at 17 | p5collector 29% 8 s, pho 16% 17 s |
| endD | 50 | 5 | 9.0 | 20.8 | 0 shots, 0 | 34 to 52 | 28 | 16.7 at 19 | p5collector 29% 12 s, pho 14% 20 s |
| **all** | **504** | | | | | | | | |
| who | whose body | file: near / full triangles, bones, takes | says (lines, seconds; in films) | face readable in films, s (talking), largest on a phone, px | what the face needs |
|---|---|---|---|---|---|
| Grandmaster Pho | a copy of HIS model with finger bones | `p5pho`: 168,029 / 168,029, 251 bones, 19 takes | 111, 381 s; 18 | 135 (66), 670 | once for all five |
| Master Zavier (in the fight and `together`) | made here (Meshy, his way) | `p5zavier`: 41,418 / 312,614, 66 bones, 6 takes | nothing | 10 (0), 567 | the finale's face is a different body (p55zavh): his own picks for that face laid on this one, or that body here |
| Mr Koh | made here (Meshy, his way) | `p5koh`: 41,426 / 312,941, 66 bones, 5 takes | 8, 37 s; 7 | 66 (34), 484 | his lips closed first, his height set right: about an hour |
| the collector | made here (Meshy, his way) | `p5collector`: 314,540 / 314,540, 26 bones, 4 takes | 18, 62 s; 13 | 58 (41), 587 | the painted glint covered |
| Ton | made here (Meshy, his way) | `e4ton`: 41,462 / 313,088, 66 bones, 6 takes | 10, 26 s; 2 | 38 (11), 671 | his face is in the file's second piece; a smile's eyes set by hand |
| Jun | made here (Meshy, his way) | `p5jun`: 41,604 / 298,380, 66 bones, 5 takes | 6, 22 s; 2 | 15 (10), 639 | recipe takes it as it stands |
| the nine Prai | made here (Meshy, his way) | `p5praicome`: 16,714 / the same, 24 bones, 7 takes | nothing | 7 (0), 296 | a jaw at most |
- **Places:** the estate at dusk (crane shot, playground, road, east block), the lift car, the walkway, Mr Koh's court by dusk and night, his living room, the collector's shop by day (altar, table, the twenty-one amulets). Four hours of the day (`DUSK, EVENING, NIGHT, DAY`). Painted light; the collector's living room lost its two standing lamps at his word (R42).
- **Sound:** nineteen cues and a score built as it is played; steps cued by hand (`u5step1/2`, `u5phostep`); the richest effects of the nine.
- **Games:** the hunt by smell and sight; THE FIGHT, a party battle in third person (switch Pho and Zavier; BIND, FIRE, BAG, shockwave, TOGETHER); the collector's table.
- **Its own HUD:** the party tiles with painted portraits, the skill buttons, prompts, the arrow over the one played, the cut-in.
- **Cost on a phone:** 372,000 to 731,000 triangles in the hunt, 804,000 in the fight with 125 draws, against his aim of 900,000 (tracker line 447): **the fight has no room for one more full body.**

## 5.2 Beside the finale, item by item
| the finale has | here | the work |
|---|---|---|
| faces, eyes, lips | none. 329 s readable: Pho 135 (66 talking), Koh 66, the collector 58 (587 px), Ton 38, Jun 15, Zavier 10 | the collector and Mr Koh first: they are the two scenes that are only people talking. In the fight: Pho's and Zavier's eyes and jaw in the cut-in and the `together` prologue; nothing during play |
| bodies | his R25, R76, R79, R160 ended the clashes: each stand is a measured place | breath and the listener only; no stand moves |
| walks | R34 his run; steps cued | read left against right; steps on the prints |
| eased poses | heads eased over the Naga (R143, R175), looks between two targets eased | `blendOf` only where a jump is measured |
| operator's lens | the fight's boom raised twice (R102, R110), the Naga film directed as ONE move (R163, R164, R169 to R173) | LEAVE all of it. The talk scenes: faces by the eyes, small life |
| focus | none | the collector's table (hands, amulets, his face), the bag being tied, the devotee's talk. NEVER in the fight |
| motion blur | slow motion at each pierce (R122) | the finale's blur on the pierces only if judges prefer it |
| light on people | none | the court's two wall lamps and the powers' own light on the two men and the Prai (fire, violet, gold); the shop's window by day |
| baked rooms | none | the collector's shop, Mr Koh's living room; the court stays open air |
| colour | none | dusk to night: a grade that keeps the Naga's film as bright as he asked (R146) |

## 5.3 HIS PICKS (KEEP), by moment
| moment | his words, and where (V28 plan §0) |
|---|---|
| the lift and walkway | "then a pungent smell hit me", the estate below built up (R105); no fake details behind windows (R108); he steps out a breath late, Ton's staff clear of Pho (R159) |
| Zavier's body in the fight | the FIRST model, made from his own photograph (R5, R9, R10): never another here |
| the fight | tag team, third person (R3); switch as a party list with painted portraits, no black behind (R49, R50, R53 to R56, R59); area half as big again (R37); the lens "slightly higher" twice (R102, R103, R110); bigger powers (R34, R38, R61); real flames round the Prai (R43 to R45); smell by itself (R62); bag from anywhere (R71); prompts that glow (R72); the cage breaks like glass (R74); the arrow (R60, R80, R84 to R86); harder (R82); icons like World of Warcraft's (R117); TOGETHER in the middle, skewed edges, painted picture (R68, R107, R118) |
| the Naga | blue, head from his file cut at his line, body one colour (R47, R51, R52, R57, R58); round, not boxy (R69); its cry, its eyes (R70); staged places (R64); pierces that shake and slow (R63, R122); both men hold the stick (R129), arms straight (R139, R142), no finger in the wood (R134 to R140); the glow, swirls, rumble (R141, R149, R158, R178, R183); its burst out of the stick (R179, R180); bright (R146); the word small, a little longer (R125 to R127, R144, R181); heads turning naturally (R143, R175); no chant in it, no temple sounds, the music never cut (R165 to R168, R177, R182); the bars' timing (R188, R189); "the naga protects us. It always has" (R151) |
| before and after the fight | the violet in place of a flat fade (R161, R184) |
| the bag | his teacher drawing them in unblocked by the customer (R78); "What will I hear?" with hands down, clear of Ton (R79, R160) |
| the table | the amulets in order (R89), red and green smoke in Spirit Vision (R90, R92), a wide area to press on a desktop (R186), Pho without the bloom (R123); ending A's box clear of the amulets (R109) |
| the cut-in | the two pictures after TOGETHER stay a little longer (R128), right on a desktop too (R185) |
| the Naga's start | his five of the eight ideas (R157: the near silence and the boom, the ring of water and light, the wind, the carved eyes lighting, the split second of slow motion), its timing eased after "very rushed" (R162), the rumble subtle (R152) |
| the fight's words | short, his own shape of them, one version for a phone and one for a desktop (R66, R67, R112), large enough on the buttons (R120); the two talking as the cage breaks (R111) |
| the yard | bigger, room at the end (R46); the Naga stick sits in Ton's hands (R65) |
| the last rite | no peacock fan in Pho's hand (R88) |
| Pho | the grip (R28, R36, R39), no brown bits (R28), "bind" said right (R106) |

## 5.4 Known faults still open
A shot's hold that widens only where a wall stops it, so a held point may stand under the film's bars (C16, 2: unmeasured; section 5.6 reads it) · the front door's leaf through a wall piece and a person in `devotee` (DEBUG F5, open) and Ton at the gate's line (F6) · Pho's right hand open and straight in his walk and casts, his scan's own (put to him) · the look between two keys · the vision's thin lines (C16, 5) · the vision's bed under the films' score, a mix choice (V11).

## 5.5 The films, one by one
| film | verdict | what |
|---|---|---|
| open | **LEAVE** | the crane, the lift, the hit (R105, R159). LIFT: the lift's light with a dark side on three men's faces, Ton's lips, wind in the clothes |
| devotee | **LIFT, ADD** | ADD after "I check: nobody": one knock, far inside the house, that only the student turns to. The scene tells of the house's fear and never lets us hear it. Mr Koh is the scene: his tired face, his talk; the three lamps on him, the fourth's flicker as light; focus to his hand on his chest |
| prepare | **LIFT** | the court's lamps on the four; Pho's face as he goes (lids falling); LEAVE the violet (R161) |
| together (the Naga) | **LEAVE** | some sixty of his messages are in its 37 seconds. Only what cannot be seen as a change of design: faces of the two men in the prologue, the powers' light on them |
| bagtied | **LIFT** | 92 s, the longest talk of the chapter: faces, a slow focus, the lamps' last flare on people |
| collector | **LIFT** | his smile and his doubt at 587 px: the best face of episode 4 made here |
| endA to endD | **LIFT** | the rite is shared: the smoke's light on the table and on faces, the collector's four different faces (he laughs, he counts, he bargains, he listens). LEAVE A's box (R109) |

## 5.6 The framing today
**What the pictures show** (build 199, each looked at):
- **The Naga's film and the lift are the best-framed minutes of episode 4**: near, off the middle, one thing at a time, right on both pages. LEAVE.
- **The bag, 31 to 56 s: twenty-five seconds of Grandmaster Pho's BACK** while he answers Mr Koh ("Both can be true." "Mend what you can with the people you quarrelled with." "... see a doctor."), the chapter's own teaching; Koh, whose life it is about, is half a face behind his shoulder on a phone. ADD, inside those seconds: Pho's face for the first and the last of the three, Koh's for what the second does to him. Then 56 to 85 s, one still picture of Pho straight on before a grey lift door, through "You smelled it. They did not." and "Your nose is open."
- **The devotee, 24 to 43 s**: Koh alone in the lower half of a phone, half the picture blank wall above him (eyes 52 to 57 % down); a desktop has the room, the lamp and Pho's shoulder and is much better. `LIFT`: the lens down to him on a phone, his lamp in it.
- **The collector's shop is a white box.** In all four endings Pho sits low under the underside of a shelf, eyes about 57 % down, half the picture a blank wall; the collector the same, a passport against plaster (A 21 to 42 s, B 12 and 33, C 12 to 15 and 36, D 3 to 18 and 36). This room gains most from real light in the whole of episode 4: day through a window he has already, the frame's shadow on that wall, one dark side on two faces. His word stands: no standing lamps (R42).
- **The collector's opening, 5 to 14 s: hands and knees without a head**, twice, while he talks (on a desktop his chin; on a phone nothing). `LIFT`: the lens comes to his face a line sooner.
- "Prepare", 12 to 18 s: Pho gives his order from off a phone's picture (a desktop has his shoulder); 3 to 8 s the heads over the stick are cut on purpose, the stick is the subject.
- Ton at 24 to 30 s (the bag) is a passport on grey: his unease wants a side and a shadow.

By the numbers (three pages: a phone 390 x 844, a phone with its bars 384 x 650, a desktop; heads only):
- **prepare**: a phone: Ton's face cut at the eyes or below them 4.4 to 8 · a phone: Koh's face cut at the eyes or below them 3.6 to 5.4 · a phone: Jun's face cut at the eyes or below them 15.2 to 18.4 · a phone: the Prai who comes's face cut at the eyes or below them 25 to 28.8 · a phone: the Prai who sits on him's face cut at the eyes or below them 37 to 38, 39 to 42.8 · a phone: the Prai who hides's face cut at the eyes or below them 39.4 to 42.8 · a phone: Pho speaks out of the picture at 12, 4.6 s (`ph5p1`) · a desktop: Koh's face cut at the eyes or below them 19.2 to 20 · a phone shows nobody where a desktop does: 3.6 to 6.8
- **together**: a phone: Zavier's face cut at the eyes or below them 8.8 to 9.6 · a phone: Pho speaks out of the picture at 14, 3.3 s (`ph5c2`) · a desktop: Pho speaks out of the picture at 14, 3.3 s (`ph5c2`)
- **bagtied**: a phone: Jun's face cut at the eyes or below them 56 to 63.4, 66 to 75, 84.2 to 85.2 · a phone: Pho's face cut at the eyes or below them 79.6 to 83.8 · a phone shows nobody where a desktop does: 0.4 to 1.4
- **collector**: a phone: the collector's face cut at the eyes or below them 0 to 2.8
- **endA**: a phone: Pho's face cut at the eyes or below them 49 to 50.2
- **endB**: a desktop: the collector speaks out of the picture at 8.3, 2.4 s (`co5B3`)
- **endC**: a phone: Pho's face cut at the eyes or below them 44.8 to 46
- **endD**: a phone: Pho's face cut at the eyes or below them 44.2 to 45.6
- nothing cut and nobody lost, by the numbers: open, devotee

## 5.7 The estimate
Side by side: Pho's face file on `p5pho`; Koh (an hour), collector, Ton, Jun; Zavier's fighter; the shop and the living room baked; lamps and powers on people; focus and grade for eight films; the check's table (the largest: the fight's film counted, the fight not); the measured faults. **9 to 11 hours; no credits. Risk: HIGH in the fight** (so the fight is only lit, and only if its frame time does not rise), **LOW in the talk scenes**, which should go first.


---

# 6 · e4c4 · The Woman Who Rose From Her Wheelchair (S1·13)

**In one line:** the chapter where the smallest mending gives the largest gain. One flat, five people, 343 s of film, faces at half a metre, and those faces have been drawn from their lighter bodies in every film since the day it went live.

## 6.1 The facts
- `src/chapters/e4/e4c4.js`, 9,068 lines, GENERATED by `masters/v27.0/assemble.py` from `masters/v27.0/parts` (b_flat, c_story, c_scast, c_ufilm, c_phofleck). Tracker V27.0-E4C4-BUILD, -PLAN (§0 and its table R1 to R146). 80 voiced lines, 365 s; 88.2 MB.
| film | s | shots | middle shot s | longest s | dead still, s | lens (degrees, a phone) | talk s | longest without a voice | faces in it on a phone (share of the picture's height at the most, seconds) |
|---|---|---|---|---|---|---|---|---|---|
| open | 35 | 3 | 9.4 | 21.6 | 0 shots, 0 | 50 to 62 | 14 | 9.8 at 25 | p4ravi 22% 10 s, p4amma 22% 12 s, p4oppress 20% 12 s, p4mala 13% 7 s, pho 8% 10 s, p4wander 2% 2 s |
| trance | 18 | 1 | 17.8 | 17.8 | 0 shots, 0 | 46 to 46 | 4 | 5.9 at 7 | p4mala 32% 5 s, p4amma 27% 9 s, p4oppress 25% 4 s, p4ravi 24% 2 s, pho 12% 3 s |
| lost | 7 | 1 | 7.0 | 7.0 | 0 shots, 0 | 60 to 60 | 1 | 3.4 at 4 | p4amma 19% 7 s, p4oppress 18% 7 s, p4wander 16% 23 s |
| endA | 67 | 4 | 21.2 | 34.6 | 0 shots, 0 | 50 to 72 | 47 | 4.5 at 53 | p4ravi 76% 10 s, p4amma 20% 37 s, p4mala 15% 32 s, pho 13% 38 s, p4oppress 11% 5 s, p4appa 8% 7 s |
| endB | 69 | 4 | 21.4 | 36.6 | 0 shots, 0 | 50 to 72 | 49 | 4.5 at 55 | p4oppress 29% 6 s, p4ravi 26% 9 s, p4amma 21% 28 s, p4mala 15% 11 s, pho 10% 47 s, p4appa 8% 8 s |
| endC | 71 | 5 | 10.0 | 29.4 | 0 shots, 0 | 46 to 72 | 50 | 5.0 at 10 | p4ravi 37% 25 s, p4amma 20% 36 s, p4oppress 15% 1 s, p4mala 15% 23 s, pho 11% 36 s, p4appa 8% 8 s |
| endD | 76 | 5 | 15.8 | 27.6 | 1 shots, 16 | 46 to 72 | 52 | 7.4 at 8 | p4ravi 38% 12 s, p4amma 32% 36 s, p4oppress 22% 1 s, p4mala 21% 10 s, pho 15% 39 s, p4appa 8% 8 s |
| **all** | **343** | | | | | | | | |
| who | whose body | file: near / full triangles, bones, takes | says (lines, seconds; in films) | face readable in films, s (talking), largest on a phone, px | what the face needs |
|---|---|---|---|---|---|
| Grandmaster Pho | HIS OWN model, never altered | `pho`: 168,029 / 168,029, 231 bones, 19 takes | 33, 188 s; 8 | 160 (78), 366 | once for all five |
| Amma | made here (Meshy, his way) | `p4amma`: 41,442 / 309,822, 70 bones, 7 takes | 4, 5 s; 3 | 96 (2), 562 | her eyes (one clouded) set by hand; HER FULL BODY DRAWN FIRST |
| Mala | made here (Meshy, his way) | `p4mala`: 41,565 / 310,759, 66 bones, 8 takes | 11, 47 s; 8 | 82 (19), 585 | recipe takes it as it stands; HER FULL BODY DRAWN FIRST |
| Ravi | made here (Meshy, his way) | `p4ravi`: 41,611 / 310,487, 66 bones, 8 takes | 10, 35 s; 7 | 14 (4), 725 | the moustache rides on the lip; HIS FULL BODY DRAWN FIRST |
| Appa, a spirit | made here (Meshy, his way) | `p4appa`: 31,096 / the same, 66 bones, 2 takes | nothing | 30 (0), 158 | light body, seen at 158 px: none |
| the spirit on Amma's back | made here (Meshy, his way) | `p4oppress`: 30,975 / the same, 66 bones, 5 takes | nothing | 8 (0), 497 | a jaw: 497 px in ending B |
| the wanderers and the large one | made here (Meshy, his way) | `p4wander`: 15,799 / the same, 66 bones, 2 takes | nothing | none | none |
- **Places:** the estate at night from the corridor (the blocks round it and a newer estate's taller ones, trees, cars, moonlit cloud), the lift lobby and corridor, the flat (one fluorescent tube, a fan, her altar's lamp and bulbs, the kitchen). Three looks: `FLAT, DARK, ESTATE`. Painted light; the tube flickers as a whole-picture dip.
- **Sound:** steps on tile by hand, sandals, gate; the vision's bed, music and heart; five music cues; the strain's layers.
- **Games:** the history (five things to look at, listen to); SPIRIT VISION first given, with its strain ring; HOLD THE ROOM, the holy water flicked at green spirits; Luang Phor Phiboon's amulet and the golden water.
- **Cost:** 41,000-triangle bodies in films today; full ones are 310,000 each and already loaded.

## 6.2 Beside the finale, item by item
| the finale has | here | the work |
|---|---|---|
| a person drawn whole when near | **NOT IN FILMS** (OPEN-ITEMS G) | one call of `peopleLevels` in the films, as every later chapter has: FIRST, alone, live the same hour |
| faces, eyes, lips | none. 390 s readable, the second most of the nine: Pho 160, Amma 96 (2 talking: she is all silence), Mala 82, Appa 30, Ravi 14 | Amma's face IS the chapter: far away, then hers again as she opens her eyes. Eyes set by hand once (one is clouded: keep it). Mala, Ravi by the recipe |
| bodies | Pho's standing pose worked through six asks (R42, R64, R76, R88, R92, R93): closed | breath; Amma's stillness before and after |
| walks, eased poses | R66 to R68, R78, R79, R82, R86, R87, R106: every head and hand he named mended | the rule only where the check finds a jump |
| operator's lens | his eyes in one room | small life; Amma's face on the upper third in her chair |
| focus, motion blur | the strain smears | focus in the trance and the four rises; blur on "Go!" |
| light on people | none | **the best light change of the nine is waiting, and the one most needed (6.6):** the altar's warm lamp on her in the dark, the vision's colours, and the white of the release on five faces |
| baked rooms | none | the flat (tube on, tube off), the corridor |
| colour | none | the vision's negative stays his; the flat's own green-white kept, the altar warm |
| quick moments | the fight answers (R60, R81, R108) | LEAVE |
| music | R110: no silent stretch in the great moment | measured on a phone's band for the first time |

## 6.3 HIS PICKS (KEEP), by moment (V27 plan §0 and its table)
| moment | his words |
|---|---|
| the whole | an HDB flat in Singapore, she speaks English (R1, R2); horror and thrill back (R4) |
| the opening | never draggy, the blocks not basic, the corridor better (R36, R48, R103); no stutter in the pan (R51); no block cutting in and out, no slanted block (R103, R111); Ravi's "come in" reached smoothly (R104) |
| Spirit Vision | his whole design (R6 to R11, R15): a black and white negative, only the spirits coloured; the heart; the tracing wave, bluer, wider, slower (R61, R105); its button's pulse (R21, R47); his teacher's words when to open and close (R95 to R101, R128, R129) |
| the fight | her health bar, she screams once at each (R16 to R18); the spray (R31, R140), no hands or bowl in view (R54); no refill (R141, R133: the reload gone); fast ones (R44); lost, it begins again at the fight (R139, R144); the climax seen whole (R130, R131) |
| the amulet | Luang Phor Phiboon in full 3D, floating, its own effect (R24 to R28, R32, R39, R40); the Castlevania gathering in gold (R114 to R126); its merge, halo, wave (R84, R108, R109); every flick then clears all (R26, R29); golden yellow (R85) |
| who is there | her family, her, Pho and the player, nobody else (R3); Ravi speaks from a spot clear of everything (R45); no door opens onto nothing (R52) |
| the fight, more | the green ones moan and snarl from where they are (R34), her children cry out as she is reached (R23), his teacher calls him back into the vision (R20) and says why they come for her (R142); the bowl gold in the vision (R62), on the red chair (R53); water may fall on her altar (R134); his own objective line (R135) |
| the gold | the gold edge over the red one whatever his sanity (R41); no red edge in any film (R102); the amulet's gathering brighter, every line glowing, its spirals a little slower (R83, R107, R113) |
| the photograph | opens large with a close button (R50) |
| the endings | the family amazed (R55); vision open or shut on the right beat (R59, R65); B told plainly: water, wailing, "go away, now!", the gold burst (R67, R112); A Mala's cry natural (R66); D Mala alive (R68); "Keep seeing her doctors" with no head spin (R78, R106); hands clear of the altar (R46, R79); nobody in front of Pho (R80) |
| Pho | "Puu" (R49); shoulders, knees, robe (R42 to R43, R76, R77, R88, R92, R93): DONE, never again |

## 6.4 Known faults still open
**G, the lighter bodies in films** (above) · her altar drawn as a purple box on a desktop was fixed at R146/R187: check it stays · a thin blue line across Pho in ending C's last shot, seen once after a seek, never confirmed in a live play (OPEN-ITEMS D) · the vision's thin lines climb (C16, 5) · by his ear: voices, music.

## 6.5 The films, one by one
| film | verdict | what |
|---|---|---|
| open | **LEAVE** | the estate, the pan, the gate (R36 to R111). LIFT: the lift's and tube's light on Pho and Ravi, Ravi's lips; Amma turning to look at him: her eyes, whole body |
| trance | **LIFT, the best 18 seconds to work on in episode 4** | her eyes opening wide, the tremor, the goddess's blue from below as light on her face; Mala knowing |
| lost (the fight lost) | **LEAVE** | seven seconds that do their work |
| endA | **LIFT** | five faces in a struggle; his grip as he staged it |
| endB | **LEAVE** | R112's telling; LIFT: the heads into the picture over him on the floor (6.6); light of the burst on the room and people, faces |
| endC | **LIFT** | the quietest: Ravi's hand, her eyes opening on him; the lens as he re-staged it |
| endD | **LIFT** | Pho's one word and Ravi's face changing |
| the close (all four) | **LIFT, ADD** | ADD two seconds of the empty wheelchair, her shawl over its arm, the lamp's light on it (the title's own picture; I looked: no shot of any ending holds it). Her first steps: feet, floor, breath. The altar's lamp on her as she lights the second wick is a picture the baked light makes by itself |

## 6.6 The framing today
**What the pictures show** (build 199, each looked at):
- **TWO EXPOSURES IN ONE ROOM.** Once the tube has died, all four endings play in the dark, and Grandmaster Pho, unlit as he chose, stands in it like a white cut-out while the family is almost black: ending D's picture of Amma (18 to 27 s) has a middle brightness of 22 of 255, Pho's straight after it 52 with his robe at 197. Her face, which the chapter is about, can hardly be read on a phone in A (12 to 21 s), C (18 to 27) and D. He is not touched. **The family is brought up to him**: the altar's lamp, warm and low, on Amma, Mala and Ravi, a dark side left to each; the corridor's white through the grille behind. This one change betters every ending more than all the rest together.
- **Ending B, 21 to 36 s, a desktop**: the lens lies on the floor where the burst threw him (right), but Amma's and Ravi's heads are over the top bar and Mala's too: three bodies without heads round a small Pho, 15 seconds. `LIFT`: a wider or lower lens that takes their faces bending over him, which is what a man on the floor would see.
- **Ending C, 38 to 46 s and A 36 to 40, a phone**: Pho cut down the middle at the frame's left, nobody else; the picture's middle is an empty floor (the pale figure going to the door is seen only in the vision).
- **The line the chapter is built to is said by nobody we can see.** Ravi's "Amma... you're standing. After all these years!" is off a phone's picture in all four endings (a desktop has his face in B, his back in A and C, nothing in D), and Mala's "Amma, you're on your feet!" off it in B and D. `LIFT` or `ADD`: the son's face on his own line, once in each.
- The opening, 29 to 34 s: Amma's first close picture is right; Mala's body (and on a desktop Pho's) stands headless beside it, half the frame. A step in and down.
- Ending C, 0 to 5 s is Ravi's face in the vision's negative: strong, his. The trance's Mala in the dark (3 to 6 s) reads as a shape only: same lamp.
- Pho straight on through his last talk in each (A 24 to 33, C 30 to 36, D 30 to 42 s), dead centre before a wall and a clock.
- **No picture in any ending shows the empty wheelchair**: its handle crosses a corner (B 15 to 45 s). The ADD of 6.5 stands.

By the numbers (three pages: a phone 390 x 844, a phone with its bars 384 x 650, a desktop; heads only):
- **open**: a phone: Mala's face cut at the eyes or below them 29 to 33.8 · a desktop: Mala's face cut at the eyes or below them 28.6 to 31.8
- **trance**: a phone: the spirit on her back's face cut at the eyes or below them 8 to 9.2 · a desktop: Mala's face cut at the eyes or below them 7.8 to 9.2; at the brow or the side 9.4 to 11 · a desktop: Amma's face cut at the eyes or below them 12.2 to 13
- **lost**: a desktop: Pho's face cut at the eyes or below them 0.2 to 1.8
- **endA**: a phone: Pho's face cut at the eyes or below them 34.6 to 36.2 · a phone: Mala's face cut at the eyes or below them 44 to 45.6, 56.2 to 57 · a phone: Ravi speaks out of the picture at 0.3, 2.5 s (`rv4A1`) · a phone: Ravi speaks out of the picture at 18.1, 4.6 s (`rv4R1`) · a desktop: her husband's face cut at the eyes or below them 9.6 to 11.4 · a desktop: Amma's face cut at the eyes or below them 35.8 to 41.4 · a desktop: Ravi speaks out of the picture at 0.3, 2.5 s (`rv4A1`)
- **endB**: a phone: Amma's face cut at the eyes or below them 17.4 to 20.2 · a phone: Mala's face cut at the eyes or below them 46.2 to 47.8, 58.4 to 59.2 · a phone: Pho's face cut at the eyes or below them 14 to 15.2, 36.6 to 39.2 · a phone: Mala speaks out of the picture at 0.3, 1.6 s (`ml4B1`) · a phone: Mala speaks out of the picture at 5.8, 1 s (`ml4B2`) · a phone: Mala speaks out of the picture at 12.7, 3.5 s (`ml4R1`) · a phone: Ravi speaks out of the picture at 16.6, 4.6 s (`rv4R1`) · a desktop: Amma's face cut at the eyes or below them 21.8 to 36.4, 38 to 43.6; at the brow or the side 20.8 to 21.6 · a desktop: Mala speaks out of the picture at 0.3, 1.6 s (`ml4B1`) · a desktop: Mala speaks out of the picture at 21.4, 1.4 s (`ml4B3`)
- **endC**: a phone: Mala's face cut at the eyes or below them 7.8 to 15.6, 48.2 to 49.8 · a phone: Pho's face cut at the eyes or below them 38.8 to 40.8 · a phone: Ravi speaks out of the picture at 20, 4.6 s (`rv4R1`) · a desktop: Amma's face cut at the eyes or below them 29.4 to 38.6, 40.2 to 45.8 · a desktop: Mala's face cut at the eyes or below them 31 to 38.6
- **endD**: a phone: Mala's face cut at the eyes or below them 24.6 to 26.4, 53 to 54.6, 65.2 to 66 · a phone: Pho's face cut at the eyes or below them 43.4 to 45.8 · a phone: Mala speaks out of the picture at 23.1, 3.5 s (`ml4R1`) · a desktop: Amma's face cut at the eyes or below them 44.8 to 50.4 · a desktop: Mala's face cut at the eyes or below them 6.6 to 13.4 · a desktop: Pho's face cut at the eyes or below them 17 to 18, 19 to 22.6 · a desktop: Ravi speaks out of the picture at 18.2, 4.6 s (`rv4R1`)

## 6.7 The estimate
First, alone, half an hour: the bodies. Then side by side: Amma; Mala and Ravi (with e5c4's); Pho; the baked flat; lamps on people; focus and grade; the check's table. **6 to 7 hours; no credits. Risk: LOW** (one flat, one hour of story, his rulings all about bodies that are not touched).


---

# 7 · e4c3 · I Finally Found My Answers (S1·12)

**In one line:** "the most important chapter in the game": sixty people on a ground built from his own photographs, then one old man on a dais for seven minutes of face. The ground wants depth and life; the hall wants Pho's face more than anything else in this survey.

## 7.1 The facts
- `src/chapters/e4/e4c3.js`, 9,582 lines, GENERATED by `masters/v26.0/assemble.py` from `masters/v26.0/parts`. Trackers V26.0-E4C3-BUILD and V26.18-E4C3-HALL, plan V26.0-E4C3-PLAN (§0, §1.1 his photographs). 95 voiced lines, 440 s; 217.3 MB, **the largest download of the nine**.
| film | s | shots | middle shot s | longest s | dead still, s | lens (degrees, a phone) | talk s | longest without a voice | faces in it on a phone (share of the picture's height at the most, seconds) |
|---|---|---|---|---|---|---|---|---|---|
| open | 55 | 4 | 14.0 | 36.0 | 0 shots, 0 | 46 to 74 | 32 | 8.7 at 35 | e4ton 8% 9 s, e4devf 1% 8 s |
| festival | 47 | 7 | 6.2 | 13.4 | 1 shots, 3 | 27 to 74 | 28 | 7.6 at 23 | e4hermita 12% 6 s, e4deva 12% 8 s, e4hermitb 12% 15 s, e4devc 10% 13 s, pho 8% 15 s, e4red 8% 6 s |
| between | 20 | 6 | 4.0 | 4.6 | 0 shots, 0 | 48 to 74 | 4 | 14.5 at 3 | e4ton 8% 5 s, e4hermitb 3% 4 s, e4red 3% 4 s, e4hermita 2% 4 s, e4white 2% 4 s, pho 2% 4 s |
| tell | 31 | 1 | 31.4 | 31.4 | 0 shots, 0 | 46 to 46 | 24 | 2.1 at 29 | nobody |
| answers | 48 | 2 | 38.6 | 38.6 | 0 shots, 0 | 20 to 54 | 40 | 2.2 at 46 | nobody |
| endA | 105 | 5 | 16.0 | 40.8 | 0 shots, 0 | 44 to 60 | 63 | 12.5 at 65 | pho 18% 75 s, e4bench 13% 3 s, e4ton 11% 4 s, e4devc 10% 3 s, e4devb 7% 10 s, e4deve 6% 8 s |
| endB | 124 | 7 | 10.4 | 40.8 | 1 shots, 8 | 42 to 60 | 76 | 12.5 at 83 | pho 19% 98 s, e4bench 12% 4 s, e4devh 4% 8 s |
| endC | 113 | 4 | 40.8 | 55.0 | 0 shots, 0 | 44 to 60 | 69 | 12.6 at 72 | pho 18% 88 s, e4bench 17% 2 s, e4devc 6% 10 s, e4deve 5% 9 s, e4devb 5% 10 s, e4devh 4% 9 s |
| endD | 135 | 7 | 17.6 | 40.8 | 0 shots, 0 | 44 to 62 | 80 | 12.5 at 95 | pho 18% 108 s, e4bench 13% 12 s |
| **all** | **678** | | | | | | | | |
| who | whose body | file: near / full triangles, bones, takes | says (lines, seconds; in films) | face readable in films, s (talking), largest on a phone, px | what the face needs |
|---|---|---|---|---|---|
| Grandmaster Pho | HIS OWN model, never altered | `pho`: 168,029 / 168,029, 231 bones, 19 takes | 30, 126 s; 20 | 423 (132), 524 | once for all five; 423 s, the most of any face in any chapter |
| Ton | made here (Meshy, his way) | `e4ton`: 41,462 / 313,088, 66 bones, 6 takes | 11, 38 s; 3 | 17 (4), 210 | as in e4c5: once for both |
| the woman at Pho's bench | made here (Meshy, his way) | `e4bench`: 41,608 / 310,742, 66 bones, 5 takes | 2, 9 s; 1 | none | recipe takes it; 1 s readable: last |
| the Wai Kru's people (eight devotees, two dancers, two children, two monks, two hermits, two seated masters) | made here (Meshy, his way) | `e4deva`: 24,851 / 312,173, 66 bones, 4 takes | nothing | 13 (0), 226 | a blink at most, on the near ones |
| his monk | HIS OWN model, never altered | `monkshop`: 50,181 / the same, 28 bones, 5 takes | nothing | none | none |
- **Places:** the Wai Kru's ground (tents in green and gold, the pole, banners in six colours, the marigold wheel, tables, the shed), night, dawn, afternoon; THE MAIN HALL inside (altars, columns, lamps, glass blocks) for the morning and everything after; his dark counter for the opening. Seventeen looks, the most of any chapter. All painted.
- **Sound:** thirteen cues, his pick for the main music (`festmus2-b`), the hall's theme C until his letter; seven beds mixed by where he stands; the chant captioned.
- **Games:** the bai sri carried and raised, the homage, the pull on his hands, FILL TO THE GOLD MARK (his pick), the breath.
- **Cost on a phone:** 878,000 triangles a frame at most (tracker line 430); a higher pixel budget at his word.

## 7.2 Beside the finale, item by item
| the finale has | here | the work |
|---|---|---|
| faces, eyes, lips | none. 453 s readable, 423 of them Pho's (132 talking): **more than any face in any chapter** | Pho by his word, "as delivered": lids, lips, eyes that rest on the one before him. Then Ton (15 s). The crowd: a blink on the dozen nearest the lens, no more |
| bodies | sixty people swayed, dealt, posed at his notes (heads turning less, slower; shoulders down) | Pho's breath made of his own takes; the crowd as it is |
| walks | the dancers cross and come back (his ask) | steps on the hall's tiles and the mats; the grass steps he asked for stay |
| eased poses | his passes on the hermits, the taper woman | nothing for them; the rule for Ton |
| operator's lens | "rotate between different camera panning, angles" while someone talks long (13 Nov): built | LEAVE those; small life; focus moving with them |
| focus | none | **the festival is the place for it:** the bai sri near, the crowd soft; in the hall Pho sharp, the altar soft |
| light on people | none | the sun through the tents' cloth on people; the hall's lamps and the glass blocks' morning on him (his face stays unlit: look D; only his robe and the player's own hands take it) |
| baked rooms | none | THE HALL, a real room by daylight and by dusk (ending B): the grandest bake of the nine |
| motion blur, colour | none | a light grade; colours are the festival's own and his photographs' |
| loading | the opening and hall load behind the film | the second machine's before; its 217 MB is the thing to watch |

## 7.3 HIS PICKS (KEEP), by moment
| moment | his words, and where |
|---|---|
| the ground | "build out this chapter environment exactly to how the photos look like" (plan §0): sixteen photographs laid beside; NOTHING moved without laying them beside again; no masks; bai sri; dancers; festive, loud, colourful |
| the budget | "even on the phone, i want a higher rendering budget" (BUILD §1) |
| the sky | cloud edges blurred, drifting, the trees untouched (V26.8 §0); clouds, sun and rays (BUILD §1) |
| the music | "festmus2-b.mp3 is the best, use that" (V26.8 §0); steps like grass (BUILD §1, 8) |
| the crowd | looks left and right small and slow (V26.3, 2; V26.8); all shoulders down, "All of them"; the children's petals every cycle (BUILD §1, 7); three different monks clear of their seats |
| the dancers | crossing the ground and back, looping (BUILD §1); no clash as they change places (V26.8) |
| the taper woman, the hermits, the red master | arms and hands as finally mended (V26.3 to V26.7): never re-posed |
| who is drawn whole | "Only the important people like ton, candle lighter female, seated masters, pho" (v26.5) |
| the group photograph | masters in a straight row, close; a voice's "3,2,1!" before a loud shutter (V26.8) |
| the first sight of Pho | the tent's edge never over his face, phone and desktop (V26.8) |
| the breath | "Fill to the gold mark" (V26.8); the second time not played: hands trembling in a glow all round him |
| the talk | his questions short and plain; Pho shorter: gifts from past lives, a gift and a mission, open and close at will (V26.8); "slow is where people live" gone; Pho's head turns less (V26.3, 3), sways slower |
| the bowl of petals | removed at his word |
| the hall | exactly his eleven photographs (V26.18 §0); everything after the decision inside; Ton's two lines; the game's own people in the framed pictures |
| the answers | his four, all leading to the path (plan §0); never the future |
| Pho | gold is his alone; look D |

## 7.4 Known faults still open
Waiting on him (OPEN-ITEMS C13): the hall's theme by letter, one word of Ton's line ("stack"), the small dark image before the wheel, the monks' robes, his album. Seen today: his palm at the end and his still hand in ending D (7.6). Listed: the dancers' toe creep of 1 to 2 cm (§13, 11); the woven mat's stripes; the woman's bai sri at her own tent hides his eye in one view (the black tablet's stand). Found today: `noteTrance`, a paragraph on the sheet that is shown nowhere.

## 7.5 The films, one by one
| film | verdict | what |
|---|---|---|
| open (the questions) | **LEAVE** | the thread, the notebook, the turf. LIFT: focus on the pen's line, lamp's light; the first look up at the banners as the picture opens |
| festival | **LIFT** | 47 s of the ground: depth of field, cloth light, dust and petals in the sun, the woman's face as she goes still. LEAVE the dance and the photograph |
| between (the night) | **LIFT** | 20 s, 14 without a voice: the bulbs' light on those left. ADD a second look at the empty ground: one lamp, one dog, his own breath |
| tell | **LIFT** | his four memories over Pho listening: Pho's eyes |
| answers | **LIFT, first of all** | 48 s, 40 of them Pho talking: the face that carries the chapter's title |
| endA to endD | **LIFT** | Pho's silences: "He never once looked my way" (B), the head he turns (C), "You are tired of it" (D). The hall's light at each hour; LEAVE every staging |
| the close (all four) | **LIFT** | the lens a hand aside so that the flowers do not cross his face; hands on the bai sri; gold (his) as light on both men's hands; **his own open palm, the chapter's last picture, posed again to a real hand's numbers** (7.6) |

## 7.6 The framing today
**What the pictures show** (build 199, each looked at):
- **The ground and the hall are the richest places of the nine, and his photographs**: every wide picture LEAVE. On a phone Pho is held as a film holds a man, eyes a third down.
- **HIS OWN HANDS ARE THE WEAK PICTURES OF THE CHAPTER, and one of them is its last.** All four endings close on his open palm with one petal, 5 to 8 s (A 97 to 104, B 119 to 123, C 107 to 112, D 128 to 133): thumb and fingers splayed, two of them bent, like a glove. In ending D the hand that "does not move", the answer of that ending, is curled like a claw for 12 s and fills a third of a phone (38 to 50 s). They were made before his R17 and R20 of e5c1 ("a hand is shown only where it can be shown right"; flat, straight, together). `LIFT`: the same pictures, the palm at rest, fingers together, a little cupped, passed by those numbers; the petal's light on it.
- **The offering stands in his face**: through the giving of the bai sri in all four (A 51 to 72 s, B 69 to 90, C 59 to 78, D 80 to 102) its incense and candle cross his chin and lip, twenty seconds, both pages. `LIFT`: the lens a hand to one side, his face beside the cone, and focus passing from the flowers to him.
- **A desktop loses him in his altar** in the same twenty seconds: a small man among a hundred gold things, a black arm across the left. Focus by distance does there what framing cannot: he sharp, the altar soft.
- Ending B, 14 to 28 s: the bow is thirteen seconds of empty floor tiles, all white. Right as a beat; the altar's gold and the day's bars of light belong on that floor.
- The opening's page (11 to 35 s): twenty-four seconds of one page; the pen's red line drawn as he asks each is its life. The lamp's edge and his shadow over it would hold it.
- The festival is alive on both pages; Ton's first line at 3 s is off a desktop's picture for a moment.

By the numbers (three pages: a phone 390 x 844, a phone with its bars 384 x 650, a desktop; heads only):
- **festival**: a phone: the woman in white's face cut at the eyes or below them 35 to 37.4 · a desktop: a devotee's face cut at the eyes or below them 9.6 to 14.4; at the brow or the side 8.6 to 11.4 · a desktop: Ton speaks out of the picture at 3.2, 2.6 s (`tn3d1`) · a phone shows nobody where a desktop does: 6.2 to 11.6
- **endA**: a desktop: a devotee's face cut at the eyes or below them 37.2 to 38
- **endB**: a phone: Pho's face cut at the eyes or below them 29.2 to 30.2 · a desktop: Pho's face cut at the eyes or below them 28 to 28.8 · a desktop shows nobody where a phone does: 28 to 29
- nothing cut and nobody lost, by the numbers: open, between, tell, answers, endC, endD

## 7.7 The estimate
Side by side: Pho; Ton; the hall baked (morning, dusk); the ground's light on people; focus and grade; the festival's small life; the check's table (sixty bodies: the crowd counted by a sample); the blinks. **10 to 12 hours; credits: a sound or two. Risk: HIGH** in the ground (his photographs, his budget, 217 MB) and **MEDIUM** in the hall. His ruling: the hall is Fable's at max effort (V26.18), with his Opus exceptions since.


---

# 8 · e4c2 · Not Every Master Should Be Trusted (S1·11, second half)

**In one line:** one small shop, one holy man at a metre and a half, and the camera locked on his face: 166 s of Lersi Chin readable, 80 of them talking. Its shot language is its own (no shared film machine), and he passed every beat of it twice.

## 8.1 The facts
- `src/chapters/e4/e4c2.js`, 6,684 lines, GENERATED by `masters/v25.0/assemble.py` from `masters/v25.0/parts` and a FROZEN copy of e4c1 (`pinned/`): the shop it plays in is chapter 1's. Plan V25.0-E4C2-PLAN; records V25.1 to V25.5 and V25.5-AUDIT. 81 voiced lines, 333 s; 46.1 MB, the lightest of episode 4.
| film | s | shots | middle shot s | longest s | dead still, s | lens (degrees, a phone) | talk s | longest without a voice | faces in it on a phone (share of the picture's height at the most, seconds) |
|---|---|---|---|---|---|---|---|---|---|
| open | 35 | 4 | 8.6 | 13.8 | 0 shots, 0 | 50 to 60 | 23 | 3.3 at 31 | e4stall 20% 10 s, sitwoman 4% 3 s |
| call | 43 | 1 | 43.0 | 43.0 | 0 shots, 0 | 40 to 40 | 34 | 3.2 at 0 | nobody |
| visit | 27 | 3 | 3.2 | 21.6 | 0 shots, 0 | 52 to 58 | 12 | 8.1 at 19 | lersichin 17% 24 s, e4pong 9% 6 s |
| exam | 54 | 4 | 11.2 | 34.0 | 2 shots, 8 | 36 to 52 | 34 | 6.6 at 20 | lersichin 32% 45 s |
| clear | 39 | 2 | 20.8 | 20.8 | 0 shots, 0 | 50 to 54 | 21 | 5.9 at 19 | lersichin 34% 28 s |
| endA | 83 | 7 | 10.8 | 25.4 | 0 shots, 0 | 54 to 63 | 56 | 9.6 at 4 | nobody |
| endB | 102 | 9 | 10.8 | 30.6 | 0 shots, 0 | 48 to 63 | 79 | 7.1 at 39 | lersichin 25% 44 s, e4pong 12% 6 s |
| endC | 98 | 8 | 11.0 | 25.4 | 1 shots, 1 | 49 to 63 | 67 | 13.8 at 27 | lersichin 25% 34 s, e4pong 12% 3 s |
| endD | 84 | 9 | 6.6 | 25.4 | 1 shots, 2 | 36 to 64 | 58 | 11.8 at 7 | lersichin 23% 12 s, e4stall 22% 9 s, e4pong 12% 6 s, sitwoman 4% 3 s, sitangry 2% 2 s |
| **all** | **564** | | | | | | | | |
| who | whose body | file: near / full triangles, bones, takes | says (lines, seconds; in films) | face readable in films, s (talking), largest on a phone, px | what the face needs |
|---|---|---|---|---|---|
| Lersi Chin | HIS OWN model, never altered | `lersichin`: 179,247 / 179,247, 28 bones, 12 takes | 25, 108 s; 21 | 166 (80), 692 | his word; the red mark rides with a raised brow |
| Pong | HIS OWN model, never altered | `e4pong`: 89,693 / 89,693, 28 bones, 12 takes | 10, 36 s; 9 | 12 (6), 233 | his word; once for e4c1 too |
| the woman in green | HIS OWN model, never altered | `e4stall`: 71,555 / 71,555, 28 bones, 6 takes | 3, 10 s; 3 | 15 (6), 487 | his word; flecks over her lids and lip would fold as she blinks |
| the mall's walkers | bought and his, far off | `sitwoman`: 47,295 / the same, 24 bones, 1 takes | nothing | none | none |
- **Places:** his amulet shop by noon under the fog, at night, for the visit, by candle, next morning, months later; the mall's corridor through the glass. Seven looks. Painted light; the candle and the charm's red glow too.
- **Sound:** a cue for each film; the whisper at the shelf; steps cued at the walk away.
- **Games:** none. The search for the wallet, the shape by the door, the kneel, the bows (presses). The fog (blur, smear, grey) is the engine's.
- **HUD:** plain. **Cost:** small; no figure on record.

## 8.2 Beside the finale, item by item
| the finale has | here | the work |
|---|---|---|
| faces, eyes, lips | none. Lersi Chin 166 s (692 px), the woman in green 15 s (487 px), Pong 12 | HIS WORD first (his model). Then lids that rest as he prays, lips for the chant and the advice; the red mark rides with a raised brow |
| bodies | his choreography solved on his own elbow's hinge, judged full size (v25.2, v25.3): **the finest hand work of the game** | breath only |
| walks | the walk away slowed at his word | steps matched |
| eased poses | minimum-jerk curves on every reach already | nothing |
| operator's lens | the close shots follow his living head and slide up to an eighth of a phone's width as he talks (AUDIT §6, 3: three ways put to him, my pick "a third as far") | exactly what the finale's held lens cures: a LIFT, shown to him beside the old |
| focus | none | the shop behind him; the piece on the cloth; the forum's screen |
| light on people | none | candle and shop's strip lights on him: his white light at the clearing falling on the room and on his own hands (white, "more subtle") |
| baked rooms | none | the shop (day, night, dawn): **serves e4c1 as well** |
| motion blur, colour | the fog's own | when the fog lifts, the grade is what he sees clearly with: a good reason for one |

## 8.3 HIS PICKS (KEEP), by moment
| moment | his words, and where |
|---|---|
| the story | in his shop from the first moment, no airport, no mirror, no flat (plan §0, 9 Nov); Pong's own words for Lersi Chin; answer C his ("ask Lersi Chin to send it back"); the last thread his ("LF> Gathering devotees for Wai Kru in Udon Thani!") |
| the opening | the woman seen as she asks (V25.5 B1), "the thai green shoplady"; the note reached without a bounce |
| play | "Open drawer"; the shop shut to him; the mark on the flowers; a second's wait before "call pong" (V25.5) |
| the call | the phone on the glass, no flying away, no bounce (V25.5 C) |
| the visit | begins with them walking in; joss sticks upright; the wai as finally built (v25.3) |
| the telling | one telling, narrated naturally, "i feel things, and sometimes i cannot control my body.." (V25.2, V25.5) |
| the piece | bigger, red glow, black smoke "more transclucent", whispers (v25.4); taken with no hand |
| the clearing | no sprinkling, no string (v25.3); "Om Namah Shivaya" three times; white light gathers and flies; the screen goes white and clears (V25.5); white only, subtle |
| the water | on his open palms, arms clear of the robe (V25.5) |
| the question | he sits upright (V25.5) |
| endings B, C | they walk away slower, the camera steady (V25.5) |
| ending D | the customer there; the amulet on the glass, no hands (V25.5) |
| the forum | "Amulet Forums", its look, its thread opened (V25.5) |
| Pong's seat | on the floor at his side, 20 cm further aside (R112, R115 of V29); his hands "Keep it as it is" (R119) |

## 8.4 Known faults still open
AUDIT §6: the close shots that slide (3), ending A's customer heard and not seen (4: he asked twice for a speaker to be seen; needs a man of his choosing) = the chapter's natural **ADD**, "Amulet Forums" may be a real name (6), ending D's pale piece on a pale apron (7) · Pong's shoulder a centimetre from the ribbon at the shutter (C16, 3) · the woven mat's stripes stop on a straight line (V29.1) · by his ear: the chant, the whisper, eleven pieces.

## 8.5 The films, one by one
| film | verdict | what |
|---|---|---|
| open (the fog) | **LEAVE** | its shots; LIFT: the woman's face and lips; focus lost and found as the fog itself |
| call | **LIFT** | the lens is on a phone for 43 s: the light of its screen in the dark shop, the voice's band; small life |
| visit | **LEAVE** | staging (v25.3); LIFT light, faces |
| exam | **LIFT, first** | 54 s of Lersi Chin at a metre, one picture: it opens as it does, then comes off the middle and nearer as the piece is named (8.6); his eyes from the wrist to the shelf |
| clear | **LIFT** | his white light as real light; lids shut in prayer (his word) |
| endA | **ADD** | the customer who speaks, seen (his to pick who); LIFT light of the laptop |
| endB, endC | **LEAVE** | the walk away; LIFT Lersi Chin's long look before he answers |
| endD | **LEAVE** | its staging (V25.5); LIFT the morning's light, the woman's face |
| the coda (all four) | **LEAVE, ADD** | his forum, every picture of it; ADD the light of days passing over the counter and the page as he crosses the names out (8.6), inside its 45 seconds |

## 8.6 The framing today
**What the pictures show** (build 199, each looked at):
- **Lersi Chin is always the same picture**: straight on, dead in the middle, eyes 45 to 60 % down, the altar's red over him, a white counter behind: the whole examination (0 to 27 s, 35 to 54), the clearing's end (24 to 39), ending B's first 37 s, ending C's first 28. As a FIRST picture of a master before an altar it is right and formal; held for a minute and a half it is what he called straight-on framing. `LIFT`: begin there, then let the lens come off the middle and nearer as he is told, as he names the piece, as he refuses; end where it began. (The hand itself: least here, 0.11.)
- **The last 45 seconds of every ending are a laptop and a notebook, with nobody**, the same three pictures in all four (A 38 to 83 s, B 56 to 101, C 53 to 98, D 38 to 83); ending A opens on the laptop for 22 s as well, so two thirds of it is a screen. The forum is his (V25.5) and stays, every picture of it. ADD what it is about, inside those seconds: **time**. The light on the counter goes from night to morning to night while the names are crossed out; a cup that was not there; the shutter's bars of sun over the page. No picture is taken out and no second put in.
- **Ending A's customer is heard and not seen** (24 s: the empty walk outside the counter): the ADD he asked for twice.
- The walks away in B and C are steady and whole on both pages. LEAVE them exactly.
- The opening's wandering focus over the tray, the woman and the note is right on both pages, his edges of blur too.
- The clearing: hands and bowl from above, the white light at his hands, the white-out: right. LEAVE.
- The visit's first picture has Pong cut at a phone's left edge as they come in (3 s) and lost at 17 to 18 s; a desktop has both.

By the numbers (three pages: a phone 390 x 844, a phone with its bars 384 x 650, a desktop; heads only):
- **open**: a phone shows nobody where a desktop does: 4.6 to 8.4
- **visit**: a phone: Pong's face cut at the eyes or below them 16.6 to 18
- **clear**: a phone: Lersi Chin speaks out of the picture at 0.8, 3.2 s (`lc2k0`) · a desktop: Lersi Chin's face cut at the eyes or below them 26.6 to 28.6 · a desktop: Lersi Chin speaks out of the picture at 0.8, 3.2 s (`lc2k0`) · a desktop shows nobody where a phone does: 26.6 to 28.6
- **endA**: a phone shows nobody where a desktop does: 23.6 to 24.6
- **endC**: a phone shows nobody where a desktop does: 35.4 to 36.8
- nothing cut and nobody lost, by the numbers: call, exam, endB, endD

## 8.7 The estimate
Side by side: Lersi Chin; Pong and the woman in green (with e4c1's); the shop baked by three hours of the day (shared); light on people; the held lens; focus and grade; the check's table (its films have their own language: the table reads bodies and lens all the same). **6 to 7 hours after his word on his models; no credits. Risk: LOW in the shop, HIGH on his model's face**: nothing of a sacred man's look may be guessed; shown to him in one picture before it goes in.


---

# 9 · e4c1 · The Master I Did Not Know (S1·11, first half)

**In one line:** the last chapter written by hand, and the last to do: five of his own models, eight places, a master who must stay unreadable. Dread comes from light here, and light is what it has least of.

## 9.1 The facts
- `src/chapters/e4/e4c1.js`, 10,069 lines, **HAND-WRITTEN, no parts folder, no assembler**: every change is a targeted edit on a unique string, and `masters/v25.0/pinned` holds the frozen copy e4c2 is built from (that copy is not changed with it). Plan V24.0-E4C1-PLAN, V24.9-TIGHTER, V24.32-NOTES. 100 voiced lines, 413 s; 90.6 MB.
| film | s | shots | middle shot s | longest s | dead still, s | lens (degrees, a phone) | talk s | longest without a voice | faces in it on a phone (share of the picture's height at the most, seconds) |
|---|---|---|---|---|---|---|---|---|---|
| open | 72 | 9 | 6.8 | 12.0 | 0 shots, 0 | 40 to 88 | 34 | 17.4 at 34 | e4pong 18% 5 s, sitwoman 14% 4 s, sitangry 2% 2 s, e4noi 1% 8 s |
| storm | 17 | 7 | 2.6 | 4.0 | 1 shots, 1 | 50 to 72 | 0 | 17.4 at 0 | firstmaster 21% 11 s |
| endA | 94 | 13 | 7.4 | 16.8 | 1 shots, 2 | 36 to 88 | 43 | 13.8 at 0 | e4pong 22% 25 s, fmshadow 12% 37 s, firstmaster 12% 19 s, owner 12% 6 s, e4noi 11% 3 s |
| endB | 108 | 14 | 7.6 | 25.6 | 1 shots, 2 | 40 to 88 | 65 | 8.7 at 99 | e4pong 22% 42 s, fmshadow 15% 52 s, firstmaster 15% 26 s, sitangry 12% 1 s, e4noi 11% 3 s |
| endC | 76 | 15 | 4.0 | 14.0 | 3 shots, 11 | 36 to 88 | 42 | 8.7 at 67 | e4pong 16% 5 s, fmshadow 16% 30 s, firstmaster 16% 15 s |
| endD | 85 | 15 | 5.6 | 10.6 | 4 shots, 12 | 36 to 88 | 50 | 8.7 at 76 | e4pong 23% 17 s, sitangry 12% 1 s, firstmaster 12% 17 s, fmshadow 12% 34 s, e4noi 2% 10 s |
| **all** | **452** | | | | | | | | |
| who | whose body | file: near / full triangles, bones, takes | says (lines, seconds; in films) | face readable in films, s (talking), largest on a phone, px | what the face needs |
|---|---|---|---|---|---|
| the first master, in black | HIS OWN model, never altered | `firstmaster`: 178,365 / 178,365, 28 bones, 7 takes | 19, 96 s; 9 | 87 (17), 569 | his word; moustache and beard ride on the lips and the jaw |
| Pong | HIS OWN model, never altered | `e4pong`: 89,693 / 89,693, 28 bones, 12 takes | 34, 142 s; 17 | 89 (46), 469 | as e4c2 |
| Pa Noi, the wife | HIS OWN model, never altered | `e4noi`: 89,426 / 89,426, 28 bones, 9 takes | 6, 29 s; 3 | 23 (11), 256 | his word; stray squares of paint at one eye |
| the woman at the stall | HIS OWN model, never altered | `e4stall`: 71,555 / 71,555, 28 bones, 6 takes | nothing | none | far off here: none |
| the taxi uncle (the shop owner's body) | HIS OWN model, never altered | `owner`: 149,472 / 149,472, 28 bones, 11 takes | 1, 1 s; 1 | none | from behind: none |
| the presence, his old woman | HIS OWN model, never altered | `e4ghost`: 68,526 / the same, 0 bones, 0 takes | nothing | none | none |
- **Places:** his shop at dawn; the rice country and road; the pickup's cab; the samnak's yard; the receiving room (mint walls, one tube, candles, the yin cabinets); the storm; the washed yard; the taxi through Singapore at night in rain; the shop again. The most kinds of place of the nine.
- **Sound:** its music redone at his word (v24.34, dark for the samnak: R112, R115 of V29); the master's wordless whisper; rain, frogs, thunder.
- **Games:** none left (his "No game, just watch"): the signs found by looking, the tray's pick.
- **Cost on a phone:** the room 259,000 to 277,000 triangles, the yard 137,000 to 227,000 plus the three remade cars (+208,000 where all show).

## 9.2 Beside the finale, item by item
| the finale has | here | the work |
|---|---|---|
| faces, eyes, lips | none. The first master 87 s (17 talking, 569 px), Pong 89 (46), Pa Noi 23 | HIS WORD first. THE BLACK AJAHN'S LIPS DO NOT FORM HIS CHANT: his words are never to be made out (v24.24), so while he chants the lips only tremble behind the moustache; his spoken Thai is subtitled and may move. His stillness is the fear: eyes that do not blink for too long, then one slow lid |
| bodies | his lagging shadow (`fmshadow`), taken from his own silhouette | must be cut again if his head's outline moves: keep his skull still |
| walks | Pong's walk out made steady (v24.32) | Pong's steps on wet earth |
| eased poses | layers eased each frame since the first | the rule where found |
| operator's lens | "no handheld wobble except in the pickup" (plan §3.3, its own direction) | LEAVE: long lenses, slow push-ins. Life only in the cab |
| focus | none | the room: him sharp, the thing behind him never quite; the taxi's glass and the city |
| light on people | none | **the greatest want of the nine:** one tube, candles, lightning through louvres, on a man in black. The storm's white on him for a tenth of a second is worth more than any face |
| baked rooms | none | the receiving room (tube, candles alone, after), the shop (with e4c2) |
| motion blur | none | the storm's crack; the road in the cab |
| colour | none | his mint and amber; the coda's grey stays grey |

## 9.3 HIS PICKS (KEEP), by moment
| moment | his words, and where |
|---|---|
| the master | the original Sak Yant Ajarn in black cloth, exact (plan §0); "supposed to be evil" (v24.25); his chanting whispered, never made out, no subtitles for it, subtitles for all else (v24.24) |
| the length | straight in: no queue, no notes, no birthday pick (v24.9); the storm watched (v24.12) |
| the opening | no jerk as the shop gives way to Thailand, the wider cab, drivers seen (v24.21); the real truck's own cab (v24.18, v24.28); his shop inside and out, people walking past, other shops open (v24.22, v24.37); the music fading into the title (v24.25) |
| the yard | his palms, bananas, dog, Pong, Pa Noi, the stall woman (v24.13 to v24.15); leaves not blocky (v24.27); no queue board (v24.19); the cars at last good (v25.5) |
| the room | the cabinets of real yin pieces, varied (v24.36); the ghost jar (v24.39); a Rahu from real photographs (v24.20); the rattle small and seated (v24.31); the yard seen well through the door (v24.26); a Phra Ngan everywhere but his altar's own Nang Kwak (R112 of V29) |
| the tray | the three charms as his scans (v24.17); the Phra Ngan across the tray (R115) |
| ending A | Pong's walk out not jerky, her hand right (v24.32) |
| ending B | no card: she only says goodbye (v24.32) |
| ending C | no shadow and no shock back at his shop; the look at the stall woman let go: she only stands there as they pass (v24.32) |
| ending D | the Somdej from Wat Ban Rai (R112 of V29) |
| the taxi | a driver, a real fare, the street behind the rain with real shops, one sign each, roadside trees, no white block (v24.21 to v24.35); the taxi uncle's model: never ask again |
| music | dark at the samnak, all through (v24.34, R112, R115 of V29) |

## 9.4 Known faults still open
The chart of what waits by ear: seven cues, seven voices (OPEN-ITEMS A4) · the yard's cars cost 46 % more triangles where all show (AUDIT §6, 9) · chapter 1's tray keeps its small pieces while chapter 2's shelf has them bigger (A4c) · episode 1's fire light carried in: "Leave it" (C16, 1).

## 9.5 The films, one by one
| film | verdict | what |
|---|---|---|
| open (the shutter) | **LIFT** | dawn's bar of light becoming real light on the shop's floor; focus from the shutter to the ledger; Pong in the cab nearer to his face, his lips, the sky in the glass roof (9.6); the storm wall as it is |
| storm | **LIFT, first of all; ADD** | ADD one hold of the master's face between two flashes, unmoving, longer than is comfortable. 17 s without one word: lightning as light on him, his shadow and the presence behind; rain on the roof felt in the lens. Nothing of what is shown changes |
| endA | **LIFT** | his face for the blow; the washed yard's gold seam on faces |
| endB | **LIFT** | the longest look of the chapter ("He looks at the player for a long time, then smiles"): his eyes first, then a smile that comes slowly, on both sides, and stays (R185's rule: never one side of a mouth); Pong uneasy |
| endC | **LIFT** | the heart, the tilt, the road: blur, breath, the hand strongest here |
| endD | **LEAVE** | its calm; LIFT the light over the paddy |
| the coda (all four) | **LIFT** | the city's light through wet glass over an empty back seat: the finale's own taxi knows how |

## 9.6 The framing today
**What the pictures show** (build 199, each looked at):
- **The master's room is the best-lit and best-framed place of episode 4**: his great shadow on the green wall, the red pelmet, the candles; near and far in turn, eyes a little over the middle. LEAVE every one of these pictures.
- **The pickup's glass roof is pure black at sunset.** In every picture of Pong at the wheel (the opening 56 to 60 s, ending A 60, B 65 to 73, C 35 to 37) the windows hold a golden sky and the roof over him a black hole: on a phone it is nearly half of the picture. `LIFT`: the sky and passing leaves in that glass (a surface, no light added).
- In the same pictures his arms are stretched straight out, hands open and flat beside the wheel (his R17 of V29 since then: a hand is shown only where it can be right). `LIFT`: the lens nearer his face, the hands under the frame.
- **Ending B, 62 to 64 s, a phone: Pa Noi's waving arm alone** at the right edge, cut from her; a desktop has her face at the frame's foot.
- The night taxi (A 71 to 79 s, B 83 to 91, C 53 to 58, D 62 to 67) is two seat backs in the dark: the street's signs sliding over the seats and the driver's cheek would make it a ride.
- The storm: wide, tray, clock, wide, his face. The one hold it wants is the last (the ADD below).
- The shutter, the shop, the notebook at each ending's close: right, quiet.

By the numbers (three pages: a phone 390 x 844, a phone with its bars 384 x 650, a desktop; heads only):
- **open**: a phone shows nobody where a desktop does: 64.8 to 71.6
- **endA**: a phone shows nobody where a desktop does: 32.6 to 33.8, 62.6 to 63.6, 65.8 to 66.8
- **endB**: a phone shows nobody where a desktop does: 21.2 to 24.6, 78.6 to 80.4 · a desktop shows nobody where a phone does: 60 to 62.8, 65.6 to 71.8
- **endC**: a phone shows nobody where a desktop does: 3.6 to 5.2
- **endD**: a desktop shows nobody where a phone does: 59 to 60
- nothing cut and nobody lost, by the numbers: storm

## 9.7 The estimate
Before anything: the file cut into parts as the others are, proved byte for byte (an hour), or the pieces of ten agents cannot go in side by side. Then: the first master; Pong, Pa Noi; the room baked three ways; the shop (with e4c2's); lightning and candles on people; focus and grade; steps; the check's table. **8 to 9 hours after his word on his models; no credits. Risk: MEDIUM** (hand-written file; the character he called evil is the easiest to overdo).


---

# 10 · WHAT WOULD BETTER WHICH FILM (● clearly, o a little, - leave it)

| film | faces and lips | eyes, listening | light on people | baked place | focus | blur | grade | framing, lens | steps, breath | ADD |
|---|---|---|---|---|---|---|---|---|---|---|
| e5c4 open | ● | ● | ● | - | ● | - | o | ● | o | ADD |
| e5c4 fence | o | o | ● | - | o | - | o | ● | ● | - |
| e5c4 turn | ● | ● | ● | - | ● | - | o | o | o | ADD |
| e5c4 endA | ● | ● | ● | o | ● | - | o | ● | ● | ADD |
| e5c4 endB | ● | ● | ● | o | o | - | o | ● | o | ADD |
| e5c4 endC | ● | ● | ● | o | ● | o | o | ● | ● | ADD |
| e5c4 endD | ● | o | ● | o | o | o | o | ● | ● | ADD |
| e5c3 open | - | o | o | ● | ● | - | o | o | - | - |
| e5c3 door | o | o | ● | ● | o | ● | o | o | - | - |
| e5c3 lift | ● | ● | ● | ● | o | - | o | ● | o | ADD |
| e5c3 endA | ● | ● | ● | ● | o | - | o | ● | - | ADD |
| e5c3 endB | ● | ● | ● | ● | o | - | o | ● | - | - |
| e5c3 endC | - | - | o | ● | - | o | o | ● | o | - |
| e5c3 endD | o | o | o | ● | - | ● | o | ● | o | - |
| e5c2 open | ● | o | ● | o | o | - | o | o | ● | - |
| e5c2 turn | ● | ● | ● | ● | ● | - | o | - | - | - |
| e5c2 call | ● | ● | ● | ● | ● | - | o | ● | o | - |
| e5c2 teach | ● | ● | ● | ● | ● | - | o | o | - | - |
| e5c2 endA | ● | ● | ● | ● | o | - | o | ● | o | - |
| e5c2 endB | ● | ● | ● | ● | o | - | o | ● | - | - |
| e5c2 endC | ● | ● | ● | - | o | - | o | - | ● | - |
| e5c2 endD | ● | ● | ● | ● | o | o | o | o | ● | ADD |
| e5c1 open | o | o | ● | o | o | - | o | - | ● | - |
| e5c1 keepsake | ● | ● | ● | ● | ● | - | o | o | - | - |
| e5c1 cord | ● | ● | ● | ● | o | o | o | ● | o | - |
| e5c1 home | - | - | o | ● | o | - | o | o | ● | ADD |
| e5c1 endA to endD | ● | ● | ● | ● | o | o | o | ● | ● | ADD |
| e4c5 open | ● | ● | ● | - | o | - | o | - | o | - |
| e4c5 devotee | ● | ● | ● | ● | ● | - | o | ● | o | ADD |
| e4c5 prepare | ● | ● | ● | - | o | - | o | o | o | - |
| e4c5 together | o | o | o | - | - | o | - | - | - | - |
| e4c5 bagtied | ● | ● | ● | ● | ● | - | o | ● | - | ADD |
| e4c5 collector | ● | ● | ● | ● | ● | - | o | ● | - | - |
| e4c5 endA to endD | ● | ● | ● | ● | ● | - | o | ● | - | - |
| e4c4 open | o | ● | ● | o | o | - | o | o | o | - |
| e4c4 trance | ● | ● | ● | ● | ● | - | o | o | o | - |
| e4c4 lost | - | o | o | o | - | - | - | - | - | - |
| e4c4 endA | ● | ● | ● | ● | o | o | o | ● | o | ADD |
| e4c4 endB | ● | ● | ● | ● | o | ● | o | ● | o | ADD |
| e4c4 endC | ● | ● | ● | ● | ● | - | o | ● | o | ADD |
| e4c4 endD | ● | ● | ● | ● | ● | - | o | ● | o | ADD |
| e4c3 open | - | - | o | - | ● | - | o | - | - | - |
| e4c3 festival | o | o | ● | - | ● | - | o | - | o | - |
| e4c3 between | - | - | ● | - | o | - | o | - | o | ADD |
| e4c3 tell | o | ● | o | ● | ● | - | o | o | - | - |
| e4c3 answers | ● | ● | o | ● | ● | - | o | o | - | - |
| e4c3 endA to endD | ● | ● | o | ● | ● | - | o | ● | o | - |
| e4c2 open | o | o | o | o | ● | - | o | - | - | - |
| e4c2 call | - | - | ● | o | o | - | o | o | - | - |
| e4c2 visit | o | o | ● | ● | o | - | o | o | o | - |
| e4c2 exam | ● | ● | ● | ● | ● | - | o | ● | o | - |
| e4c2 clear | ● | ● | ● | ● | o | - | o | - | o | - |
| e4c2 endA | o | o | ● | o | o | - | o | o | - | ADD |
| e4c2 endB | ● | ● | ● | ● | o | - | o | ● | o | ADD |
| e4c2 endC | ● | ● | ● | ● | o | - | o | ● | o | ADD |
| e4c2 endD | ● | o | ● | ● | o | - | o | - | - | ADD |
| e4c1 open | o | o | ● | ● | ● | - | o | ● | o | - |
| e4c1 storm | ● | ● | ● | ● | o | o | o | - | o | ADD |
| e4c1 endA | ● | ● | ● | o | o | - | o | o | o | - |
| e4c1 endB | ● | ● | ● | o | ● | - | o | ● | o | - |
| e4c1 endC | o | o | ● | o | o | ● | o | o | ● | - |
| e4c1 endD | o | o | ● | - | o | - | o | - | o | - |

Clearly better in how many of the 71 films and endings: faces and lips 50, eyes, listening 49, light on people 57, baked place 46, focus 31, blur 4, grade 0, framing, lens 39, steps, breath 14, ADD 26. **Light on people and faces lead by far; blur is wanted in very few. What is asked of the lens is where a face stands in the picture and what a page cuts off (each chapter's section 6); no move, cut or length he directed is touched.**

---

# 11 · THE NINE ON ONE PAGE

| chapter | films, s | people who need a face (his own models in **bold**) | places that need light | estimate, hours with ten agents | risk |
|---|---|---|---|---|---|
| e5c4 | 638 | 7 near (Ryan, Lily, Desmond, Jason, Benny, Rose, Mei Ling), 2 ghosts | the road's lamps on people; the flat by day | 9 to 11 | high |
| e5c3 | 350 | 3 (Desmond, Pim, Lily) | corridor, lift, lobby, 304, 508, 214 | 6 to 7 | low to medium |
| e5c2 | 418 | 2 (Darren, **Pho**) | the café; Pho's room | 6 to 8 | medium |
| e5c1 | 834 | 3 (**Pho**, Grace, Marcus) | her room; his flat (night, dawn) | 8 to 10 | medium to high |
| e4c5 | 504 | 6 (**Pho**, Koh, the collector, Ton, Jun, Zavier's fighter) | the shop, the living room; lamps and powers in the court | 9 to 11 | high in the fight, low elsewhere |
| e4c4 | 343 | 4 (**Pho**, Amma, Mala, Ravi) | the flat, tube on and off | 6 to 7 | low |
| e4c3 | 678 | 2 (**Pho**, Ton), blinks on a dozen | the hall (morning, dusk); sun through the tents | 10 to 12 | high in the ground |
| e4c2 | 565 | 3 (**Lersi Chin, Pong, the woman in green**) | the shop (noon, night, dawn) | 6 to 7 | low; his model's face high |
| e4c1 | 452 | 3 (**the first master, Pong, Pa Noi**) | the receiving room; the shop | 8 to 9, one of them to cut the file into parts | medium |
| **all** | **4,782** | **22 different people** made once: 16 made here, 6 of his | | **68 to 82 one after another; about 35 to 45 with three chapters open at once** | |

**The hours are my guess**, from two measured things: the night clerk's face (1 h 34 with the recipe being mended) and the finale's own evening (builds 179 to 199, about five hours with ten agents on some 1,000 s of film, its tools being written as they went). Credits: near none; everyone's body exists.

**WHAT A PLAYER SEES WRONG TODAY, worst first** (all seen in build 199's pictures, both pages; each is a lens, a light or a pose, none touches a thing he chose; most are an hour or less and can go before their chapter's turn):
1. e5c2, endings A and B: **Darren without a face** across the table, a desktop up to 14 s at a stretch, a phone 4 s (3.6).
2. e4c4, all four endings: **the family almost black beside a white Pho** (middle brightness 22 against 52 of 255), and Ravi's "Amma... you're standing" said by nobody we can see (6.6); their lighter bodies drawn at arm's length (0.6).
3. e5c4, the opening: **78 s in which no face is taller than 60 points on a phone**; the four mornings on the top of Ryan's hair; ending A's last 25 s on one still window (1.6).
4. e4c3, all four endings: **his own palm, the chapter's last picture, like a glove**; the flowers across Pho's chin for twenty seconds (7.6).
5. e4c5, the bag: **25 s of Pho's back** while he gives Mr Koh the chapter's own teaching; the collector's white box (5.6).
6. e5c3, ending C: **the lift's 5 cut by a desktop's bar**, the point of the ending; the lift film's 13.6 s of a bare door; a man without a head in ending B on a desktop (2.6).
7. e4c1: **the pickup's glass roof black under a golden sky**, half a phone's picture, in four films (9.6).
8. e5c1: the packet burnt white; the call one dim picture for 15 to 21 s in each ending (4.6).
9. e4c2: Lersi Chin in one picture for a minute and a half; 45 s of laptop closing every ending (8.6).

**What can run at once across chapters.** Faces are one line of work of their own (22 heads, by the table in 0.5), begun with the first chapter and ahead of all. Baked places are another (his flat, his shop, the hotel, the hall, the flat of e4c4, the café). The motion check's nine tables are a third and catch faults before anybody looks. Each chapter's own lens, focus, light and steps then take two or three agents.

**The order he gave (backwards) stands.** Inside it, three things are worth doing before their turn because they are small, certain and touch nothing of his: e4c4's full bodies in films (half an hour); e5c4's order of loading (nothing there can be compared before it); the motion check's table for each chapter (it reads, it changes nothing).

**One word of his would open seven chapters** (and if he is not to be asked, the default that breaks no rule: their faces stay as he delivered them and everything else goes in): may Grandmaster Pho, Lersi Chin, Pong, Pa Noi, the first master and the woman in green be given lids that close and lips that part, laid on as they play, their files untouched?

**Beside this file:** `LONGS.txt` (every shot held over 12 s, who is in it, how the lens moves: the lens agents' list), `UNSEEN.txt` (every line said by somebody the picture does not show), `static.json` (each film's cues and seconds), `fr/` (the lens and every head five times a second, three pages, nine chapters), the scripts that made them, each with its use on its first line, and `shown/` (four pictures behind the finds: the black roof, the flowers across his chin, his hands in the hall, the burnt packet).
**What is not in here, because nothing on record or on this machine says it:** what a frame of e5c3, e5c2, e4c4 and e4c2 costs a phone; whether a face the numbers call seen is hidden by a hand or a wall (I looked at one picture in every three seconds, at a small size: an index, not a judgement); the sound as it is heard (no session has ears; no music of e5c2 to e4c1 has been measured through a phone's band).
