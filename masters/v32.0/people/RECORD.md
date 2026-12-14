# v32.0 · the people of episode 5 chapter 4: the record

What was made, from what, what it cost, every measure and every id. The plan: docs/V32.0-E5C4-PLAN.md (its cast, §6);
the tracker: docs/V32.0-E5C4-BUILD.md (M3). The prompts: PROMPTS.txt. The recipe of the mend and the measures: refs.sh.
Sources live on the working machine in `masters/v32.0/src/people/` (ignored by git; backed up to the sources branch by
tools/srcbackup.py when the models land); the ledger of every Meshy id is `masters/v32.0/src/jobs.json` (committed).

## 1 · The two new men's reference pictures (14 Dec 2026, CP3.1)

Ryan (Auntie Lily's quiet nephew, about 23: the one who sees it) and Jason (about 32, cheerful and a little loud: he
wants to see a ghost and sees nothing all night). His tap, R4: "Two new men (Recommended)". Two takes each, GPT Image
through the ElevenLabs flow (PROMPTS.txt), about 2,709 ElevenLabs credits for the four.

Each picture opened full size (whole, its two halves, its head at three times size, each hand at three times size):
- **Ryan** (both takes): a slim young man, short black hair with a plain fringe, no glasses, a calm closed mouth; a pale
  sky-blue T-shirt, navy shorts, white trainers and short socks; arms straight, about 21 degrees out; each hand seen
  from its thumb side, fingers together.
- **Jason** (both takes): stocky, short spiky black hair, a closed-mouth smile, no glasses; a cream shirt printed with
  teal and orange leaves, open flat collar; dark grey bermudas; brown strap sandals, bare toes; arms about 26 out.

**Measured, never passed by eye** (tools/probes/apose.py, read by tools/probes/aposeread.py; the bars: wrist within 5
degrees of the forearm's line, the hand's width no more than 0.25 of its length, no finger kink over 10, the hand
0.105 to 0.12 of the body's height). A single reading of a hand 60 px wide is not repeatable at its bar: the same
pixels of Ryan's right hand read a kink of 10 once and 11 the next, because a change elsewhere in the picture had moved
the body's wrist point by a pixel and the hand's crop with it. So apose.py got `--jitter N` (this day): each hand is read
on 50 crops (5 x 5 places, two sizes) and the MEDIANS are judged, the lowest and highest reading kept beside them.

| picture | side | wrist (range) | width/length | worst finger kink, median (range) | hand / height | verdict |
|---|---|---|---|---|---|---|
| ryan-a1 | right | -2.9 (-3.9..-1.8) | 0.09 | 10.5 ring (8.2..13.2) | 0.112 | FAILS (kink) |
| ryan-a1 | left | -6.8 (-7.9..-5.2) | 0.04 | 3.7 (2.1..6.2) | 0.108 | FAILS (wrist) |
| ryan-a2 | right | -1.0 (-2.1..-0.1) | 0.13 | 12.2 middle (9.3..13.9) | 0.106 | FAILS (kink) |
| ryan-a2 | left | -2.0 (-3.6..-0.6) | 0.19 | 8.2 (6.9..9.3) | 0.105 | passes |
| **ryan-a1L** | right | -2.8 (-4.1..-2.0) | 0.09 | **9.7 ring (8.3..12.5)** | 0.110 | passes, AT THE BAR |
| **ryan-a1L** | left | +2.6 (+1.7..+3.5) | 0.09 | 5.2 (3.4..7.5) | 0.111 | passes |
| jason-a1 | right | -9.6 | 0.04 | 6.1 | 0.110 | FAILS (wrist) |
| jason-a1 | left | -9.5 | 0.09 | 5.1 | 0.102 | FAILS (wrist, size) |
| **jason-a2** | right | -2.3 (-4.5..-1.4) | 0.04 | 7.7 (5.8..9.9) | 0.106 | passes |
| **jason-a2** | left | -3.7 (-5.2..-2.8) | 0.16 | 7.4 (5.8..9.6) | 0.109 | passes (one of 50 crops read the wrist 5.2) |

**Ryan's picture is `ryan-a1L.png`:** take a1 with its LEFT wrist straightened by geometry and nothing else touched.
- masters/v30.0/people/wristfix.py on ryan-a1 made ryan-a1w (right hand turned 3.6 degrees, left 6.6; 24,259 pixels
  changed; outside the hands' own region 0; inside the body's box 0). Its right hand then read WORSE (finger kink 12):
  that hand had needed no mend.
- So ryan-a1L keeps the picture's own right hand and takes only the left hand's mend (refs.sh step 2): 12,905 pixels
  differ from take a1, all of them in x 1047..1139, y 1002..1239, his left hand.
- **What is unsure, said plainly:** his right hand's ring and middle fingers stand AT the bar (medians 9.7 and 9.5 of
  10; single crops read 8.3 to 12.5). At three times size the hand is a straight hand seen from its thumb side, its
  fingertips curving a little as a relaxed hand's do; the landmarker is guessing fingers hidden behind the index. It
  passes by the median and no more than that. The body is rigged with no finger bones, so the hand stays as modelled.

