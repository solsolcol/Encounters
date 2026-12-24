# THE HERO HEADS: one agreement for the four pieces (24 Dec 2026, R196 to R199)

His words: "The current facial animations is simply not aaa game quality" / "barely animation at all, it looks like a 25 year old game" / "Your job is to bring everything up to until dawn's standard and you r not there yet" /
"it should have been your job to find out what you need to make things at that level".

WHY A NEW HEAD AND NOT MORE TUNING. Ours today: a generated shell with the eyes, their glints, the lashes' roots, the light and the hair's edge PAINTED on it; hair one solid lump; no pores, no shadow of its own; moved by rules.
Until Dawn (and every AAA game): a head built for expression (clean loops, lids over real balls, a mouth with an inside), skin that scatters light and has pores, eyes that are wet balls in shade, hair in thousands of strands on cards,
the face's own shadows, and ONE actor's performance from end to end. The trial of 24 Dec (ag/f-rig/pic/roadb-zavier.png) shows a likeness goes over to such a head.

## Who does what (each in its own scratch folder, nothing of the game touched, NOTHING written to git)
| piece | folder ($S = the scratchpad) | gives |
|---|---|---|
| H-HEAD | $S/ag/h-head | the head: mesh, movements, correctives, wrinkle maps, colour/normal/rough/thickness sheets, eyes, teeth, tongue; CHERYL first, then Zavier, then the clerk, by one recipe |
| H-SKIN | $S/ag/h-skin | how it is drawn on a phone: skin, eyes, tear line, mouth, the face's own shadow; and THE BENCH, the page all four are judged on |
| H-HAIR | $S/ag/h-hair | hair in cards with its own shine and sway, hairline, brows, lashes; Cheryl first |
| H-ACT | $S/ag/h-act | the performance: every line of the finale played by one real actor's recorded face, head and eyes from end to end |

## What they share
1. SPACE: metres, the bind space of the body it goes on (assets/p55cherylh.glb, p55zavh.glb, p55clerk.glb): the new head's pieces stand exactly where the old head stands and are skinned to the same bones (their names in the file), so the game can swap it in by hiding the old head's triangles.
2. MESH AND UV: the ICT FaceKit's own face mesh and its own UV layout (MIT licence, Copyright (c) 2020 USC Institute for Creative Technologies; the kit is where ag/f-rig's scripts read it, FACERIG_DATA=$S/ag/f-rig). UV0 is that layout, whole, never cut up again.
3. NODES in hero-<who>.glb: hero_skin, hero_eyeL, hero_eyeR (ball with its iris), hero_corneaL/R (if separate), hero_tear (the wet line on both lids), hero_occl (the shade the lids lay on the ball), hero_teethU, hero_teethL, hero_tongue, hero_mouth (bag), hero_lash. Hair is its own file, hero-<who>-hair.glb: hero_hair, hero_brow, hero_fly.
4. MOVEMENTS: the sixty-nine names our heads carry now (Apple's fifty-two, left and right apart, and ours: masters/v34.0/faces/rig), same meaning, same direction; correctives named c_<a>__<b>, driven by the product of the two (max three factors).
5. SHEETS: colour (sRGB, no painted light, no painted eyes, lashes or hair), normal (tangent space of UV0), ORT (R cavity and occlusion, G roughness, B thickness for light coming through), wrinkle normals in up to three states (brow up, brow down with squint, smile with sneer) with one mask sheet. 2048 the working size, 4096 kept as the master.
6. JUDGED on H-SKIN's bench at a phone's real size (390 x 844 at two pixels a point), in the light of our own shots (the taxi at night, the desk, her room, the corridor), beside Until Dawn's own frames. Those frames stay on this machine, in $S/hero/ud/ (never committed, never sent anywhere).

## Rules for all four
- The likeness is the shipped person's, seen from 0, 35, 70 and 90 degrees. Master Zavier's eyes, lids, lashes and brows are CHAD'S OWN PICKS, twenty messages of them (docs/research/V33.0-EYELIDS.md section 5 to 5d, docs/FACE-STANDARD.md): the new head wears the same shape, width, height, almond curve, brow length.
- Strictly platonic, everyday people; Cheryl about thirty, Zavier about thirty-five.
- A phone draws it: a close shot may cost 45,000 triangles and 6 draw calls a head more than today, 12 MB of graphics memory, 6 MB of download a person. Say every number.
- No AI video, ever. Nothing of Zavier's face goes to any outside service. No connector calls (each one asks Chad for a tap): local tools only, public downloads by curl with their licence read and written down. Commercial use must be allowed.
- The machine: 4 cores, 16 GB, no graphics card, about 2.5 GB of disk for all of you together: 400 MB each at most, nice your long jobs (nice -n 10), one browser at a time each, close it after.
- Every picture opened FULL SIZE before a word is said about it; what is still wrong in it is written down first.
- Work to a FIRST WHOLE CUT fast (an hour), hand it to the others in $S/hero/drop/, then better it in rounds. Write what stands and what is next in $S/hero/<piece>.md as you go: a restart must lose nothing.
