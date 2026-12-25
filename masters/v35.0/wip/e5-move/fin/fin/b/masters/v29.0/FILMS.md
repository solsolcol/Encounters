# v29.0 · episode 5 chapter 1 · THE FILMS, FIRST HALF (FILMS-1, M7: CP7.1 to CP7.4 and their CP7.8)

The opening ("Blue hour"), the keepsake, the cord and home: the plan's 9.1 to 9.4, shot by shot. The pictures are
`masters/v29.0/parts/c_yfilm.js` (FILMS1: each film's `begin`, `frame(t)`, `end`, a pure function of the film's clock), the
clocks and the cues `masters/v29.0/parts/z_tail.js` (OP51, KS51, CD51, HM51). FILMS-2's films (the barrier, the endings, the
dawn) are `c_yfilm2.js` and `y_endings.js`. This file is the record: what each shot is and why, what the other pieces take
from here, what is measured, and what is still open. Read with PLAY.md (the play's side of every hand-off).

## 0 · What the other pieces take from here (FILMSAPI, on the stage as `stage.films`)

| name | what |
|---|---|
| `phoStand` | **GRANDMASTER PHO STANDING** (FILMS-2 stands him at the dawn with it). `mkPerson('p5pho', ...)`: episode 4 chapter 5's standing body exactly, every posture law of his (PHO_STAND_HEAD, PHO_STAND_UPRIGHT, PHO_STAND_SHOULDERS, PHO_STAND_SHWIN, PHO_ARM_REST, PHO_KNEES, PHO_ARM_OUT: c_cast.js copies them), his look D (`lookD`), `pace: true` (his walk is paced from his take's own travel). HIDDEN unless a film shows him (`f1Show(P, true)` or `P.hidden = false; P.group.visible = true`). **Never drawn with the seated `cast.pho` at once**: swap on a cut, or in a shot that cannot see either (v24.12). His REST: `Sit_to_Stand_Transition_M` at 5.85 s (the end of his rise: both arms down), breathing round it: `FILMSAPI.helpers.phoRest(t)` answers `['Sit_to_Stand_Transition_M', 5.85 + a slow 0.22 s sway, 0, false]`; pose him with `pose(P, ...phoRest(t))` or walk him with `FILMSAPI.helpers.walk(P, t, t0, pts, v, phoRest(t), ryEnd, { y })`. His TALK: `Talk_with_Hands_Open` (the library's open hands, his head greatly restrained by PHO_STAND_HEAD): `FILMSAPI.helpers.speak(P, t, phoRest(t), [[t0, secs, 'Talk_with_Hands_Open', 0.6]])` (the fourth number caps the talk's weight: his open hands go wide at full weight). His other takes: Walking, Running, Talk_with_Left_Hand_on_Hip, Sit_to_Stand_Transition_M (a chair's sit at its start), Sit_Cross_Legged_on_Floor, Sitting_Answering_Questions, the casts. NO kneel, no wind-up of a thread: a kneel on the floor is the seated `cast.pho` (his cushion's CROSS numbers), swapped in on a cut |
| `helpers` | the films' tools, for c_yfilm2.js to call through the API or by name (they are build()'s): `track` (a shot's keys: eye, aim or yaw/pitch, fp/fd, cut, hold, flow), `walk`, `speak`, `gaze`, `head`, `show`, `vision`, `look`, `lens`, `env`, `carry`, `drop`, `climb`, `phoRest`. **ADDED 27 Nov: `phoBag(P)`** lays his cloth bag (props.phoBag) ON HIS LEFT SHOULDER, its strap's top on the shoulder over the robe and the bag hanging outside his arm (the plan's "his cloth bag on his shoulder"); call it after his pose each frame he is shown. It replaces the hip hanging (photographed: the bag's short strap rose to his elbow and the bag hung through his bare arm); c_yfilm2.js's own copy, `f2PhoBag`, still hangs it at the hip: FILMS-2 may call this instead. **ADDED 27 Nov: `bowlInHands(g)`** sets a bowl held in his LEFT hand (after `kit.hold(g, { hand: 'left', .. })`, each frame the `bowl` hand pose is on) in the lens's own frame: its foot on the left palm (`kit.handPalm('left')`, the hands' camera standing at its scene's origin looking -z), 0.01 m up from it, turned 0.75 rad toward the lens about the lens's across-line (`BOWLCAM1`: `tilt` 0.75, `lift` 0.01), so the water is seen from above. Measured: at BOWLHELD in the left hand's frame the bowl was drawn but below the picture's foot (a phone's screen x -1.69..0.36, y -1.45..-0.67), in the films and the breaking alike. The films' keepsake and cord call it; PLAY's held bowl may call it so the two are one bowl. Every name of mine is prefixed `f1` (no collision with c_yfilm2.js). **CHANGED 27 Nov (FILMS-1, after the first measure): a key's `hold` is solved AT THE KEY'S OWN POSE** (its eye, aim and lens on this screen: `f1Solve`), and a move between two keys eases from one solved eye to the other (`f1Hold` lays the eased offset and the wider of the two solved lenses on the interpolated pose). Before, both keys' pulls were re-solved from wherever the move had got to, and the crane's eye went there and back on its way down (a phone: 9.09, 9.31, 9.05 m along x). A shot with no `hold` is unchanged. **ADDED 27 Nov (FILMS-1): a key may name its own aim and hold for a PHONE, `atP` and `holdP`** (a value or a function, as `at` and `hold`): on a narrow screen the key is aimed and held by them, on a wide one by `at` and `hold`; a key without them is exactly as before. (The keepsake's first shot: from where he kneels his teacher's face and his open hand are 41 degrees apart, a phone sees 25: a phone holds the face, a desk both.) And the films' things held in the hands' pass are never culled (`frustumCulled` off, as the play's own held bowl): the film's bowl was not drawn at all in his hands |
| `props` | the films' own things, made once, each a model the chapter keys: `mkPhone`, `grPhone` (w51phone), `phoBag` (w51phobag: his cloth bag on his shoulder; FILMS-2's dawn carries it with `phoStand`), `keycard` (w51keycard), `handBowl` (the bowl in his hands, drawn in the hands' pass), `clothBottle` and `handBottle` (w51bottle), `spool` (w51threadreel) |
| `driver` | the taxi's driver (the opening) |
| `films` | FILMS1.open, .keepsake, .cord, .home |
| `state()`, `shot()`, `people()` | probes' handles |

- `helpers.float(api, g, place, k, drop, scale)` and `helpers.floatAt` (R17, 30 Nov: KEEP THESE NUMBERS STABLE, PLAY places its
  floating bowl with them): a thing he holds FLOATS on the hands' root (`api.handsRoot`), his arms hidden while it floats,
  no hand drawn; `place` from `floatAt` (lens frame, metres): `bowl` base at (0.043, -0.039, -0.487) tilted 0.75 rad to the
  lens (its water seen from above), `drop` 0.24 m to stand it at the picture's foot (BOWLDROP1), 0 as he looks down into
  it; `bottle` (0, -0.13, -0.42) tilt 0.12; `handCard` (0.03, -0.07, -0.40) -0.35; `handBottleR` (0.02, -0.11, -0.42) 0.1;
  `handPhone` (0.03, -0.10, -0.40) -0.9; `k` 0 under the frame, 1 in its place (risen 0.35 m); `scale` the bowl's
  S.plan.BOWL_S. PLAY takes its floating bowl down before any film starts (the coordinator, 30 Nov). `api.handsRoot` must be
  the engine's hands ROOT (the hands' scene's child that holds his arms), never the scene: the engine draws the hands' pass
  only while that root holds a visible mesh (main.js drawHands, OPT.vmSkip). Since af8c8b7 the helper never hides a light or
  a child that holds one of the films' things shown (a call with the scene as its root, every frame under the cord film,
  had hidden the whole root with the cord's floating bowl in it, and the scene's three lights).
