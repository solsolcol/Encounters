# v29.0 · episode 5 chapter 1 · THE PLAY (PLAY, M6): what the films and the probes read from it

The source is `masters/v29.0/parts/c_play.js` (the play), `d_play.js` (the frame and the stage), `c_cast.js` (the shared
cast: Grace and Marcus are their own bodies now) and the play's numbers in `b_world.js` (STATION) and `a_head.js` (the words,
the beds, Spirit Vision's sounds). Units metres, y up; the lens at a yaw of 0 looks -z. Every name below is in build()'s
scope, so a film's picture code (c_yfilm.js, c_yfilm2.js) reads it directly; the stage also hands most of them on
(`stage.plan`, `stage.chant`, `stage.beds`, `stage.films.cast`). FILMS-1 and FILMS-2 read this file: a change to any name
here is written here and committed at once.

## 1 · THE CHANT ACROSS THE KEEPSAKE, THE BREAKING AND THE CORD (FILMS-1, this is the contract)

Grandmaster Pho's Ratana (`ph51ratana`, take c, 44.36 s; six verses on its breaths: 0.06-9.58, 10.0-15.34, 15.74-24.02,
24.46-29.8, 30.18-38.52, 38.92-44.24) is ONE chant from the keepsake's 32.0 s to the cord's 8.0 s, never restarted and
never a seam. Why it is the PLAY's and not a film's cue: the engine plays a sample only from its start (`snd`), and it
cuts every cue a film fired when the film ends (`stopCineVoices`, 0.3 s ramp), so a chant cued by the keepsake film would
die as the event opened. So the chant is a WORLD sound of the play (`worldSfx`: the effects path, never a voice bus; it
outlives a film's end; the title's `stopWorldSfx` takes it down), kept by `RATANA` (c_play.js), on the stage as
`stage.chant`:

| call | who | what |
|---|---|---|
| `s.chant.begin()` | **FILMS-1, in the keepsake film, a `step` at 32.0** | the chant from its start, verse 1, its caption; never begins twice (a skip that runs the step again does nothing) |
| `s.chant.release(n)` | PLAY | n more verses may be sung (each surge of the event) |
| `s.chant.finish(at)` | PLAY | the last verse `at` s from now (the event's end: 2.7 s, so its last word lands at the cord's 8.0 s) |
| `s.chant.swell(on)` | PLAY | its level up on a surge, down after (its own gain, never over 1) |
| `s.chant.state()` | probes | `{ on, done, pos, rate, released, verse, holdAt, sounding }` |
| `s.chant.stop()` | PLAY | ramped out (a phase jumped to, a reset) |

