# H-LOAD: patch 1 AND THE NEW PRE-ROLL, TOGETHER (it replaces hand1). Laid on ff5f5380 (build 201's tree): bash lay.sh

WHAT IT DOES (each behind a switch of its own, ?opt=<name>:0)
A. Nothing is made for a light that never falls: her light's programs only in a chapter she can come to (`sheMayCome`); the finale says it is never drawn in no light at all while its world is warmed (`render.noLight`, a_head.js, one word: 85 programs fewer, 376 to 291).
B. The sphere round a skinned body: the same number to the last bit, about ten times quicker.
C. The world is made ready while the film's sounds unpack, not after them.
P. Programs are asked for ahead, from the title on, by stand-ins that keep to themselves whatever three writes (`askAhead`).
E. A model's file is read where it lies; its pictures are unpacked by a worker, only where the page's own check of pictures finds the worker as true as the page (`glbWhole`, `picOff`).
D. THE PRE-ROLL DRAWS ONLY WHAT IS NEW: a shot that is drawn whole into one pixel leaves out what has been drawn in the same staging already (its layers' mask 0 for that one draw, put back in the same breath), and is passed over when nothing in it is new (`preSkip`, 54 of the 122); a shot drawn as the film draws it counts for the one-pixel draw after it (`preWhole`). tick() no longer cuts it short after a long frame while it runs (240 ms of gap, not 34).

SECONDS FROM START TO THE FILM, the two builds side by side on the rented machine (four cores, everybody's work on it: pairs count, not the seconds)
  speed 1/6    build 200  111.9, 7 of the 122 shots drawn (the 12 s cap)     with this  86.3, 49 drawn
  speed 1/4    build 200   69.4, 84 of 122 (capped)                          with this  62.6, all 122 in 11.1 s
  speed 1      build 200   62.6 (122 in 6.7 s)                               with this  48.6 (122 in 5.1 s)
  on quieter rounds, build 197 against this: 1/4  60.2 -> 56.8 ; 77.9 -> 71.1 ; 70.2 -> 61.5     1  30.8 -> 27.1 ; 16.0 -> 13.7     1/6  96.2 -> 93.5

PROOFS (on build 200 with this patch unless said)
  the whole film on a phone's page (e5c5stall PHONE=1): 0 frames of it sent anything to the graphics card, 0 programs made in it (290 as it began, 290 at its end), 0 page errors
  the world as it stands ready, thing by thing, bytes of every shape, picture and body (worldprint.mjs, against build 200 plain): 1,762 shapes, 2,668 pictures, 137 bodies: all the same but the star clouds and one glow, which are drawn by chance and differ from themselves run to run
  the spheres round skinned bodies (skinsphere.mjs): e5c5 135 bodies 1.40 M points, e4c2 67 bodies 0.36 M points: 0 different
  every program's whole text (progtext.mjs, progcmp.py) in e5c5, e4c2, e2c4 and ch1: 0 other texts, the ones left out are the two lights of A
  glstate (what is first drawn in the film, phone): 0
  the motion check, the faces, every chapter, the text (farm.py check on the earlier tip 3a6b7d6c, all but `preWhole`): 4 ok. csptest and leaktest on patch 1 alone: exit 0. The fixture's new checks (noLightSeam, askedAhead) green there
  asked and waiting on GitHub: 24211607-HLOAD6 (check), 24211555-HLOAD5 and 24213628-HLOAD7 (fixture leak csp hosted census restart cine resume perf title)

WHICH CHAPTERS IT REACHES: A (her light), B, C, E, P and tick()'s longer gap: every chapter with a film (the gap only while a pre-roll runs: the finale and the fixture). `noLight` and D: the finale and the fixture alone.

NOT CHECKED: a real phone; a chapter that is not e5c5, e4c2, e2c4 or ch1 by its programs' text; the harnesses above, until their words are in.
