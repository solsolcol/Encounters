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

## 2 · Meshy image-to-3D

(filled as it lands: jobs-c1.json, the ids, the balance before and after, the face gate's pictures and verdict)