HOW IT CARRIES: Grandmaster Pho DRAWS BREATH AND WAITS between verses. The take's playhead is held still in the silence
between two verses (the source's playback rate set to 0 on the audio clock at the breath's middle, and to 1 when the next
verse is let go), so nothing is cut or played twice. Verse 1 is let go at `begin`; verses 2 to 5 one at each surge's start
(and one more while that surge has 4 s left and there are more verses than surges to come; a surge taken again takes one);
verse 6 by `finish`. Each verse's caption (CHANTS.ph51ratana: the Pali over its meaning) is laid as its verse begins, on
wall time, so it works muted (v21.31). WHAT FILMS-1 DOES: (1) in the keepsake, `step(32.0, () => s.chant && s.chant.begin())`
and NO `sfx(.., 'ph51ratana')` (a cue would be a second copy and would be cut at the film's end); (2) lay no caption of the
chant (the keeper lays them); (3) in the cord, nothing: the last verse is let go by the play 2.7 s before its film begins,
so its last word ends at about 8.0 s of the cord (the plan's "8.0 the chant's last word hangs") whatever the film does,
and the take ends there by itself. If the keepsake film is skipped before 32.0 the step still runs (a skip runs the passed
steps), and the chant begins as the event opens. A Continue into the breaking begins it at verse 1 itself.

## 2 · Where each phase puts him (play's constants: a film that hands to a phase ends on them)

| phase | where | the look |
|---|---|---|
| `room` (the opening's end, the cord's start) | kneeling at `STATION.room.at` = (1.45, 1.9), the eye `KNEEL_EYE` 1.12 | play's first look: yaw **0.55**, pitch **-0.5** on a phone (-0.44 a desktop; 27 Nov, from -0.6/-0.5: Grace's face was cut by the screen's top): the cloth, the jug at his knee and Grace (`stage.plan.KNEEL.startYaw`, `.pitch`). The look is clamped yaw -0.15 ± 1.2 (Grace on his right to the glass on his left), pitch -1.05..0.55 |
| `breaking` (the keepsake's end) | the same place, kneeling | yaw `STATION.room.at.ry` (0.41), pitch **-0.95** (down into the bowl in his hands), the lens **50 / 44** (phone / desk); the bowl held (below); Spirit Vision OPEN and held |
| `night` (home's end) | LYING in bed at `STATION.night.bed` = (HX + 7.465, 0.8), eye y **0.82**, yaw **0.8**, pitch **0.12** | he presses "Get up", rises over 1.4 s to `STATION.night.at` = (306.7, -0.48), yaw 2.17 |
| `ask` (the decision; every ending begins here) | standing at `STATION.ask.at` = (300.4, 0.65), yaw 0.3, his phone FLOATING before him with no hand (R17: `FILMSAPI.helpers.float` at `floatAt.handPhone`, eased up over 0.5 s), its screen 3:03 and "Grandmaster Pho", seen 2.2 s before the decision opens over the lower half; hidden on a film's every frame | the pressure stands at what it was (0.35 to 0.75), no waves |

THE BOWL HE CARRIES (the event; the keepsake ends on it, the cord begins on it). R17 (30 Nov): NO HAND IS DRAWN. A copy of
`w4bigbowl` (its brass and its poured water by `bowlLook`) FLOATS at the foot of the picture, its water seen from above, by
the films' own `FILMSAPI.helpers.float({ handsRoot }, bowl, floatAt.bowl, 1, 0.24, BOWL_S)` every frame (c_play.js `flTick`,
inside `fxTick`): FILMS-1's numbers, so the keepsake's last picture and the breaking's first are one bowl in one place. It
lives in the hands' own scene (found once through the engine's right arm, `flRoot`), is hidden on every frame of a film
(flTick runs under films too), and is taken out of that scene when the event ends; the cloth's bowl (`things.holyBowl`) is
hidden while it floats and shown again after.

THE BOWL'S ONE SIZE (27 Nov, MEASURED in the breaking): 0.62 of `w4bigbowl`'s own size everywhere, `stage.plan.BOWL_S`
(b_world.js): **0.198 m across**. In his hands at 0.62 it measured 0.198 m in the hands' pass (drawn at the lens's own angle,
its rig at scale 1, 0.42 m from the eye), and on the cloth it was the file's 0.32 m: two sizes. The cloth's bowl is now
`BOWL_S` too, and BOWLHELD.s reads it. **FILMS-1 and FILMS-2: every bowl a film draws, on the cloth, in his hands or set back
after the pour, at `S.plan.BOWL_S`.**

THE BOWL'S LOOK (27 Nov, PLAY: the bowl on the cloth showed tan water and petals before "Pour water into the bowl."):
`w4bigbowl` is one mesh with its water and petals in it, and a flat warm tint turned the water tan. The play lays its paint
by place instead: `stage.plan.bowlLook(model, { empty })` measures the model's own water level and ring as it lands and gives
its materials a shader that tints only the METAL brass (the world's 0xffd9a0) and leaves the water and petals their own
colours; `empty` (a uniform `{ value }`, 1 empty, 0 poured; the cloth's bowl shares the play's, eased by the pour) paints the
inside dark brass instead. The held copy in the breaking is poured (`{ empty: { value: 0 } }`). **FILMS-1: the keepsake's
`handBowl` (and any bowl a film draws) should call `S.plan.bowlLook(m, { empty: { value: 0 } })` in its `done` in place of its
colour multiply, so the film's last picture and the event's first are one bowl** (call it on a material not yet multiplied:
it sets the colour back to white and lays the tint in the shader).

THE PEOPLE AT EACH PHASE'S START (27 Nov): every phase begins with its people in the play's own rest whatever a film left
(`peopleRest`): the room, the three seated; the breaking, Grandmaster Pho and Grace seated and MARCUS STANDING behind the sofa
at her right shoulder (`STATION.breaking.marcus`, x 0.14, z -0.85, ry 0.12, his `Idle_3`: where the keepsake leaves him as of
c433770, `KEEP1.mkStand` + (0.02, 0.17)), so a Continue into the breaking lands as play does. **FILMS-1: the cord puts him
at `KEEP1.mkStand` itself (0.12, -1.02), 0.17 m behind where the keepsake left him: a jump at the cord's first frame.** **FILMS-1: the opening ends with Grace still walking to the sofa** (her walk
is about 5 s from T.sofa, her sitting 3 s more: she is seated at about T.inn + 18, the film ends at T.inn + 15.7); the play now
seats her under the film's black, but the film's own last frames should have her on the sofa (v5.25: a film ends with its
people where play keeps them).

THE BOTTLE ON HIS ALTAR (27 Nov): `things.bottle` is shown by the play whenever the night or the decision is applied (a
Continue plays no film of home), hidden by a replay; the film of home still shows it at its end as before.

WHAT PLAY LEAVES ON for a film to take over: at the room's end Spirit Vision is closed; at the breaking's end the bowl is
let go (back on the cloth), the lens and Spirit Vision given back, the chant's last verse coming; at the night's end the
pressure is HELD on screen under the decision (kit.press k as it was, no waves): FILMS-2's endings begin with `kit.press`
standing at `stage.info().story.pressure` (a film shows the press only with `cine: true`).

## 3 · The people in play (c_cast.js)

| who | body | seat | rest |
|---|---|---|---|
| `cast.pho` | `pho` (look D), unchanged | his cushion (0.12), cross-legged | as episode 4 chapter 5; in play he looks at Grace, at what was looked at, and at the lens when he speaks; between surges `Sit_Cheer_with_Left_Hand` 0.2..1.7 s (the fan's flick) |
| `cast.grace` | `p51grace` (first throw), full `p51graceh` within 2.2 m | the sofa, `GRACE_SEAT` 0.51 (seatDown by her skin) | `gsofa` window 0.25..1.85 s there and back in 7.5 s; stands by `rise` (0 to its end over 2.4 s) and sits by it played back |
| `cast.marcus` | `p51marcus`, full `p51marcush` (CAST-3's no-glasses body drops in under the same keys) | the rattan chair, `MARCUS_SEAT` 0.42 | `Sitting_Answering_Questions` window 0.2..1.2 s in 9 s |

HOW GRACE SITS (R16, Chad 27 Nov: "Look at how the female legs in sinking into the sofa"; the second round 30 Nov, the
coordinator's leads from the full-size pictures: slumped, knees wide, hands spread). MEASURED by `stage.dbg.seatScan('grace',
'gsofa')` (each leg's joints, the thigh's slope, the shin's lean, the knees' and ankles' spread, the trunk's lean, the hands,
and her seat against the cushion both ways: `sink` under its top, `gapUnderHip` over it, by rays onto the sofa's own mesh),
and set against four real photographs of people sitting on a low sofa (pexels 3958461, 7176028, 5700155, 5699431: on the
working machine only, never committed): sitting on the front half of the seat off the back, the trunk upright to 10 degrees
forward, the knees together, the thighs level to a few degrees down toward the knees on a seat at knee height, the shins
upright with the feet under the knees, the hands in the lap a third of the way to the knees.
| measure | before (27 Nov, lab21) | now | the photographs |
|---|---|---|---|
| knees apart (middles) | 0.22 m | 0.126 | together, 0.10 to 0.14 |
| ankles apart | 0.31 | 0.13 | 0.10 to 0.20 |
| shins from upright | 9.4 degrees out, leaning apart | 4.5 to 6 forward | 0 to 10 |
| thighs | 8.7 down | 5.4 to 7.6 down | level to about 6 down on a seat at knee height |
| trunk | 1 back (her upright turn never laid: her rig's `Spine01`, `Spine02`, `neck`) | 5 to 7 forward (`GRACE_SITUP` 8, laid by the shared uprightInit now that it reads a Meshy rig's names: assemble.py EDITS) | upright to 10 forward |
| hands | open beside her hips, the right behind her hip, 0.56 m up | clasped loosely in her lap a third of the way to her knees, the right over the left, both on their edges, palms toward each other (`GRACE_CROSS`, c_cast.js `claspHands`: crossHands on `lapTop`, each hand turned `tilt` about its fingers' line), fingers curled `CURL` 0.3, 0.5, 0.25 rad (`curlHands`), the right thumb sweeping slowly (`thumbTick`), each forearm's turn shared between its two ends (`rollSplit`) | clasped in the lap, palms toward each other (pexels 5699431) |
| seat into the cushion | 1.0 cm | 0.8 cm at most (`GRACE_HIPOVER` 0.195) | (a cushion gives) |
| seat off the cushion (a float) | 0.5 cm | 0.6 cm at most | none |
WHY ON THEIR EDGES (measured): her rig's bind holds the palms FORWARD (read from p51graceh.glb: palms facing +z with the arms
at the sides; Marcus's the same), so a hand laid flat, palm down, needs the forearm turned about 180 degrees from the bind,
more than a forearm with no twist bone can carry (jointscan's own measures, armRead: elbow and wrist -99 each even shared).
Clasped on their edges, about 100, shared. Every lay tried is in the log of 30 Nov (palm down crossed, each hand on its own
thigh, three tilts each way: the palm-up lays read as mangled fingers in the pictures and were refused).
Her ankles at `GRACE_ANKLE_Z` 0.42 ahead of her place, `GRACE_KNEE_HALF` 0.05 aside of her middle, each knee's pole there,
high and ahead (c_cast.js `graceFeetOut`).

HER FEET WHEN SHE STANDS (27 Nov, measured): `rise` ended on tiptoe (ankles 0.19 m up, toes 0.03: held 7 cm off the floor,
heels in the air). c_cast.js `riseFeetFlat` lays the take's foot and toe turns, in memory, toward her Idle_3's by the rise
curve's own k (a seated foot is the take's) and grounds the rise again: the clip itself, so a film that stands her up or sits
her down with `rise` wears it too.

THE WATER IN THE JUG (27 Nov): `w51jug` is one clear shell with nothing in it; the play draws the water inside it (the jug's
own shape, 0.7 full, lowered to 0.3 by the pour), a child of `things.jug`, so it goes wherever the jug goes and hides with it.

Her reflection: the play sets `WORLD.reflect.set('grace', { face })` every frame in her room: at rest half turned to her door,
all the way when she stands (a beat before her). A film that poses her reflection sets it on its own clock; when it ends the
play's frame lays it again.

## 4 · What the play draws (c_play.js `fx`)

The water in the cloth's bowl (poured by the first order); her phone (`w51phone`) on the sofa beside her, its screen
lighting every 20 s; in Spirit Vision only (ctx.spirit): the red line from her chest to under her door (16 lengths, a pulse
running to the door, taut when she stands, frayed by each flick), the packet's knot; at three o'clock his 13 footsteps
(FILMPLACE.steps) and six threads from under his front door and through his glass. `fx.fray` (0..1) and `fx.taut` are
the play's; a film may read them.

## 5 · The beds (a_head.js `ambience.beds`, eased by c_play.js `bedsTick`)

u51bflat, u51bnight, u51bthree, u51m2room, u51m3pull, u51m6a, u51m6b, u51m6c, u51lap, u51tinnitus, u51breath, u51threads,
each declared at 0. In play the mixer sets them by phase and beat; IN A FILM every one is 0 unless the film writes
`s.beds.film = { flat, night, three, m2, m3, m6a, m6b, m6c, lap, tin, brth, threads }` (levels 0..1; null gives them back):
a film cues its own music. M4 (u51m4break) is not played by the play: the chant carries the event (said in the report).

## 6 · Saves

`room:<w,l,p,g,h,k,v>`, `breaking:`, `night:<u,f>`, `ask:`. A Continue lands at its phase's start (the breaking's brief
again; the night in bed, or standing if `u`).

## 7 · The probes' handles

`stage.dbg`: `cast`, `people`, `bowl` (the bowl's measured water: `look` { cx, cz, yW, rW in the model's own units }, x, y, z,
r in the world), `fn` (the cast machinery: `span`, `rest`, `take`, `pose`, `hold`, `put`, `gaze`, for a lab to pose a body).
tools/probes/e5c1play.mjs (play by real input), e5c1lab.mjs (views; PRE, PRE2 and VIEWS2), e5c1save.mjs (Continue from every
phase, a same-sitting Continue, a replay by reset and one by the chapter selector).

## 8 · Clipping, measured (Chad's R15, "Also check for all kinds of clipping": the PLAY phases)

| what | how | read | done |
|---|---|---|---|
| things and bodies through one another, the room | tools/probes/clipscan.mjs PHASE=room (75735c0, then d3f65f4) | her bag through the sofa (585, its back in the back cushion), her phone sunk into the cushion and under her hand (305), Grace's calves in the sofa's front, Marcus's calves in the rattan chair's front (1,046 from 0.09 to 0.42 m up) | bag and phone set on the cushion as read under their footprints (`sofaRest`), the bag 5 cm off the back cushion, the phone 6 cm clear of her hand; the feet of both laid forward (GRACE_FEET 0.32, MARCUS_FEET 0.2). Left, read as a sitter resting: Grace against the sofa 1,031 (her seat and back in its cushions, 0.31 to 0.78 m up), Marcus against his chair 447 (0.35 to 0.42 m: his seat in its cushion) |
| a limb in a solid or another body, the room | tools/probes/limbclip.js in the page (lab, PRE) | pho, p51grace, p51marcus read; all three seated (the solids check leaves a sitter out); no two bodies in each other | nothing to fix |
| her feet when she stands | lab: her ankles and toes over a stand-up | the rise stood her on tiptoe, 7 cm off the floor | the rise's feet laid flat (`riseFeetFlat`): ankles 0.116, toes 0.019 m at its end (her Idle_3: 0.125, 0.028) |
| the held bowl, its size | lab, breaking: its box in the hands' pass against the cloth's | 0.198 m in his hands, 0.32 on the cloth | one size, `BOWL_S` 0.62 |
| things and bodies, the breaking | clipscan PHASE=breaking (9eec7bc's parts) | Marcus standing behind the sofa with his front 5 cm into its back (705, z -0.79 to -0.74); Grace against the sofa (1,686, her seat and back in its cushions) | STATION.breaking.marcus z -0.93 (from -0.85; the keepsake's and the cord's spots, FILMS-1's, told); Grace left, as in the room |
| things, the night and the decision (his flat; nobody in it) | clipscan PHASES=night,ask CX 303 R 9 (1187810) | the passage's two frames, their backs in the wall (428, 422), and they shake with each wave; the rest are the flat's own joints, WORLD's dressing: doors and their frames in the walls, the corridor's lamps in its wall, the plant in the balcony's rack, the balcony door's sill | the frames hung 0.035 m off the wall (from 0.01); the flat's joints listed, not moved |
| Spirit Vision's reach | FILMS-2's finding (the city past 70 m un-inverted behind a curved edge) | the engine's default reach 70 m | `vision.rmax` 200, `sky` 190, outSecs 6.3 and inSecs 4.6 (2.2 and 1.6 × 200/70: the same pace through a room, open (6 m) in the same 0.6 s) |

Not run in this sweep, and why: feetscan (the seated feet are laid to the floor by the seat's own leg-laying, their ankles measured in the lab, the standing feet measured above); fingerskin on the held things (the bowl, the phone and the lighter are held in the hands' pass by the engine's library hands, which have no skin to scan: the bowl is laid on the palm by `bowlInHands`, photographed); lensclip (helper CLIP's, not landed); walktest (no blocker, place or ground of the play changed in this pass: WORLD's walk of e5c1 stands).

## 9 · Every hand in the play (R17, Chad 30 Nov 2026: "you dont always have to show the first person hands grabbing something, and can just show the object floating as being picked up"; CLAUDE.md, A HAND IS SHOWN ONLY WHERE IT CAN BE SHOWN RIGHT)

Each hand the play puts on screen, its verdict (KEEP: measured by jointscan and fingerskin and photographed full size;
FLOAT: the thing moves by itself, no hand drawn; NONE: no hand is drawn there at all), and the picture it was read in
(tools/probes/e5c1lab.mjs on a phone, 390 x 844 at 2x; the pictures live on the working machine, the names below).

| where | whose hand | verdict | how | picture |
|---|---|---|---|---|
| the room, "Pour water into the bowl." | his | FLOAT (was the library's `reach` pose, a hand reaching at nothing) | the jug rises from the floor at his knee, comes over the bowl on its own side a hand's width over the rim, tips (1.15 rad) and pours a thin fall of water into it while the water rises, then goes back down (`flFly('jug')`, `JUGFLY`: up 0.8 s, tipped by 1.25, pouring to 3.15, home by 4.4; the pour's sound at the tip) | f_pour |
| the room, "Light the candle." | his | FLOAT (was `reach`) | the lighter rises off the cloth to the small candle, leans in, its flame shows from the click, the wick catches at 1.15 s, and it goes back (`flFly('lighter')`, `LITFLY`) | f_lit, f_lit_close |
| the room and the breaking, kneeling | his | NONE | no hand is drawn kneeling (the `lying` pose holds them out of the frame) | play3 02-room-poured |
| the breaking, the bowl he carries | his | FLOAT (was both hands under the bowl, the library's `bowl` pose) | `FILMSAPI.helpers.float` at `floatAt.bowl`, 0.24 m lower, `BOWL_S`, every frame; hidden under every film; one bowl in one place with the keepsake's last picture and the cord's first | b_first |
| three o'clock, in bed, getting up, walking, on one knee | his | NONE | no hand is drawn (the lying and standing poses of this chapter show none: photographed, play4 01 to 05) | play4 01-05 |
| the decision, his phone at 3:03 | his | FLOAT (was in his right hand, `kit.hold`) | `FILMSAPI.helpers.float` at `floatAt.handPhone`, eased up over 0.5 s; hidden under every film | a_phone |
| the room, the breaking: Grace seated | hers | KEEP, laid again | in her lap, the right on the back of the left, fingers curled, the right thumb moving across the left hand's back (3) | g_hands, g_front_low, g_player |
| the room: Marcus seated | his | KEEP, laid again | his rest take held both palms up as if answering all the time (jointscan: right forearm wrung 135 to 160 degrees, shoulders raised 16 to 18); Chair_Sit_Idle_M's own hands went into his inner thighs and his hands laid flat on their edges on his thighs stood as claws (both photographed); now he rests in Chair_Sit_Idle_M's first second with his hands clasped in his lap (`claspHands` with `MARCUS_CROSS`, searched on his own body; his fingers folded further, `CURL_M`, and gathered toward the middle finger, so they fold round the other hand: the first clasp read as fingers crossed in an X, the coordinator's read; each hand on its own thigh on its edge was tried and read as palms held up, refused), only in that take; the talk take only while he speaks. jointscan: no flag | msep2 m_front, m_player_tele (beside pexels 7579110 and 5699431) |
| the breaking: Marcus standing | his | KEEP, curled | the library's standing take held his fingers straight and spread, a rake (jointscan: 11 to 20 degrees between fingers); curled a little at rest (`curlHands`, `CURL_STAND`) | m_stand |
| the room, the breaking: Grandmaster Pho | his | KEEP | jointscan: nothing past a real body's range in either phase | (jointscan joint1) |

## 10 · WHERE IT STOOD (30 Nov 2026, when Chad took the chapter off the helpers; PLAY's last state, commit f3b31ed)

R20 (Chad, of build 5: "Why dont the hands just sit flat on the thighs"): BUILT, NOT PROVED.
- c_cast.js: GRACE_FLAT and MARCUS_FLAT (`flat`, `sep`: each hand on its own thigh, palm down, at 0.5 from hip to knee, yaw
  0.15 in, elbow pole out/down/back) replace the clasps (GRACE_CROSS, MARCUS_CROSS kept, laid nowhere). Grace's in `gsofa`;
  Marcus's in `Chair_Sit_Idle_M` AND `Sitting_Answering_Questions` (no palms up while he speaks). claspHands sets
  `P.handsFlat`, `P.handsOnly`.
- c_play.js: `handsFlat(P, w)` turns every finger bone to run along the wrist-to-middle-knuckle line in the palm's plane
  (straight, together, flat), the thumb at the rig's bind. thumbTick(st): the thumb swing is gone, Marcus's standing curl
  (curlHands CURL_STAND) is gone (the coordinator: his standing fingers are the take's), and under 'cine' nothing is laid
  (only this code's own last turns are taken back, OVER), so the films own their poses. fxTick calls thumbTick(st).
- `stage.dbg.handRead(who)`: the pass numbers per hand (each finger joint's bend, neighbour gaps, the thumb tip over/under
  the palm's plane in cm, the palm from straight down, armRead's rolls and wrist, handSink's sink and gap).
- NOT YET MEASURED on the new code. The one search run (36 lays a body, scratchpad flat1) read the fingers AFTER handSink,
  whose lapTop calls armsBack and puts the take's fingers back, so its finger numbers (30 to 47 degrees) are not valid:
  handRead must take handSink first, then run thumbTick, then read the fingers. Its arm numbers are valid and say palm-down
  cannot pass on these rigs by the lay alone: Grace's best (at 0.4, yaw 0) elbow roll -98 and wrist roll -99 shared
  (about 197 in all), Marcus's (at 0.7) -80 and -80; jointscan allows 70 and 50. Palms 14 to 21 degrees from straight down
  (passes 25); wrists 43 to 52 toward the little finger (fails 15: the fingers want turning further in, yaw, and the elbows
  further out); flex 4 to 6 (passes); sink 1.6 to 3.4 cm (fails 0.5: lift the lay).
- THE TWIST (approved by the coordinator, 30 Nov): written in c_play.js (twistEnsure, twistBones, twistMesh, twistSplit,
  twistProof: TWIST_K 5 bones a forearm, children of the forearm at the elbow, the forearm's skin weights shared between
  the two nearest along its length, each body's skins given their own copy of the two weight lists and of the skeleton's
  lists, the reflection's copy swapped too), and SWITCHED OFF: `P.twistOn` is never set, so twistSplit falls back to
  rollSplit and nothing is changed. To use it: set `P.twistOn = true` for the two bodies, prove twistProof (the twist
  bones' matrices the forearm's bit for bit; worst point apart, expected under a micron), then teach jointscan to read the
  wrist roll against the last `<Side>ForeArmRoll<K>` bone and each piece against the one before (it reads the hand
  against the forearm bone, which then carries six sevenths of the turn), the same in armRead.
- Pictures from the player's place: none taken of R20.

Also left: the kitchen counter's fronts (7fdec45: the joint through the drawer's pull, the "+" behind the 3 o'clock phone)
and the altar frame's photograph (d8d0a99: `have()` reads only the chapter's own keys, the photograph is a reused one) are
fixed in b_world.js and saved, their after-pictures NOT taken (the 3 o'clock view, the counter front, the frame). The
cushions were not re-shot after cushion B's move. Not run: coplanar and clipscan on what THINGS-3 moved (queued on snap-b5,
stopped), the passage frames' clipscan, R15's remaining sweeps (feetscan for Pho and Marcus, lensclip WALK night:u,
walktest, fingerskin). films12 (the keepsake's last frame and the cord's first) was not read. The in-place pictures read:
the altar's five things rest on the new cabinet (3 mm), the balcony's palm, chairs and rack pass by eye.
