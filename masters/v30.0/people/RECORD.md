# v30.0 · Episode 5 chapter 2 · the cast's RECORD (helper CAST, 4 Dec 2026)

Darren (plan §4), made ONCE, end to end, Chad's way (CLAUDE.md v26.0, v29.0 R35 to R55): a GPT Image reference in his A
pose, measured by tools/probes/apose.py; Meshy image-to-3D at its highest with NO pose setting; rigged at Meshy with NO
FINGER BONES; Meshy's own takes on his own rig. A model back with a fault is recorded here with its pictures and the price
of another, never made again without Chad's yes (v28.0). The prompts and every picture's measures: people/PROMPTS.txt.
Every Meshy id: masters/v30.0/src/jobs.json (committed; written the moment each job existed). The pictures and sources stay
on this machine (masters/v30.0/src/people/, ignored by git): pictures of generated people are never committed.

## 0 · The services, read before each spend
- ElevenLabs (its balance cannot be read through the connector): round a priced 5,419 (four at 1,355), round b 5,716 (four
  at 1,429), each by estimate_only before it ran. 11,135 in all. Nothing refused.
- Meshy read 109 in the brief; read 1,109 at 12:06 (Chad's top-up had landed) before the first spend. Spent **124**:
  text-to-motion 50 (five clips at 10), model 40, rig 5, remesh 5, library takes 9 (three at 3), laying the five clips 15.
  Read after: **985**. Nothing failed; nothing made twice.

## 1 · The reference (CP3.1)
Round a, four pictures: every hand bent 6 to 10 degrees in toward the body at the wrist (bar: within 5). Round b, the one
more picture allowed (an edit of a2 asking the hands out): bent them further in, 8 to 15. No picture service passed.
Round c, NO service: a2 (its hands right on size, edge-on and fingers) with each hand turned about its own wrist by its
measured bend (people/wristfix.py; every pixel outside a disc round each hand the picture's own, counted: 0 changed).
**darren-a2w: wrist -1.5 / 1.4, width/length 0.03 / 0.20, finger kinks <= 7, hand 0.108 / 0.112 of the height: PASS.**
Looked at full size: the same man as a2 (short black hair, tired eyes with dark circles, mouth closed), plain grey crew-neck
T-shirt, charcoal chinos, black lace-ups, NO APRON, white between arms and body; each wrist's outline runs on, its outer edge
a little soft over the feathered band (a few pixels). Said plainly: the picture that went to Meshy is a generated picture
with its two hands turned here by geometry, not a picture the service made as it stands.

## 2 · What was made (CP3.2 to CP3.4)
| key | what | triangles | joints | sheet | Meshy ids |
|---|---|---|---|---|---|
| `p52darren` | the near body + every take | 40,000 | 24 (no fingers) | 2048, laid out again (face 2,212 / head 1,741 / hands 1,009 / body 834 texels a metre) | model 01a240f9-3810-7785-87d2-4b4cdbda25e4, rig 01a240fc-91fe-7757-b61f-82848ee0c7ad, remesh 40000 01a240fe-a6ee-75f5-8a37-1d27fcd7727c |
| `p52darrenh` | the full body, within 2.2 m and close shots | 300,000 | 24 | 2048 (face 2,270 / head 1,145 / hands 1,143 / body 877) | the model and rig above |
| `p52darreneyes` / `p52darrenheyes` | each body's sheet with the eyes rolled up | | | 2048 WebP | none (people/eyes.py) |
Height 1.72 m, feet at 0, facing +z. The prep: people/people.sh (prepmonk NOTHIN, REPAINT FACE 3 HEADK 2 (1 on the full
level) HANDK 1.5, FINS (0 found), WSMOOTH=0, XSCALE=1000). The chapter must set `P.ht = null` for him (no code pass bends
his hands: R43, as e5c1's two). tools/mergetakes.mjs learned to invert a UNIFORMLY scaled parent (his plain rig's armature
is 0.01 and his library file's parents agree to 2e-6, not 1e-6, so the merge refused; at a scale of 1 the numbers are the
old ones exactly).

## 3 · His takes, each measured as a motion on his own skin (people/bodyfk.mjs, 40 moments; photographs front and side)
jointscan, feetscan and headturn read a chapter's cast; Darren is not cast yet, so bodyfk.mjs reads what they read from his
file (face turn against the chest, head and hips travel and speed, elbow fold, knee backward, wrist and forearm turn since
the bind, palm against straight down, palm over the thigh, lowest sole). The in-page reads are owed when PLAY or FILMS
casts him (CP9.3). No finger is measured: he has no finger bones; his fingers are as the model made them in every take.
| take (name in the file) | what it is | job (laid) / clip | measured | seen full size | verdict |
|---|---|---|---|---|---|
| `Idle` 5.97 s | standing rest | 01a240fe-a6eb-7594-9fd1-5317304bf42e / dstand 01a240f4-14e0-74ec-b340-cfefe3bda53d | head 0.08 m (0.03 m/s), hips 0.07; face yaw -4..-1, pitch 0..12 vs chest; elbow 13; soles **1.5 to 1.9 cm under the floor** | arms down, fingers draped at the thighs, still | USE (set down by his own lowest contact, c_cast.js groundTakes) |
| `Walking` 1.07 s | his rig's own walk | rig's own | head 0.32 m (0.47 m/s), face yaw to 18; wrists to 34 | a plain walk, the hands open, swinging | USE |
| `Sit_Rest` 5.97 s | seated rest, asked "hands flat on the thighs" | 01a240fe-a705-743b-94c8-5e5e9c89bdef / dsit 01a240f4-1370-72cb-94c1-ba5126e1de53 | head 0.06 m; leans back (face 30 up against the chest, 5 to 10 up in the world); palms **68 / 96 degrees** from facing down (bar 25); his right hand **sunk 1.2 to 2.9 cm** into the thigh (bar 0.5), his left 1 to 2.8 cm above it | leans back about 25 degrees (a back to lean on needed), both hands lifted off the thighs in front, fingers apart, knees wide | **FAILS R20's numbers**: another of Meshy's takes is owed (13: a clip and its laying) |
| `Taken` 9.97 s | THE TAKING-OVER: stills, shakes, head tips back, slumps | 01a240fe-a59f-76e6-8804-9a3de92a2c0f / dtake 01a240f4-1645-739c-b46a-2a5dd3665d7f | head 0.43 m (0.23 m/s); face to **87.6 up in the world** by 6 s and held; arms limp beside, hands 0.34 m high; elbows to 55 | leaning back from the start, hands tucked at the hip crease (a hand into the hip at 0.05); by 0.6 the head back to the ceiling, arms hanging straight down | USE (seat with a back, or the shot fitted) |
| `Lie_Side` 7.97 s | on his right side, shivering | 01a240fe-a6c5-75c7-894a-5287fe696af5 / dlie 01a240f4-1692-7345-bef1-77c6067a7cb1 | head 0.14 m; elbow 125 (the arm under his head), forearm twist 94 (right) | lies on his right side, head on his right arm, left hand on his front; the body tilted about 15 degrees head-down in its own frame; a pale stretched patch on the arm under the head | USE (levelled on the bench by the chapter) |
| `Sit_Up` 5.97 s | waking and sitting up from lying | 01a240fe-a6ea-754c-9d14-2e75fea58ce5 / dsitup 01a240f4-14dc-71d3-8b1e-ece6bfe426fb | head 1.51 m of travel (0.87 m/s); the head never higher than 0.62 m over the lowest sole | rolls from his side up onto one arm and ends twisted, hunched low with a hand to the floor: never sits up onto a seat | **NOT USABLE as "sits up on the bench"** (another take 13, or the film cuts away) |
| `Sitting_Answering_Questions` 9.67 s | seated talk (library 307) | 01a240fe-a6eb-76cd-bd8d-debbf87277b4 | head 0.81 m (0.18 m/s); face yaw **-53** (to his right) .. 5; wrists to 69 | talks with both hands, palms down in front, then one hand out; knees wide | USE its quieter windows; the 53-degree turn is past what e4c3 was told was "too extreme" (56) |
| `Sit_Lie_Bed` 7.63 s | sitting to lying (library 371) | same task | head 3.42 m of travel, 2.7 m/s; feet to 1.0 m | flops onto his back with both legs flung up, then rolls up, hands raised palms out, fingers spread: an acrobatic flop | **NOT USABLE** for "he slides down onto his side" |
| `Phone_Conversation` 4.83 s | a phone to the ear (library 312) | same task | hips 0.55 m of travel; elbow **150** (past 145) | both hands raised, palms out, no phone shape: reads as a gesture, not a call | **NOT USABLE** (the shots cut away: R17) |
Text-to-motion prompts: people/MOTIONS.txt. The clips stay at Meshy until about 7 Dec 2026 (laying one on another rig: 3).

## 4 · What is wrong with the body, seen at full size (scratch masters/v30.0/src/people/shots/)
- **THE TROUSERS CAME BACK WITH TWO FLAPS**: a panel over each thigh, front and back, from the waist to mid-thigh, ending
  in points at the sides and standing off the leg (side view: a bulge; measured by rays through the thighs: no leg surface
  under the bulge between 0.85 and 1.05 m, the flap IS the surface there; only its lower points lie over a leg). It reads
  as a short apron or kilt over the trousers, the thing Chad said he must not have ("Darren but no apron"), plainest at
  2.2 m on a phone's frame and when he sits (the panels flare out over the knees like a skirt). **MY FAULT, NOT MESHY'S**
  (corrected 4 Dec 2026, the coordinator's finding; my report had called it the generator's invention): the flaps are IN
  darren-a2w.png, the picture I sent. wristfix's first version turned everything inside a disc round each hand, the discs
  took in both hips, and the trousers' sides were dragged out into jagged points with white smears at the waist. I counted
  the pixels changed OUTSIDE the discs (0) and looked only at the hands. §7 is the redo.
- His hair: the top is a crest of thick horn-like spikes (front, three-quarter and side, close); at 2.2 m it reads as
  spiky hair.
- His nostrils' rims raw red; the dark circles strong (asked: "tired").
- His fingers stand a little apart (seen from his side); no finger bones, so they stay so in every take.
- The T-shirt's sleeve hems ragged white at the edge in some takes (front, seated).
- Good: the face reads as the picture's man, tired; the T-shirt plain grey; shoes black; no apron otherwise.

## 5 · The eyes (people/eyes.py, eyedump.mjs)
Each body's surface drawn from straight in front at 0.04 mm a pixel, each eye's white found, the iris fitted as a circle to
the ends of the dark chords between the white, bounded above by the lid's lash line (0.35 mm under the first near-black
pixel of each column, never more than 0.8 mm over the white's top); every sheet texel the iris lands on filled with the
white carried across from either side of its row (the sclera's own shading), a fifth toward its lighter white; the white's
band against the lids warmed a fifth toward red. Near sheet: 1,092 texels changed; full sheet: 1,792; nothing else.
Seen at full size through the new sheets: both eyes read as whites; the filled patch is a little flatter and greyer than
the white beside it, with a step at one edge (his left eye, near body) at that 0.04 mm-a-pixel view; the red at the rims is
faint. Not yet seen in the game's own light at a film's distance (owed when FILMS casts it).

## 6 · What another would cost (Chad's to pick; nothing remade)
| | gives | cost |
|---|---|---|
| A · keep him as made | the flaps stay, seen in every take, plainest seated | 0 |
| B · mend here | the bulge cut back to the leg in Blender and the panels' edges painted out: unproven, the paint of the bulge stretched over the new surface | 0 credits, about half a day |
| C · another body from the same picture | a new throw of the trousers (may come back the same) | Meshy 74: model 40, rig 5, remesh 5, the five clips laid again 15 (alive until about 7 Dec), the three library takes 9 |
| D · a new picture first, then C | the trousers asked slim and plain (no panels, no pockets standing off) | ElevenLabs about 5,700 (four pictures) + Meshy 74 |
Takes owed whatever is picked: a seated rest that passes R20 (Sit_Rest fails), a sit-up onto the bench (Sit_Up does not),
and none for the phone (the shots cut away): 13 Meshy each as text-to-motion and its laying, 3 for a library take.

## 7 · THE REDO FROM A CLEAN PICTURE (Chad, R12: "Redo from clean picture"; 4 Dec 2026)
THE CAUSE (§4): a picture changed by code was checked only where the change was meant to be. THE LESSON: a picture changed
by code is checked against its source over the WHOLE picture (every pixel that differs counted, and where), and the
change's mask is the thing's OWN pixels (the hand segmented from the white round it), never a shape drawn round it.

**refs/darren-a2h.png** (masters/v30.0/src/people/refs/, not committed): darren-a2.png with ONLY its two hands straightened
(people/wristfix.py, rewritten): each hand segmented as the dark pixels joined to its middle knuckle past a cut across the
forearm just above the wrist crease; bent by its measured angle about that cut, the bend eased over the wrist (0 at the cut,
whole a third of the hand down), so the outline runs on with no step; laid back where the hand was or lands, that region
grown 3 pixels into the white and refused if it touched any dark pixel that is not the hand.
- Counted over the whole picture against darren-a2.png: **25,833 pixels changed, all inside the two hands' regions (13,738
  right, 13,914 left); outside them 0; inside the body's box (x 380..984, from the shoulders to the feet: the shirt, the
  waist, the hips, the trousers' outline) 0.**
- apose.py, right / left: **wrist 0.0 / 3.7** (bar within 5), **width/length 0.04 / 0.22** (<= 0.25), **finger kinks
  index 1/0, middle 8/5, ring 8/6, little 6/6** (<= 10), thumb 2 / 10 off the hand's line, **hand 0.109 / 0.110 of the
  height** (0.105 to 0.12), 0.75 / 0.80 of the forearm, arms 24.7 / 23.8 out. **PASS.**
- Looked at full size whole, and each hand and each hip beside darren-a2.png at three times full resolution: the hips and
  waist identical; each hand straight on its forearm, the thumb along its upper edge, the four fingers together, the wrist's
  outline unbroken.
- STOPPED before Meshy: the coordinator opens it full size first; nothing is spent until his "go".
