# v33.0 · The finale's people: the record (every job id, every measure, every picture's checksum)

## 1 · Cheryl (p55cheryl), the one new person

**Reference** (PROMPTS.txt; 17 Dec 2026; flow TzoL7x8Ukc7cxn5Ik0Yn, two takes, 1,355 ElevenLabs credits each):
cheryl-a1.png sha256 3f5684aaca657c0c…, cheryl-a2.png 5a1b0293187d9043… (masters/v33.0/src/people/refs/, ignored by git). Both opened full
size: his A pose, a neutral face (no smile: e5c4's lesson), hair tucked behind the ears, no glasses, the striped linen
shirt, beige linen trousers, tan sandals. The sandals have an H-shaped strap, a common shape with no mark on it.

**Measured** (tools/probes/apose.py --jitter 5, medians of 50 readings a hand; bars: wrist within 5 degrees, the hand
edge-on, no finger kink over 10, the hand 0.105 to 0.12 of the height):

| take | right wrist | left wrist | worst kink R / L | hand R / L | verdict |
|---|---|---|---|---|---|
| a1 | -12.1 | -10.8 | 7.3 / 7.7 | 0.102 / 0.096 | REFUSED (both wrists, both hands small) |
| a2 | -6.4 | -4.9 | 5.1 / 4.2 | 0.105 / 0.108 | fails on her right wrist |
| a2, right wrist straightened (a2R) | -0.8 | -5.4 (at the bar: -6.7 to -3.6) | 7.6 / 4.2 | 0.104 / 0.107 | at the bar on her left |
| **a2, both wrists straightened (a2w)** | **-0.8** | **-0.1** | **7.3 / 5.0** | **0.107 / 0.107** | **PASS** |

**The mend** (e5c4's Ryan's recipe, masters/v30.0/people/wristfix.py): each hand turned about its wrist by its own
measured bend (right 5.7 degrees, left 4.2), eased over the wrist; 19,525 pixels changed, all inside the two hands'
regions, none in the body's box. Looked at three times its size beside the generated hands: no seam, no warp, the thumb
along the edge, the fingers together. cheryl-a2w.png sha256 8f64e88a340ea74f… is the picture sent to Meshy.

**The model** (masters/v33.0/people/meshy.py, jobs-cheryl.json; image-to-3D at its highest settings, no pose setting):
task 01a285ec-20d0-740f-bc91-3dfc4cf4f9b7, started 17 Dec 2026 (Meshy held 13,133 credits). In the ledger,
masters/v33.0/src/jobs.json. NEXT: the face gate (tools/probes/facegate.mjs), then the rig (FINGERS=0), then her takes.

**The model came back** 17 Dec 2026: 40 credits; original-p55cheryl.glb (300,000 triangles, one 8,192 sheet, 1.90 units
tall) and preremesh-p55cheryl.glb (the untouched surface), with Meshy's four thumbnails, in masters/v33.0/src/people/.

**THE FACE GATE** (tools/probes/facegate.mjs, 17 Dec 2026; pictures in the scratchpad's e55/face: the head from the front,
both three-quarters and both sides, painted, lit and as bare shape; the body from its four sides): PASSED, beside her
reference picture. Her face reads as the picture's: the eyes clear and level, the nose, the lips, the hair tucked behind
the ears, the shape whole with nothing fused (no glasses were asked). To mend at prep, in the paint only:
1. a short dark stroke at the inner corner of each eye, beside the nose (an eyelash painted onto the skin);
2. a few dark specks on the top of each ear;
3. a thin pale seam in the hair above the left ear;
4. the ragged edge where the hair meets the collar at the back (as every Meshy person has).
SAID PLAINLY: her mouth's corners lift very slightly (a faint closed smile) where the picture asked a neutral face. It is
far less than e5c4's Benny, Rose and Mei Ling, who were asked a warm smile. It is judged in the game's own pictures of
her frightened moments (her fall, C's crying, D's corridor); if it reads as a smile there, it goes to him with the price
of another model (40 credits), never made again without his yes (v28.0).
The body: the shirt's stripes, the linen trousers, woven tan sandals; the hands edge-on as in the picture, the fingers
separate (no finger bones: they stay as modelled).

**The rig**: FINGERS=0, 1.62 m, started 17 Dec 2026 (masters/v33.0/src/people/p55cheryl-rig.log; its id in the ledger).

**The rig** came back 17 Dec 2026 (rigged-p55cheryl.glb, and the rig's own walk, take-p55cheryl-walking.glb).
**Her candidate takes** (masters/v33.0/people/takes.sh; Meshy's library on her own rig; about 3 credits an action): walk
(Walking_Woman, Quick_Walk, Casual_Walk), stand (Idle, Idle_02, Idle_03, Idle_3, Idle_9), talk (Listening_Gesture,
Talk_with_Hands_Open, Talk_with_Left_Hand_on_Hip), react (Step_Back, Stumble_Walk, sliding_stumble,
SideLying_Reach_Help, Stand_Up1, Catching_Breath), sit (Chair_Sit_Idle_F, Sit_Cross_Legged_on_Floor), phone
(Phone_Conversation). Each to be MEASURED before casting; the ones that pass are kept, the rest written down here with why.
Still to make by text-to-motion if the library has none that fits: her crying in the armchair (C), her trembling at the
lift (D).

**Her takes, measured and photographed** (17 Dec 2026; tools/probes/e5c5people.mjs on her LAB near body, her room's
ROOM light, each take front, side and three-quarter at a phone's CSS size drawn two pixels a point, opened full size one
at a time; tools/probes/e5c3arms.mjs CH=e5c5 RUN=lab for the arms against her own skin):
- THE ARMS' MEASURE reads every take's forearm 4 to 7 cm inside "self:body" (10 to 11 cm in sliding_stumble, SideLying
  and Chair_Sit_Idle_F), while every front and side picture shows the arms clear of the shirt. Her shirt is loose and
  boxy: the measure's body includes the shirt's skin, which hangs out past the arm's line at the hip. NOT passed on that
  reading: the film-time measure (its depth pass: what the film's own camera can see) decides each shot in M7, and a
  take whose arm goes in where a shot sees it is framed away from or replaced.
- **Idle_3** (rest): upright, hands loose at her sides, the face level. CAST as her rest.
- **Walking** (walk): CAST (Walking_Woman's hip sway read too much for a frightened woman in a corridor at night).
- **Talk_with_Hands_Open**: both palms turned up and out, a shrug; it reads as "who knows?", wrong under her frightened
  lines ("It was right behind my bed!"). Kept only for B's lobby, where she half laughs at herself; NOT her talk take.
- **Listening_Gesture**: arms a little out from her sides, palms forward, a soft open stance: CAST as her talk take for
  the corridor and her room (the hands low, open and still enough to read right at a phone's size).
- **Step_Back**: both hands come up before her chest, fingers half open, and one foot goes back: exactly F2's beat as she
  backs away from the shaking mirror. CAST for that beat (its hands to be read full size in the film's own shot).
- **Catching_Breath**: at the frame photographed, upright with the hands at the sides; it bends forward later in the
  take (to be read through its length before it is used for C's or D's breath after the fright).
- **Chair_Sit_Idle_F**: seated, leaning forward, chin on one hand, elbow on her knee: a thinking pose, NOT "asleep curled
  in an armchair" (glimpse 2 and C), and a hand at the face. REFUSED for those; C's armchair needs another take (Meshy's
  library's sleeping or curled seated takes, or text-to-motion), its hands flat or out of the shot (v29.0, R17, R20).
- **Phone_Conversation**: REFUSED. With no phone in her hand the raised hand reads as a wave, and from the front her raised
  forearm shows a break at the elbow, the sleeve's edge cut across it. A call (if any ending needs one) is framed with
  the phone floating and no hand (R17).

**Her three text-to-motion takes, photographed** (18 Dec 2026; tools/probes/e5c5people.mjs TAKES=Asleep_Chair:3,
Cry_Seated:2.5,Tremble:2 on her lab near body in 916's room light, front, three-quarter and side at a phone's size, two
pixels a point, opened full size):
- **Tremble** (ending D): upright, arms loose at her sides, the hands relaxed and open, a glance back over her shoulder.
  Reads as fear held still. CAST for D's corridor.
- **Asleep_Chair** (glimpse 2): her body curled and her head dropped to one side as asked; HER HANDS ARE NOT FLAT, though
  the prompt asked flat (held loose over her belly, the fingers apart, one pointing). Used only where the shot holds her
  from behind (glimpse 2 looks at her from behind the armchair, her hands hidden by her own back), or framed off the
  hands (R17); never a shot of her front at her lap.
- **Cry_Seated** (ending C): head bowed, shoulders drawn in; HER HANDS GO TO HER MOUTH, though the prompt asked never to
  her face. It reads as crying. Not passed by eye: in M7 the film-time measure (armclip, its depth pass) and the
  pictures through C's own lens decide; if her hands show, the shot is framed from behind her or above her bowed head
  (R17), or another of Meshy's takes is bought (13 credits).


**HER PAINT MENDED** (18 Dec 2026; the face gate's mends 1 and 2, the ears' specks of 3): a new way to mend a person's
paint where a picture shows the mark, kept for every later person: tools/probes/uvpass.mjs photographs the head as the
face gate frames it, once painted and twice as the sheet's coordinates (16 bits each); tools/paintmend.py takes a box drawn
round a mark in a painted picture, finds those very texels on the sheet (each piece of the sheet under a box on its own),
and mends only the ones darker (or paler) than the paint round them, from that paint, with its grain laid back from just
beside; tools/sheetio.mjs takes the sheet out and puts it back, every other byte the same. The boxes and their reasons:
people/mend-cheryl.json (7: the eyelash stroke at the inner corner of her right eye, the smudge at her left eye's inner
corner, a speck, a streak and specks on her right ear, specks on her left ear's top, and one pale speck the left eye's
mend left at a seam). Both bodies mended (mended-rigged-p55cheryl.glb, 2,556 texels; mended-body-p55cheryl-40000.glb,
2,271), and photographed again the same way: both eye corners clean skin with its grain, the ears' specks gone, the hair
beside them untouched (the pictures, before and after, in the scratchpad's e55/mend-*.png). NOT MENDED, said plainly: the
thin pale seam in the hair over her left ear and the ragged edge where her hair meets the collar at the back (a fill
there would smear the hair's strands; both are read in M7's own shots, and framed from where they do not show if they do).
MENDED SINCE, 24 Dec 2026 (borders.sh, tools/face/borderpaint.py): neither was a seam or a clip, both were paint of one thing on the shape
of another, and the hair's own clean paint mirrored over the edge keeps its strands.
people.sh lays her takes on the mended bodies.