**Jason's picture is `jason-a2.png`**, as generated, no pixel touched.

sha256 (the pictures stay on the working machine):
```
b22e8c3070db77b3650e7d69045add11c9580ce8025103c8ddeb9a3eb84753e9  ryan-a1.png
93773d7d5bbf19451b2af370204efc8d71d342e18a43a9851e4ce56e6a7639c5  ryan-a1w.png   (both wrists turned: NOT used)
977eb17543fb33eb3647e49f0b25d7bb26050160db88f5a8e9ec39fdfa3ce6dc  ryan-a1L.png   (SENT TO MESHY)
ca833b9bb54bb58d4704cc3094d7cdd12801a5306abe8f18340223dd81ce6a82  ryan-a2.png
32e83a25753a890348ea41b711761e00806b5e9096394f8b914b4fd09e953af2  jason-a1.png
2a93e9924f2dacc653e9044de9c87f1e94b795068f01e6a5d8c1cc7567ad2c9b  jason-a2.png   (SENT TO MESHY)
```

## 2 · Meshy image-to-3D (14 Dec 2026, CP3.2 and CP3.3), ONCE each

`python3 -I masters/v32.0/people/meshy.py model masters/v32.0/people/jobs-c1.json`: Meshy's newest model, Ultra
geometry, PBR paint on an 8192 sheet, its own remesh to 300,000 triangles, the untouched surface kept beside it, NO pose
setting (R54/R55 of docs/V29.0-E5C1-PLAN.md). Meshy read 111 credits before and 31 after: 40 a model.

- ryan  `01a27486-4a43-75c4-aeab-03168de5ab73` · original-ryan.glb 47,388,728 bytes · preremesh-ryan.glb 27,477,372
- jason `01a27486-5187-739c-b04b-638b3eeab23c` · original-jason.glb 73,485,936 bytes · preremesh-jason.glb 29,949,608

Each: one mesh, 300,000 triangles, one 8192 x 8192 sheet, 1.90 m tall as it comes (scaled to its height at the rig).

## 3 · THE FACE GATE (new with this chapter: docs/V32.0-E5C4-PLAN.md §7), BEFORE either was rigged

`node tools/probes/facegate.mjs <out> ryan=masters/v32.0/src/people/original-ryan.glb jason=...original-jason.glb`
(written this day): each model as the generator gave it, its head from the front, both three-quarters and both sides at
1200 x 1500, its body from four sides at 1000 x 1700, three ways (its own paint unlit; the paint lit as matte; no paint
at all, the bare shape). 46 pictures, kept in `masters/v32.0/src/people/gate/`. Every one of the head's paint pictures,
the body's and the two shape pictures named below was opened at full size, one at a time, beside the reference's head
at three times size.

**RYAN: passes. What is wrong, each small and each in the PAINT only (the shape under it is clean):**
1. Behind EACH ear, between the ear's back and the hair: a patch about 2 cm by 4 cm of pale grey blurred paint with a
   saw-toothed edge (the part of the head no picture showed the generator). Seen from the side and from behind.
2. A black speck at the outer corner of each eye (a clump of lashes painted as a dot), about a millimetre.
3. A white dot on the chin, left of its middle (reads as a pimple).
4. A thin pale strip along the top of the shorts just under the shirt's hem, front and back; a tan sliver along the
   underside of the shorts' hem at the back; a small tan notch in each sleeve's hem.
5. Inside each nostril, a pale wedge where it should be dark.
What is right: the face is the reference's (the fringe, the brows, both eyes whole and level, the closed mouth, the
jaw); no glasses and nothing fused to the face; the ears whole; the hair a cap with strands, the nape's hairline
painted in strands; the shirt, the shorts, the socks and trainers clean. From the side each hand is a whole hand, five
fingers a little apart, straight.

**JASON: passes. What is wrong, in the PAINT only unless said:**
1. At his right temple, where the spiky fringe meets the forehead: frayed pale streaks among the strands and one black
   squiggle on the forehead like a pen mark. In the SHAPE too, the fringe there is a comb of thick ridges.
2. Behind EACH ear, the same patch as Ryan's: a pale wedge with a saw-toothed edge.
3. A white dash along each lower eyelid (the studio light's glint painted in), and a white dot beside his left nostril.
4. A thin pale line across the inside of his right ear's top, and a pale arc on the neck under his left earlobe.
5. The collar's print is smeared where it turns under the chin.
What is right: the face is the reference's (round, the closed-mouth smile, the narrowed eyes, the short back and
sides); no glasses; the shirt's leaf print crisp and true front, back and sides; the bermudas; the sandals with
separate toes; each hand whole, five fingers.

