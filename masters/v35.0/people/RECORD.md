# v35.0 · the people the older chapters are given

## THE RECRUIT: young Master Zavier in his plain admin shirt (R296, 28 Dec 2026: "For the army chapter, we might also need new zavier model as we dont have a zavier model that is simply wearing admin shirt."): key `e2zav`

**Whose face.** Chad's own soldier model (`assets/zavsoldier.glb`, v14.12), photographed on its own by tools/glblook.mjs (`soldier-face-0.jpg`, `soldier-face-30.jpg`, `soldier-body-0.jpg` here). Never the photograph the grown man was made from.
**The picture.** ElevenLabs' picture tool, flow D8ClqHEOwUQgAAYtV7iU, model gpt-image-2.6-sunburst, quality max, 2K, 2:3, opaque, the two faces as its references, two takes (3,007 credits, about 50 US cents). The words: PROMPTS.txt, "THE RECRUIT". Taken: the first (his brows, his eyes' spacing, the thin ends of his mouth: nearer to the soldier than the second).
**Measured** (tools/probes/apose.py --jitter 3; bars: wrist within 5 degrees, no finger's kink over 10, a hand 0.105 to 0.12 of the body's height):

| take | right wrist | left wrist | worst kink R / L | hand R / L | verdict |
|---|---|---|---|---|---|
| y1 | -5.3 | -6.1 | 6.5 / 4.7 | 0.109 / 0.108 | both wrists at the bar or past it |
| y2 | -4.2 | -3.9 | 5.2 / 7.6 | 0.110 / 0.111 | passes; the face softer than his |
| **y1, both wrists straightened (y1w)** | **-0.1** | **0.3** | **6.4 / 4.2** | **0.109 / 0.105** | **PASS**, sent to Meshy |

The mend: masters/v30.0/people/wristfix.py (each hand turned about its wrist by its own measured bend, 5.0 and 5.1 degrees; 24,126 pixels changed, all in the hands' own region).
**The model.** `python3 -I masters/v35.0/people/meshy.py model masters/v35.0/people/jobs-recruit.json` (the highest settings, no pose setting: R45 to R55). The ledger: masters/v35.0/src/jobs.json. The sources stay out of git (masters/v35.0/src/).
**What he wears, and where** (episode 2): the plain olive T-shirt, black shorts, slippers: the bunk, the corridor and the toilet at 3 AM, breakfast. On the range, on guard and in the field he wears his uniform: Chad's soldier model, which has no bones yet (HIM's work when episode 2's turn comes). The retired `admintee` is somebody else and stays retired.
**The model back** (28 Dec 2026, 09:10 UTC; task 01a2bbe8-42d1-77c1-8369-7eed74938b4b, 40 credits; original-e2zav.glb, sha256 in the ledger's folder), looked at whole from four sides and close from three: his face is the soldier's; hands flat, fingers together, slippers whole. WRONG IN IT, to be mended here at no credits, never made again (his R56 of e5c1's plan and v28.0's rule): the crew cut stands out over the forehead like the peak of a cap (a finger's breadth, seen from the side); a brown flap between the hair and the back of his left ear; a line of skin inside the hair's edge at the left temple; two pale specks in the hair behind that ear.

## The recruit's four faults, measured (28 Dec 2026, 09:55 UTC; the rigged file, bind pose; centimetres under the crown and from the head's own axis, x -0.05, z -1.50)
- THE CAP'S PEAK: straight ahead the hair stands at 9.71 four centimetres under the crown, 9.30 at five, and the skin under it at 8.54 at five and a half: a step of 0.8 in half a centimetre, the same within 30 degrees either side (9.61 and 9.44 over 8.33). THE MEND: between 2.5 and 5.8 under the crown, within 45 degrees of the front and faded out by 62, nothing stands further out than 8.8 + 0.28 x (5.5 - y): 8.94 at five, 9.22 at four, 9.50 at three; normals made again there.
- THE LINE AT HIS LEFT TEMPLE: a strip of skin 2 cm long and 1.2 mm wide inside the hair (57 degrees to his left, 6.2 to 8.2 under the crown): painted as the hair beside it.
- BEHIND HIS LEFT EAR: 105 degrees to his left, 12.0 to 15.0 under the crown, out to 9.6, red brown (173, 99, 84), 2.1 square centimetres; the same place at his right has 0.94, out to 9.3: laid back to the right one's size and to the skin's colour, looked at full size.
- Two pale specks in the hair: not found by light alone (over 60 of 255 with nothing dark round it): to be looked for on the sheet.
- A FIRST MEND, TRIED AND THROWN AWAY (28 Dec, 10:14 UTC): the front taken in by the numbers above gave a flat, cut edge, no better than the round one it replaced; and the strip "at his left temple" as I had measured it is a piece of his FOREHEAD (painted dark, it stood there as a black patch). The pale line is really the edge between forehead and sideburn, from 62 to 72 degrees, 7 to 10 under the crown. Seen again from the side: the round front is a full head of short hair more than a cap's peak; what is really wrong is its hard, clean underside over the forehead (no hairline: short hairs drawn over that edge on the sheet are what it wants), a red brown wedge from the top of the ear back into the hair, four or five pale specks behind it. For whoever makes his moving head (newface.sh has the hair's tools).