- `helpers.phoHands(P)` (30 Nov): episode 4 chapter 5's HANDS5 fold on Grandmaster Pho standing (phoStand, p5pho), each
  point his old end site RightHandEnd carries given to its own finger's last bone, once per geometry; run when he is ready
  and whenever the opening shows him, and a film of another piece that shows him may call it (idempotent).

## 1 · The contracts with the play (PLAY.md)

- THE CHANT (PLAY.md 1): the keepsake begins Grandmaster Pho's Ratana by a step at 32.0 s on the stage's keeper (`api.stage.chant.begin()`); no film cues it and none lays its captions; the cord does nothing for it (its last verse is the play's, let go before the cord begins).
- THE BEDS (PLAY.md 5): the play's loops are 0 in a film unless the film writes them; each of my films writes `stage.beds.film` every frame (`f1Beds`: flat, night, m2, m3, as shares of the play's own levels 0.55 / 0.5 / 0.3 / 0.26) and null at its end. The street's, the stair's and the corridor's beds are my films' own cues (u51bstreet, u51bstair, u51bcorr).
- WHERE EACH FILM ENDS: the opening on its black (the card over it; play kneels him at STATION.room.at, its own first look); the keepsake on its own view (`c.keep.view`): kneeling, yaw STATION.room.at.ry, pitch -0.95, the lens 50 / 44, the bowl let go by the film at its end (the play holds its own: stage.plan.BOWLHELD, whose numbers the film's bowl uses: one size); the cord on its black (keepFade) with `keep.view`; home on its own view: lying in bed at STATION.night.bed (its eye, yaw and pitch: PLAY.md 2), the lens 72.
- THE BOWL IN HIS HANDS: the film's own copy of w4bigbowl held by `kit.hold(.., { hand: 'left', pos, rot })` at the play's scale (`stage.plan.BOWLHELD`), the engine's `bowl` hand pose; the bowl on the cloth hidden while it is held. Its paint is the play's (PLAY.md 2, 27 Nov): `stage.plan.bowlLook(model, { empty: { value: 0 } })` once it lands (the metal brass, the water and the petals in their own colours), its candle's glint the play's own soft dot (0.56 of the water's radius, at (-0.25 r, +0.2 r), 0.3), so the keepsake's last picture and the event's first are one bowl; the film adds only its ring on the water and, in the keepsake, the three drops of wax falling into it.
- GRACE SEATED BEFORE THE OPENING'S BLACK (PLAY.md 2, 27 Nov): her walk to the sofa (4.15 m) at her path's own length over `OP51.sofaWalk` (4.6 s), her sitting 2.0 s by her rise played backward; the black waits for her (`OP51.black` = her seated moment + 0.7 s), so the film's last frames, in the glass, have her on the sofa where the play keeps her.
- HER PHONE in the cord: the play's own (`things.herPhone`, on the sofa beside her): lit by its message and turned face down by her hand; put back face up at the film's end.

## 2 · The films, as built (each shot: what it is, the lens phone / desk, what it holds)

### 2.1 THE OPENING (OP51; 65.4 s: the plan's seconds where its lines allow them)
| time | shot | lens | notes |
|---|---|---|---|
| 0.0-2.0 | black | | the street's bed; a motorbike; "Case four." |
| 2.0-15.45 | THE CRANE (the one shot not his eyes): from 7 m up over the road, the row's roofline against the deep blue, her lit windows in the lower half; down and in under the five-foot way's ceiling to Marcus by the stair door, seen from up the five-foot way (north of him), so as the taxi's lights come down the street he turns his face to them, and to us; the taxi passes behind the lens's right and draws in at the kerb (13 s), its lamps, its indicator, its driver | 62 / 50 | holds: her two windows at the start; Marcus whole at the end (a desk also sees the taxi's front at its right edge; a phone, a third of the width, holds Marcus). 27 Nov, photographed: the first end stood south of him in the next unit's arcade behind its pillar, on his back, and its pull hunted there and back on the way down (now solved per key: §0) |
| 15.5-24.7 | HIS EYES out of the taxi onto the five-foot way (the eye rising from the seat on the road, over the drain's grating, onto its edge); his teacher a metre ahead in white, the cloth bag on his shoulder, then turned to Marcus a step ahead at his LEFT (off a phone's picture, at a desk's left edge); Marcus comes to meet them under the five-foot way, his face held in the middle as he speaks; he glances up toward her flat (M3); to the stair door | 60 / 52 | his teacher seen only from the cut (nobody gets out under the crane). 27 Nov, measured: the first staging stood his teacher 0.43 m from the lens through Marcus's line (a phone saw the back of his head) and walked the lens through his head at 23.6 s; every head now 0.9 m and more from the lens. HER WINDOWS ARE OVER THE COVERED WAY: from under it Marcus's glance up is toward her rooms, not at the glass (the crane showed the glass) |
| 24.7-34.7 | THE STAIR: the lens at the street door looking up the flight as Marcus (a third of the way up, on its left side) and his teacher (on its right) climb; the street door shut behind once he is two treads up; the tube flickers twice; Marcus near the top stops on his tread, turns a third of a right angle toward the flight's middle and looks back down over his left shoulder at the street door (his face to the lens below), his teacher stopping 0.4 s after him on a whole tread (both feet down); Marcus climbs on, brings his back foot up beside the other on the landing's tread (the closing step) and stands at rest there, his look going along the landing to her door; the lens climbs behind, seven treads and more behind his teacher | 64 / 56 | THE CLIMB is made (nobody has a climbing take): each body's own walk for its arms and upper body, one step a tread, carried up the treads' line, each foot set on its tread by the leg's own two bones (`climbPose`), a grafted shin carried with its leg. 27 Nov, photographed: his teacher's back filled the whole phone picture a metre before the lens, and on a straight flight every head the same height over its tread lies on the stair's line, so the man further up hides behind the nearer: now apart across the flight and along it (`STAIR1`) |
| 34.7-46.7 | THE LANDING at the top of the stair: Marcus's two knocks (a loose fist, its second knuckles to the leaf at the latch side, the thumb up, from 0.4 m), his line; the lock and the old hinge; Grace on her threshold, her line (the look on her); on his teacher's thanks the look goes to him across the lobby (his face and chest held) and stays on him as she steps back and aside into her room unseen, her eyes going past them, down the stairs; nobody walks in under the shot (the lobby is 1.2 by 1.25 m with her slippers in its middle): the cut inside finds them in | 52 / 44 | holds: her head, both hands and the door's edge; then his teacher's head and chest. 27 Nov, photographed: Marcus stood 0.75 m before the lens with his back to it, her door's open leaf hid half her face, his teacher stood in the potted plant, and Marcus walked into her as he went in; then (the second build) his knocking hand stood up flat before his face, splayed, 0.27 m from the door, and the look held on her as she stepped back found the jamb and her shoulder |
| 46.7-63.7 | INSIDE, along her room's north side half a metre behind his teacher's back (he kneels at the low table, spreading his cloth: at the LEFT); he kneels at his place (1.2 s), turns to the black glass by the shutter's edge (1.8 s), the lens narrows on it (66 to 50 / 58 to 44 over 7 s), aimed at the reflected people's middle (1.08 m up the glass): the doorway in the glass, Grace in it facing the room, her reflection facing the stairs; she comes to the sofa (56.0), her reflection turning to follow a beat late, and sits (seated 63.0, in the glass) | | the reflection is down while he walks (from a walking eye the glass would show the room with nobody where he stands: WORLD.md) and comes up as he kneels, looking away from it |
| 63.7-65.4 | black, the card | | M1 (in at 5.5 s, so its held last chord, 57.9 s into it, is under the black) goes down with the picture |

### 2.2 THE KEEPSAKE (KS51; 42 s)
0-6 his teacher's open LEFT hand held out across the cloth to her (a slight push) as he asks for it (a desk holds his face, his hand and her; a phone, which from where he kneels cannot hold his face and his hand at once (41 degrees apart; it sees 25 to 30) and sees only a lost profile of him, holds HER, whom he asks, his hand reaching toward her: `atP`, `holdP`); 6-14 across the table: her hand to her bag, stopped; Marcus (behind the sofa at her right shoulder, against its back in this film: the film's first frame is a cut) leans over the back and lays his hand on the outer top of her shoulder; the packet out (9.0); SHE GETS UP to give it (seated on her sofa and he on his cushion they sit 2.2 m apart across the table, and two seated arms with all the lean a body has reach 1.6 m: measured on the first builds, their hands stayed 1.27 m apart): her rise blended in from her rest (9.3 to 11.3), one step to the table's edge (11.3 to 11.9), bending over it (0.8 rad) with it under her fingers as he leans to it from his cushion (0.75 rad), and their hands meet over the cloth's near half, 0.72 m out from his cushion; the look goes down to the two hands as she holds it out (11.6) and stays on them as it is let go into his palm at 12.5 (the beat on every screen), then follows it in his palm as he draws it back; she steps back and sits again under the insert; 14-22 INSERT from above, the plate (13.9, a cut): his teacher's left hand comes low beside it on his side of it, clear of the lit candle, his fingers to its middle (13.7 to 14.9, `KEEPSET1`), the fingers dip and the packet slides off them onto it (14.95 to 15.35), its sound as it lands (`KS51.onPlate`), his hand away to his knee (15.4 to 16.2); then the packet's red knot a dull glow (27 Nov, read in the code: his hand had gone back to his knee by 15.0 s with the packet still on it, which then jumped to the plate at 15.2, 0.74 s after its sound); 22-32 his teacher turns his shoulders to him (a third of a right angle: a twist of the three spine bones; his look goes the rest: his head alone spoke the line in profile) and asks him to hold the water; his hands lift the bowl into the picture's foot under his teacher's face (the bowl pose whole, the hands' root lowered `BOWLDROP1` 0.24 m in the lens's frame), raised to the pose as his look goes down into it (26.4 to 33.4) (26.0: the cloth's bowl is out of the frame, under his teacher's face, as it is swapped for the one in his hands, painted as the play paints it: §1); 32-42 his eyes down into the bowl: the chant begins (32.0, the play's), three drops of wax SEEN falling into the water (35, 36.5, 38: a pale bead with a short streak, the candle's glint brightening at the middle while the flame is over it, a ring on the water for each), M4's prelude (38); the lens opens to the event's 50 / 44 as the brief comes. Every look and every lens at Grace is at her face, 1.02 m up as she sits (27 Nov: they were at 0.65 to 0.72 m, her chest).

### 2.3 THE CORD (CD51; 58.7 s with the measured lines)
0-8.6 INSERT, his eyes down, kneeling up and leaning in to watch (`UNTIE1`: from where he kneels the incense's sticks stood across the packet): the bowl at the picture's foot, held whole, his right fingertips at its rim (the hands' root lowered `BOWLDROP1` 0.24 m; measured by share, the pose at 0.55 put the bowl's brass side over the picture's lower half, and at 0.25 left his right hand hanging open over it), his teacher bent and turned a little to the packet on the plate, his palms down over it, his fingertips on it, untying. THE SNAP at 8.6 (the knot's glow out, the string's crack, Spirit Vision opened by the film for 3 s); the wisp of red (26 thin glowing pieces on a low curve, its tail fading; a SPIRIT, ctx.spirit, the play's red line's look, so it keeps its red in the Spirit Vision the film opens, which turns the world black and white) leaves the knot at 8.65, crosses the table toward him with the whoosh and is at him at the rim of the bowl floating at the picture's foot at 9.0 with the glassy ring (`WISP1`: 0.35 s across, its head held 0.5 s, gone by 10.1), one ring spreading across the bowl's water from 9.15 (under the vision, his hands' pass is drawn over its spirits: over the rim, not under it); the faint ring round his wrist is not drawn (R17: no wrist is). All of it on the film's clock, as its sounds are: the story's slowed clock (`cordTau1`, 0.35 from 8.0 to 12.0) only slows the wisp's curl now (30 Nov: the wisp on it left the knot a second after the snap and reached him 1.8 s after its ring), and the people were never slowed (from the first build: the plan's slow motion is the wisp's and the lens's only); the lens narrows 38 to 32 / 32 to 27 across the slow. 12-24 across the table: Grace's long breath and her crying (her written take's early window only; her hands to her face each to its own side: given the other way they crossed at the wrists before her chest), Marcus on one knee at her right in front of the sofa, turned to her knees (`CORDMK1`: at 0.12, 0.15 he knelt into her legs, the sofa's front and her phone, clipscan); he rises on the cut to the two of them (38.5). 24-32 INSERT from above and behind her right shoulder, over the sofa's back (not his eyes: his hands and the bowl hidden, held): her phone on the cushion beside her lit, buzzing, turned face down by her hand (27 Nov, measured: the first insert stood between her face and Marcus's, 0.5 and 0.4 m from them). 32-38.4 INSERT from above: his teacher's hands binding the packet, the spool beside it, as he speaks to her. 38.4-47.2 his eyes: his teacher's words to Marcus, Marcus's answer, her small thank you, the two of them (Marcus rose under the insert and stands behind the sofa at her shoulder): the camera on what the words are about (v21.30; the plan's table has these lines over the insert). 47.2-55 the bowl handed to his teacher (his hands go down out of the frame with it; his teacher's shoulders turned to him to take it, square to the cloth for the pour), the pour and the cork on the cloth before his teacher's right knee (`CB1` 0.70, 1.36; his hand on the bowl's near rim, held off the bottle by the bowl's width so its far rim pours into the mouth; the bowl the size it was in the student's hands, set down at the cloth's bowl's place and kept there; a phone looks at the pour, his teacher's face 31 degrees off it, a desk holds both), the bottle held out to him on his palm below his teacher's face (`GIVE1`, on the line of his look: held out to 1.04, 0.74, 1.62 it stood 34 degrees off it, out of a phone's picture; the palm by his hand's own measure: his seated body has no finger bones), his hands take it (the `bottle` pose, the bottle in the hands' pass); his look drops to his hands, the bottle and his wrist (1.2 s down, 1.0 held, 1.2 back: the first drop turned at 136 degrees a second) and back to his teacher. Black.

### 2.4 HOME (HM51; 56.4 s; 11:52 PM)
0-5.6 the corridor at a walk (about a metre a second, one unbroken move: `flow`), the window at its end with the city in it, turning left to his door and the keycard's reader as he comes to it; 6.2-7.9 the keycard, the lock, the door on his dark flat and the city through the glass; 7.9-11.8 in at a walk, his shoes left at the door (soft steps on his tiles), the turn to his altar laid along the last metre and a half; 11.8-17.2 his altar: the bottle set beside the candle (12.9), his palms together (14.5, the engine's `pray`), a moment's stillness; 17.2 (a cut: the first build walked him 3.4 m from the altar to the table in 2 s, looking at the floor) the last two steps to the dining table, his phone on its charger (19.2); 24-28.4 the bedroom: the bathroom door open on its light, the shower; 28.4-31 the bed's edge, looking out of the bedroom door at the city's glow; 31-34 he lies down (eased 1.5 s): the ceiling, the air-conditioner's small blue light; 34-40 INSERT: the bedside clock, 11:58 (its digits a picture on the clock's own face); 40-49.5 the ceiling in the dark, his eyes closing (two dark lids from the top and the bottom of the picture, a faint warm glow between, never full black), his thought, the clock ticking, the pressure's tone rising; 49.5 cut to silence as his eyes open: the ceiling, held; his head turned slowly on the pillow to the clock, 3:00 (2.0 s); back across the ceiling over him and down the far side to the room, one unbroken roll of his head (`flow`), the play's lying view (the first build whipped his look 225 degrees a second as he woke).

## 3 · What is still open (each said in the report)
- The cord's music: M4 is one 102.9 s piece whose snap (70.9 s in it) belongs at the cord's 8.6 s; a film's cue plays only from its start, and the keepsake's cue dies at its end. So the cord has no M4: the chant (the play's last verse), the effects and, after the snap, M2 warming. NEEDED from SOUND (the coordinator's): M4 from 62.3 s as its own cue (its last surge, the snap at 8.6 s into it, the warm chord at 10.15 s), about 40 s.
- DONE 30 Nov (THINGS' w51wrapped, db7c98b): the red-corded packet is changed for the one wrapped in white ON THE CUT to
  Grace and Marcus (38.4 s: v24.12; a96d2e2); the film's end gives the play its packet back. Its binding is not shown
  (R17). Photographed on a desk at 34 s, the plate stands at the lower left of his eyes on Grace (a phone's picture is
  under it), where the first swap (at 34 s) turned it white in view; the cut's pictures queued (scratch m49/d). Seen
  white afterwards only on a desk: no later shot of a phone's picture holds the plate (48.4 and 56.4 photographed). WAS: "Pho wraps the packet in white cloth and binds it with white thread" (the cord, 32-38): there is no model of the packet wrapped in white; the insert shows his hands binding it beside the spool, the packet as it is. NEEDED from THINGS (the coordinator's): the packet wrapped in white cloth and bound with white thread (one picture, one Meshy model; or, at Chad's R13 of 27 Nov, made in code if it can be made to look as real at the insert's distance, about 0.7 m). No model is made now (no Meshy key on this machine). Until it lands the insert shows the packet's red cord whole after it has snapped (photographed at 35 s): his teacher's palms down over it hide part of it.
- DONE 30 Nov (THINGS' w51keydish, db7c98b): his key dish stands on his dining table 0.2 m from his phone (HX + 0.30,
  0.693, -0.07; a thing of his flat from then on), and his keycard comes down into it on the keys' sound (20.45 to 20.95
  s) and stays there (R17: no hand). It lies as keys do in a small bowl, from both files' measures (7a7eddd): the keys' end
  on the dish's floor, the tag up across the near lip and out over it, 15.4 degrees; laid flat, its tag had gone through
  the dish's side (photographed at 21.2 s). Viewed full size on a phone (scratch m44/p/home-phone-020.60, mid-air;
  m46/p/home-phone-021.20 and -022.00, lying in it). WAS: the keys "in a bowl" (home, 21.0): there is no bowl for his keys by the door; the sound plays, the hand is out of the frame (a simple dish R13 would let THINGS make in code).
- His towel round his neck (home, 24-34): first person, never seen; left out.
- Grace's long breath out and her quiet crying (the cord, 12-24) have no sound of their own (the plan's 11.4 lists none; the game has only a man's breath, u51exhale and u51breath): the stretch is held by the room's bed and M2 warming after the snap.
- HIS CLOTH BAG is left off in the opening (55be123, the coordinator's call on FILMS-2's clipscan: hung on his shoulder it
  went through his arm and his side, 1,092 crossings at her door and 1,639 on the five-foot way; a rigid bag cannot hang
  clear of an arm that swings, opens and hangs at his side, and nothing in these films is taken out of it). The plan's
  9.1 "the cloth bag on his shoulder" is not drawn.
- DESK ONLY, put to the coordinator (a phone's picture is clear of both): the pour (47.2 to 50.6) shows his right hand on
  the bowl's rim at the picture's right edge (the R15 sweep read the grip a touch, 29 crossings; his seated body has no
  finger bones); his eyes on Grace (26.45 to 38.4) hold his teacher's hand binding the packet at the lower left edge. Each
  can be framed out on a desk only by moving its subject to the picture's edge (measured from the pictures: his hand 8
  degrees from his face at the pour).
- Leads for other pieces, not mine to change (listed): the crane's lit windows read cool, not the plan's "warm amber" (WORLD's light); the reflection in her glass reads as a room seen through a window more than a reflection (WORLD's `reflect`: the pane over it is faint).

## 4 · Measured (27 Nov, FILMS-1's fresh session; tools/probes/e5c1films.mjs VIEW=both MODE=seek STEP=0.1 on a working build, then tools/probes/e5c1bounce.py, which runs framebounce.py on each shape; my scratch's near.py reads the lens's distance to every shown head and hip from the same rows)
- No shot's aim or fit rides a LIVING head (every lens and every hold reads a person's group, `f1Head`, a smooth function of the film's clock), so filmlive.mjs is not owed for these four films.
- THE FIRST BUILD, measured before anything moved (rows every 0.1 s on both shapes; the faults found, each fixed in §2):
  the opening: the crane's eye went there and back (a phone: 9.09, 9.31, 9.05 m along the street at 4.5 to 7.0 s; a desk:
  7.07, 7.82, 6.61 m across it at 9.5 to 12.5 s, 1.68 m a second at 11 to 12 s) and ended behind the next unit's pillar on
  Marcus's back; the lens 0.43 m from Grandmaster Pho's head from 16.7 to 21.0 s (a phone saw the back of his head through
  Marcus's whole line) and 0.05 m at 23.6 s (through it); his back filling the picture on the stair (0.68 m from his hips);
  Marcus 0.74 m on the landing, the door's leaf over half of Grace's face. The keepsake: no fast or there-and-back move
  outside its cuts. The cord: the phone's insert 0.36 m from Marcus's head and 0.48 m from Grace's; the look to his wrist
  136 degrees a second. Home: 2.1 m of walk in 0.6 s into the room (4.2 m a second), 3.4 m from the altar to the table in
  2 s with the look on the floor (pitch -69 degrees, 78 degrees a second), the wake 225 degrees a second.
- THE SECOND ROUND (27 Nov, afternoon: every beat photographed full size on a phone, 780 x 1688, and a desk, 1280 x 800;
  rows every 0.1 s on both shapes; each fault fixed in §2 and photographed again). The opening: his teacher missing from
  every picture before the cut inside (shown only by the film's first step, so a seek back from past the cut found him gone:
  now shown on every frame before it); the crane's first frame cut her nearer window at a phone's edge (now square to the
  two windows' middle, 3.5 m back: both whole); the phones stood across the hand like a book (now flat in the palm by the
  hand's own measured axes); Marcus's look back down the stair bowed with no side to turn to (now a turn on his tread and
  his head over his left shoulder); his teacher stopped between treads with a foot in the air (now on the thirteenth,
  both feet down); Marcus stood 2.6 s at the top in mid-stride (now a closing step and his rest); the knock was an open
  hand splayed before his face 0.27 m from the door (now a loose fist from 0.4 m); the look held on Grace as she stepped
  back found the jamb (now it goes to his teacher on his line); her stand-in place before she shows swung the look 13
  degrees in a tenth of a second (now her own place); his teacher's bag hung through his bare arm (now on his left
  shoulder). The keepsake: the bowl in his hands was drawn but never seen (2 draw calls, 33,000 triangles, its box below
  a phone's picture: x -1.69..0.36, y -1.45..-0.67) and now sits on his palm in the lens's frame; their hands stayed 1.27 m
  apart at the handoff and now meet (her wrist and his 0.26 m apart, her fingertips over his palm, photographed); his
  teacher's line to him was said in profile (now his shoulders turn); Marcus's hand stopped 0.3 m short of her shoulder
  (now he stands at the sofa's back and leans); the packet lay on the back of her hand and then on his wrist (now under
  her fingers, then on his palm: his seated body has no finger bones, and the palm is found by the hand's own measure).
  The keepsake's rows on a phone: no subject's drawn size jumping on screen and no look faster than 90 degrees a second
  outside its cuts; the nearest a head comes to the lens is his teacher's, 0.67 m, beside it, off the picture, as the
  plate's insert looks down. The cord: his hands and the bowl were drawn in the two inserts that are not his eyes (now
  hidden there); the bottle stood 5 cm under his teacher's wrist (now on his palm); his teacher's wrist bent back 105
  degrees holding it out (jointscan; now eased).
- THE THIRD ROUND (27 Nov, evening, with the plate moved within his teacher's reach, PLAY's 45cf36d; pictures full size on a
  phone, rows every 0.1 s on both shapes, clipscan every 2 s round the lens). The cord: the plate crosses nothing (its
  neighbours the candles, the bottle's spot and the packet); his teacher's fingertips stood 1 to 2 cm in the packet (now on
  it, palms down); Marcus knelt into her legs, the sofa's front and her phone (2,000 to 3,800, 1,900 and up to 2,000
  crossings: now in front of the sofa at her right knee, rising on the cut at 38.5 where the rows saw him jump at the
  insert's edge); the steadying hand through the bottle (287) and the bowl set down through the incense sticks (61), both
  moved with the pour. THE BOWL IN HIS HANDS, measured by the pose's share (scratch f1bowlk.mjs: the bowl's every point in
  a phone's picture): its top edge at -0.61 of the half-height at 0.1, -0.07 at 0.55 (its brass side then filled the lower
  half of every shot through his eyes, photographed), +0.47 at 1; held whole and lowered 0.24 m it stands at the foot with
  his right fingertips at its rim (photographed). The cord's rows on a phone and a desk: the lens reverses only at its cuts
  (12.0, 32.0, 38.5); no subject jumps on screen outside them but Marcus's rise (moved); the look's fastest is the cut at
  47.2 (thanks to the pour). The lens comes nearest a head at Grace's, 0.68 m, beside it off the picture in the insert
  over her shoulder. Every film's cues (scratch vscan.mjs, the films walked with a stub language): no voice over another;
  every stretch of 1.5 s or more without a voice is held by the room's beds and music (the keepsake's 3.6 to 23.0 by her
  flat's bed, M2 and M3 under the pull; the cord's by the bed and M2 warming after the snap; home's by M5, the clock and
  the pressure's tone, its silence at 49.5 the designed one with the clock).
- THE VOICES, 30 Nov: tools/probes/voicescan.mjs now counts a line's phone copy (`<id>tel`) as a voice (before, a voice
  heard through the phone was invisible to it) and walks a helper's own chapter (CHFILE). Run over e5c1 (my four films and
  FILMS-2's four endings, scratch voicescan-2w.txt): no voice over another; the stretches without a voice as before.
- CHAD'S R15 SWEEP ("check for all kinds of clipping", 27 Nov night: clipscan every 2 s round the lens, the shared limbclip.js
  on every row (it read this chapter's people from 9805545), people-centred clipscan outdoors and in the hands' pass, feet,
  the lens against the solids). THE CORD (build of HEAD 9eec7bc and mine): her phone turned face down lay in the cushion
  (908 crossings: now turned about its own lowest face); his teacher's fingertips 1 to 2 cm in the packet (300 to 600: raised
  2 cm); bent 0.75 rad, his chest met the incense sticks' tips (40 to 52: 0.68); Marcus's right foot 2.4 cm in her right
  shin with her feet out 0.32 m (PLAY's d3f65f4: his kneel moved out); his talking hand 25 cm in the sofa's back (now z
  -1.12); the pour's bowl at his teacher's grip, a touch (29). Left, PLAY's: Grace seated against the seat's top (886, a
  2 cm band under her thighs). THE VISION at the snap opened to DATA.vision.rmax (75f0be6, as FILMS-2's F2VR): photographed
  at 9.6 s, the whole picture inverted, no edge. THE KEEPSAKE: at the handoff her front foot and shins 10 to 13 cm in the
  coffee table's front (1,669) and her free hand through the lit candle2 (64), stepping to 0.55 (now 0.43); her fingers in
  the packet under her palm (1,023: held 1.5 cm lower) and his teacher's in it on his palm (295: 1.3 cm higher); her body in
  the sofa 16 to 20 s (1,832, under the plate's insert, which cannot see her), 642 from 22 s; the limbs' check's "in solid"
  on the sofa while she rises and sits and on Marcus's arm over its back is the sofa's solid box (0.9 m over the whole seat),
  not its surfaces: clipscan's mesh pairs are the measure there. The set-down photographed (15.3 s: the packet sliding off
  his fingers onto the plate, his hand beside it); the bowl lifted, his right index fingertip dips into the water inside its
  rim (30 s: the engine's `bowl` pose with bowlInHands, shared with PLAY's breaking: listed). Each fix measured again on the
  next build (scratch m26k).
- R15 SWEEP, HOME AND THE CRANE (before R17's floats; scratch m25h, m25o): the limbs' check clean in both (564 and 156 rows).
  Home's clipscan (every 2 s round the lens) finds only the world's: his altar cabinet through the Buddha figure (894) and the
  framed photo (307) standing on it, and the corridor's wall pieces through two of its lamps (104 to 503): WORLD's and
  THINGS' placements, listed. NOT YET RUN on the latest build (the week's limit stopped it, 27 Nov): the opening from 15.5 s,
  the cord and keepsake again after R17, people-centred clipscan outdoors, feet, the lens against the solids, joints at the
  kept hands (queued: scratch m31/joints.json), a desk's pictures. R17's pictures viewed full size: m31/cord-phone-003.00
  (the bowl floating at the foot, no hand on the packet), m31/cord-phone-016.00 (her hands to her face, each its own side),
  m30/keepsake-phone-027.00 (before the bowl rises; his teacher's resting hand).
- JOINTS, by jointscan.mjs's own measure (its MEASURE read and run at the films' moments: my scratch f1joints.mjs). Marcus's
  knocking hand: curled by +1.3 its fingers bent backward 58 to 69 degrees (the curl's sign turned, measured again). What
  stays, not mine: the player's own hands in the engine's `bowl` and `bottle` poses read out of a real hand's range in
  every pose and at rest (fingers sideways 37 to 72 degrees, a ring finger folded 177), Marcus's and Grace's resting hands
  a little spread (13 to 20 degrees between fingers), and the reflected people in her glass with forearms wrung 116 to 175
  degrees (WORLD's reflection bodies): listed in the report.

## 5 · Every hand on screen, and its verdict (Chad's R17, 30 Nov: "Either fix them, or skip the unnecessary ones ... you dont always have to show the first person hands grabbing something, and can just show the object floating as being picked up")
KEEP: the hand is the moment and is posed as a real hand holds it (jointscan, scratch m31/joints.json; photographed full size).
FLOAT: the thing moves on its own, no hand drawn (`helpers.float`). CUT/TURN: the picture turns or cuts away from the hands.
His own (first person): the engine's `bowl`, `bottle`, `reach`, `place` and `pray` poses read out of a real hand's range
(fingers sideways 37 to 72 degrees, a ring finger folded 177: section 4), so NONE of his hands is drawn in these films.
- The bowl lifted (keepsake 26 to 42) and held (cord 0 to 47.2): FLOAT, at the picture's foot, its water from above, raised
  whole as he looks down into it; S.plan.BOWL_S (pictures m30/keepsake-phone-027.00 before it rises, m31/keepsake-phone-
  028.50 and -035.25, m31/cord-phone-003.00). The coordinator's call; PLAY's breaking floats it with the same numbers.
- THE WISP (the beat that sets up three o'clock, v21.17): a thin ribbon of red light from the knot across the table and
  down the picture to the rim of the bowl he holds at its foot, its head held there half a second as its tail fades, then
  gone (no wrist of his is drawn: the faint ring once laid on it is held at zero). Viewed full size on a phone (scratch m41/p,
  f2p): 9.0 the ribbon whole from the knot to the bowl's rim; 9.35 its tail fading, its head bright at the rim; 9.7 the head
  alone, fading. Found on the way, all mine and fixed: it ran on the slowed clock and reached him 1.8 s after its glassy
  ring (d0b5e64); as sprites in the world the vision drew it grey (4d54fc2); as round beads it read as a string of red balls
  (c01206e); PLAY's float call hid the bowl it ends on (af8c8b7); at 8.8 its high arc read as an upright stroke on the
  packet (8c3882d: the arc lowered; its pictures and the desk's queued, scratch m44).
- The bottle taken (cord 52 on): FLOAT before him; his look drops to it and back (m31/cord-phone-053.00).
- The keycard at his door (home 5 to 6.6): FLOAT to the reader (viewed, m31/home-phone-005.80: the card and its keys go to
  the reader; the card is seen nearly edge on).
- The bottle set beside his altar's candle (home 11 to 13): FLOAT down to its place, where the altar's own is shown
  (viewed, m31/home-phone-012.80: the corked bottle before the altar, the Buddha and the candle. Seen there, not mine: the
  altar cabinet's red top and back torn with ragged black holes, and the figure sunk into it: clipscan 894).
- His palms together at his altar (home 14 to 16): CUT, heard (the palms' sound) and not drawn (m31/home-phone-014.60).
- His phone on its charger (home 18 to 19.5): FLOAT (viewed, m31/home-phone-019.20: it lies on the dining table; no charger
  or cable is seen there: WORLD's). Lying down: nothing in his hands, none drawn.
The others':
- Grandmaster Pho standing, his right hand (opening 15.5 to 46.7; FILMS-2's dawn): KEEP, its fingertips each carried by
  their own finger again (episode 4 chapter 5's HANDS5 fold, copied number for number: 7acccaa). Proved in the page (scratch
  m43/hands, f2r): the old end site RightHandEnd carries 0 points in his three meshes after the fold; the console's HANDS5
  line, 1,083 points moved (Index 301, Middle 239, Pinky 205, Ring 217, Thumb 121). The films show that hand nearest at 16.0
  s (out of the taxi, about 1.5 m, at the picture's lower right edge): photographed full size on a phone with a 7 degree
  detail from the same eye, the fingers together and a little curled, no fingertip out. Chapter 5's fold moved 89 points;
  this file's end site has a share on 1,083 (mean 0.14, 287 over a quarter, many whose main bone is a knuckle or the hand),
  so at the coordinator's call (928fbf4) each share goes to the bone its point lies along: to the hand 57, to bone 1 435,
  bone 2 212, bone 3 379, the end site 0 (scratch m46/curl.log). No take of his bends these fingers here (every finger
  track keeps the bind: none past 1.5 degrees), so on screen both rules are the same picture (the 7 degree detail at 16.0 s
  again, m46/hands, viewed full size); a synthetic strong curl measures the difference (scratch m46/curl2.log): every right
  finger bent from its bind about the hand's own flexion axis (across the finger's line and the palm's normal; no take
  gives one), bones 1/2/3 at 70/90/75 degrees and the thumb's at 30/50/70, every tip going toward the palm (2.2 to 7.2 cm, no
  finger turned the wrong way); of the 492 knuckle and palm points, the worst moves 0.75 cm (0.65 toward the tip) under
  chapter 5's rule and 0.41 cm (0.36 toward the tip, along its own bone 1) under this copy's; the fingertips themselves
  follow their fingers by up to 11.8 cm under both (the fix itself). Chapter 5's own copy is left as it is (an old chapter).
- Grandmaster Pho spreading the cloth (opening 46 to 48): KEEP, palms DOWN smoothing it (they were turned up), fingers flat
  as his seated body has them (no finger bones) (m31/open-phone-047.00).
- His open hand held out to her (keepsake 0 to 13), the packet laid in it (12.5) and slid off his fingers onto the plate
  (14 to 16): KEEP, an open hand palm up, fingers flat (m30/keepsake-phone-003.00, -012.00, -015.30).
- His fingers untying the cord (cord 0 to 8.6): CUT. He chants with his hands at rest and the cord gives way by itself at
  the snap (a hand without finger bones cannot pick at a knot; photographed, they hung by the packet) (m31/cord-phone-003.00).
- Binding the packet (cord 32 to 38.4): CUT away from the insert to his eyes on Grace (his words to her) and then Grace and
  Marcus; it also no longer shows the packet's red cord whole after it snapped (m31/cord-phone-034.00).
- The pour and the cork (cord 47.2 to 50.6): TURN, heard, his teacher's face and shoulders seen, his hands under the
  picture (a desk aimed a little away from the pour) (m31/cord-phone-048.40).
- The bottle held out on his palm (cord 50.7 to 52): TURN, his hand under the picture, the look on his face as he says "For
  your altar" (jointscan, m31/joints.json: his wrist bent 102 degrees holding it out); the bottle floats up before the
  student as he takes it. Pictures and joints queued on the last build: scratch m33.
- Grace's hand to her bag (keepsake 6 to 9) and the packet held out and let go into his palm (11.6 to 12.5): KEEP, the
  handoff is the moment (her fingers 1.5 cm clear of the packet: section 4) (m30/keepsake-phone-009.00, -012.00). Her
  fingers closed on it by f1Curl (0.55 rad; her bones were found by the library's curl too): jointscan at 12.0 s, no flag
  on her (scratch m55); fingerskin on her file's left hand: every finger's end carried by its own last bone.
- Her hands to her face as she cries (cord 13 to 24): KEEP, each to its own side (they had crossed at the wrists)
  (m31/cord-phone-016.00).
- Her phone turned face down (cord 26.7 to 27.2): TURN, the insert over her shoulder cut back to his eyes before her hand
  comes; she turns it in the wider shot (m31/cord-phone-026.80).
- Marcus's open hands as he kneels by her (cord 12 to 37): KEEP, by jointscan at 20 and 34 s, no flag on him or on her
  (scratch m46/joints.log); photographed full size on a desk at 16 and 34 s (m46/d).
- Marcus's hand on her shoulder (keepsake 7 to 13): KEEP (m30/keepsake-phone-009.00). His knock (opening 34.5): KEEP, a loose
  fist, its knuckles to her door. MY MISREADING, corrected: m30's picture, which I had called a loose fist, shows his phone
  still in his raised hand, laid flat on her door (a seek past the climb never hid it: 781576c hides it on every frame from
  the landing on). HIS FINGERS, 30 Nov (FILMS-2's item: the library's curlFingers): his take holds his right fingers bent
  BACKWARD 27 to 44 degrees, and the library's curl laid on it left them back 44 to 67 whichever way it turned (jointscan).
  So the films curl with their own f1Curl (7972b8f to b4a95ba): each finger set from the file's straight bind turn, drawn
  toward the middle finger by 0.85 of the file's spread, and bent about a hinge square to its own line (the palm's side as
  jointscan reads it), the knuckle, middle and end joints sharing 0.8 / 1.6 / 1.3 of it; his knock 0.8 rad, the rest of
  the time both hands 0.35; at the knock his hand's line raised to 30 degrees and the forearm's turn shared between its two
  ends (f1RollHalf). jointscan at 35.0 and 35.6 s: NO FLAG on him (his right fingers 45 to 68 / 34 to 56 / 34 to 53 degrees,
  spread 21 to 24, the wrist 8 to 14 toward the little finger, its roll 26 to 30, the elbow's 15 to 25; his left a resting
  curl, spread 15) (scratch m55/joints.log); fingerskin on his file: every finger's end carried by its own last bone. The
  steps there, each measured: the palm's side taken as the floor curled them backward 85 to 95; one hinge for all fanned the
  middle and ring 38 to 51 apart; one share for each joint left the middle joints 15 to 34 and the knuckles too steep.
  Pictures on a phone and a desk queued (scratch m55). His phone in his hand under the crane: KEEP, flat in his palm, far.


## 6 · WHERE IT STOOD (30 Nov, when the coordinator took the chapter over: R20, then R21 to R26; nothing below is proved)

Saved as work in progress, not proved, in masters/v29.0/parts/c_yfilm.js; z_tail.js and b_world.js untouched.

- R20, DONE IN CODE, NOT WIRED, NOT MEASURED: `f1Flat(P)` and `f1FlatAll()` (after f1RollHalf). Each finger bone turned
  by the shortest turn onto the line from the wrist to the middle knuckle, in the palm's plane as jointscan reads it, and
  square to the palm's facing as each finger's own knuckle sees it (so jointscan's knuckle reads 0); a last bone with no
  end bone laid by its own Y as jointscan reads it; end bones and thumbs at the body's bind (`bindLocal`). To finish: call
  `f1FlatAll()` last in each of the four films' frame() (before f1Levels), then jointscan every half second of all four
  (every finger joint 10 or less, neighbours 6, the wrist 15, nothing flagged) and fingerskin.
- R20, NOT DONE: the knock still lays the fist (openMarcus1: handTo, f1RollHalf, f1Curl, about line 889 to 902): take
  them out, the knock heard (cue u51knock at T.knock - 0.82, its knocks at T.land + 0.6 and + 0.89) with the shot off
  his hand (the 'land' key aims at -2.95, 1.38, -2.12 at 52 / 44 degrees, which holds his hanging hands: aim it higher,
  or the knock before the cut). The handoff still curls her fingers (keepGrace1, f1Curl): planned, her left palm up and
  flat from the bag's mouth (the packet eased onto it at T.pull + 0.3), laid by handTo through her rise to the meet, his
  palm a little lower and nearer him, at T.give her palm tips and the packet slides into his (keepPacket1), f1RollHalf
  for her turned forearm. Grace's phone at her door (openGrace1, f1Carry grPhone): agreed to go, still there. Her hands at
  her face (cord) and Marcus's on her shoulder (keepsake) not measured flat; the phone turned face down under her flat
  hand (cord, T.phone + 2.75) not measured against its sweep (planned: her hand 9 cm over it while it turns, then down
  onto its back). Seated rests: PLAY's MARCUS_FLAT and GRACE_FLAT reach the films through pose()'s restHandsLay and
  thumbTick's handsFlat, which runs after a film's frame; its CURL_STAND curled Marcus's standing fingers in my films
  (14, 26, 11 degrees), told to the coordinator for PLAY.
- R21, MARCUS'S PHONE: DONE (mkPhone hidden on the five-foot way, both f1Carry calls gone).
- R21, PHO'S THANK-YOUS: not done. ph51o1's take is the coordinator's to trim; the clock follows SECS. ph51o2's cue
  (z_tail.js, sfx(T.ph2, 'ph51o2')) and openPho1's f1Speak at T.ph2 are still there. Today's clock: land 34.70, knock
  35.30, mk2 36.20, lock 37.52, gr1 38.92, ph2 41.43, inn 46.70 (= land + 12; ph2 + 2.13 + 1.3 is 44.86). Planned: ph2
  kept as "she steps back", her eyes past them down the stairs at ph2 - 0.3, her step back from ph2 + 1.0 with her
  slippers (u51tile), the two 'pho' lens keys out (the look stays on her), the flat's bed up as her door opens, and inn
  = max(land + 8.5, ph2 + 1.7), about 43.2.
- R21, THE DOOR THROUGH GRACE: measured only. The leaf's pivot is b_world.js's (FRONT.x0 - 0.075, HER.door.hingeZ),
  herDoor(k) opens it 92 degrees into her room toward its -z wall; she is shown at T.lock + 0.2 at OPEN1.land.grace
  (-2.8, -2.3) while the leaf opens over T.lock + 0.15 to + 1.45 (0.86 of the way), so it sweeps where she stands.
- R21 THE CLIMB FROM ABOVE, R26 HIS LEGS OUT OF HIS ROBE ON THE STAIR, R22 THE SLIT, R23 THE COPLANAR PAIRS: not started.
- CP7.8 on the build before R20 (snapshot f3d, scratch m55): phone and desk pictures taken; the sweeps not run (stopped).