**What is done about them (the default, his rule of v28.0 kept: no model is made a second time without his yes):**
none of these is a reason to make either man again (40 credits each). Each is mended HERE, in the paint, at no
credits, when the bodies are prepped (CP3.4), each mend photographed from the same five sides before and after and
judged by the measure of what was changed (the lesson of e5c3's R63 to R76: every side, not only the front; and the
skin made from the model's own skin, never a flat colour). The smile is Jason's own face and stays.

## 4 · Rigged (14 Dec 2026): Meshy's rig, NO finger bones (FINGERS=0), each at its height

- ryan 1.73 m: rig task `01a2748b-4c7f-77f4-9270-d745681c73bd`
- jason 1.69 m: rig task `01a2748b-4c80-773e-af39-040064319a90`
(5 credits each; the rig's own Walking comes with it, stripped to its bones: takes-<name>-walking.glb, 1.07 s)

## 5 · Their takes: Meshy's own library actions laid on each one's own rig BY MESHY (14 Dec 2026; 3 credits a take)

Chosen from Meshy's own preview clips of 40 candidate actions (its library list is kept: animlib.tsv; each clip laid
out as eight frames and looked at), for what each man does in the story:

- **ryan** `anim ryan lib 244,56,47,33` (task `01a2748e-8fc2-776e-bcfa-dd73006fffad`, 12 credits): Idle_4 (13.97 s, his
  stand: quiet, a long loop, not the Idle_3 Desmond and Auntie Lily stand in beside him), Stand_and_Chat (5.17 s, his
  talk: small), Listening_Gesture (9.33 s), Chair_Sit_Idle_M (10.67 s, the stool in every ending's morning).
- **jason** `anim jason lib 336,313,47` (task `01a2748e-8fa6-71eb-9c10-cf372828036a`, 9 credits):
  Long_Breathe_and_Look_Around (11.27 s, his stand: he is the one who wants to see something and looks about all
  night), Talk_with_Hands_Open (3.97 s, his talk: broad), Listening_Gesture (9.33 s).

Each file proved a re-export of its rig file before it was stripped (24 bones at the same rest pose, 300,000 triangles,
the same bounds). Meshy read 0 credits after these.

## 6 · In the game (14 Dec 2026, CP3.4 begun): `BPY=... sh masters/v32.0/people/people.sh ryan jason`

`assets/p54ryan.glb` (4.1 MB) and `assets/p54jason.glb` (4.5 MB): each man's FULL model on his rig with his takes,
300,000 triangles, a 2048 sheet laid out again (the face three times its share), because no remesh is bought yet: for
building and measuring only. In the chapter since this day in place of their stand-ins (parts/a_roles.js).

**Measured:**
- Arms against the man's own skin in every take, 24 moments each (`CH=e5c4 RUN=lab tools/probes/e5c3arms.mjs`, the lab
  now reads any chapter). The measure reads an arm standing inside its own SLEEVE as "in", so each man's bind pose is
  his zero: Ryan 1.8 cm (left) and 1.4 (right); Jason 7.2 (his loose left sleeve) and 2.7.
  Ryan: Walking 3.2 / 2.6, Idle_4 3.7 / 1.8, Stand_and_Chat 3.1 / 2.8, Listening_Gesture 1.6: within 2 cm of his zero.
  Chair_Sit_Idle_M 10.9 / 12.0: the hands in the thighs, as this take did on every body of the last chapter (the stool
  is framed above the hands, or another sitting take is bought).
  Jason: Walking 8.1, Long_Breathe_and_Look_Around 7.3 / 3.0, Talk_with_Hands_Open 8.8 / 2.6: within 2 cm of his zero.
  **Listening_Gesture 10.5 / 10.1: both forearms pressed into his shirt. NOT USED** (he listens in his stand); 3 credits
  that bought nothing: a stocky body should not have been given a take whose preview holds the arms against a slim one.
  THE OTHER SEVEN, the same run (the deepest arm reading of each take, cm; a loose sleeve or a wide blouse reads as
  "in", so a body's own stand is its zero; these are the bodies the chapter stands on that day, three of them stand-ins
  until CP3.5's re-rigged devotees land, when they are read again):
  Lily: stand 4.9 · Walking 11.4 · Idle_3 10.5 · Stand_and_Chat 9.2 · Talk_with_Right_Hand_Open 11.2 ·
  Sitting_Answering_Questions 8.2 · Chair_Sit_Idle_M 12.2. Desmond: stand 2.6 · Walking 4.4 · Idle_3 2.0 ·
  Listening_Gesture 6.2 · Stand_and_Chat 6.2 · Talk_with_Hands_Open 5.3 · Chair_Sit_Idle_M 13.1 · Run_02 7.8 · Run_03 7.3.
  Benny's stand-in: Idle_3 13.8 · Listening 10.4 · Stand_and_Chat 13.2 · Talk 12.5 · Walking 12.4. Rose's: stand 11.4 ·
  Walking 13.5 · Idle 10.8. Mei Ling's: Idle_3 8.5 · Listening 11.4 · Stand_and_Chat 12.1 · Talk 6.1 · Walking 11.0.
  Ravi: Idle_3 13.7 · Listening 13.2 · Stand_and_Chat 15.0 · Talk 13.9 · Walking 14.6. Mala: Idle_3 12.5 · Listening
  11.9 · Stand_and_Chat 14.7 · Talk 13.3 · Walking 14.2.
  WHAT THIS SAYS AND DOES NOT: the lab counts every arm point inside the body's skin, seen or not; a film's own run
  (e5c3arms.mjs over each film, M7) counts only what the lens can see, and is the pass. Lily's Walking is 6.5 cm over
  her stand and both Chair_Sit takes are the hands-in-thighs take the last chapter lifted by code for itself alone:
  both are looked at through each shot that shows them before M7 passes.
- HOW FAR THE ARMS HANG FROM THE BODY IN EACH ONE'S STAND (14 Dec 2026, read in play at the road's start, each upper
  arm's angle from straight down, left / right): Lily Idle_3 16 / 17 · Ryan Idle_4 16 / 14 · **Jason
  Long_Breathe_and_Look_Around 28 / 21** · Desmond Idle_3 16 / 17 · Benny's stand-in 11 / 12 · Mei Ling's, Ravi, Mala 5 / 6
  · Rose's 6 / 7. A person standing at ease hangs them within about 8. At 16 the line of nine reads as people holding
  their arms off their sides, and I took it for the pose their bodies were made in when I first saw it in the road's
  picture (a guard written on that guess was measured wrong and taken out: v9.0). It is how Meshy's Idle_3 and Idle_4 sit
  on a broad body. NOT MENDED BY CODE (his rule: no code bends a body's arms outside episode 5 chapter 3's seats). WHEN
  CREDITS LAND: other stands from Meshy's library are laid on Ryan, Jason, Lily and Desmond (3 credits each) and each is
  picked by THIS measure (both arms within 10 of straight down, nothing through the body by the arm lab), before any
  film is directed on them (the tracker's CP3.4).
- Head turn in each take (`CH=e5c4 tools/probes/headturn.mjs`, the face against the body's own front): Ryan Idle_4 6 left
  to 9 right, tipped 6 to 25 down; Listening_Gesture 12 to 11, 18 down to 3 up; **Stand_and_Chat 32 to 65 to one side
  for the whole take** (it talks to someone beside him: where it is used his body is turned to make it up, or he speaks
  in his stand). Jason Long_Breathe 25 to 30 either way (he looks about, as chosen), 5 to 22 down;
  Talk_with_Hands_Open 5 to 14, 4 to 19 down. Walking: under 5 either way for both.

**Photographed in the game** (`tools/probes/e5c4people.mjs`, new: a phone's frame at two pixels a point, each take from
in front, three quarters, beside and behind at 1.4 m, the face at 0.65 m; each picture opened full size):
- THE TORCH BURNT THEM: at the engine's fall-off it read 44 on a face 0.65 m off, and Ryan's face and pale shirt went
  white. The chapter's torch is now 6 at a fall-off of 1 (parts/a_head.js): 9 on that face, 4 at 1.4 m, a little more
  than before from 12 m out. Photographed again: the face keeps its form, the shirt its blue.
- THIN DOTTED DARK LINES on Ryan's shirt (the neck, the sleeves' joins, down both sides), chased as a fault of the
  repaint and found NOT to be one: the prepared sheet drawn unlit shows none, with or without its shrunken copies
  (facegate.mjs MIP=0 and MIP=game); no island-ending edge is open (102,858 read), every pair of seam twins has one
  normal (46,180) and one skinning; and the generator's own model shows the same lines in its bare shape. They are the
  T-shirt's stitched seams, modelled. Left as they are.
- Still to mend in the paint with the gate's list (§3): the dark under Ryan's right eye reads as a bruise under the
  torch from 0.65 m.

STILL TO BUY when credits come (the tracker's §7), none blocking the build: each man's remesh to 40,000 triangles for
his near body (5 each: until then his near body is his full one, for building only); Ryan's look up and hold and his
unwell stand, Jason's laugh (none is in the library: a text-to-motion clip is 10 credits and 3 to lay on a rig; until
then Ryan stopped under the tree is his stand held still with his head eased up by the engine's own look, which bends
the neck and never a hand); ending D's runs for Ryan and Jason (Run_02, 3 each).
