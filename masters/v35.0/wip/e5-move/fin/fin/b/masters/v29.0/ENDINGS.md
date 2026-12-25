# v29.0 · episode 5 chapter 1 · THE FILMS, SECOND HALF (FILMS-2, M7: CP7.5 to CP7.7 and their CP7.8)

The barrier (with CLOSE THE CIRCLE inside it), the four endings and the dawn: the plan's 9.6 to 9.11, shot by shot. The
pictures are `masters/v29.0/parts/c_yfilm2.js` (END2, reached as `stage.films.ends2`: each frame a pure function of the
ending's clock, v6.4), the clocks and the cues `masters/v29.0/parts/y_endings.js` (EN2: each ending's own beginning, then
THE BARRIER from `b0`, then THE DAWN from `d0`, all on one clock built by tl() from SECS, so a measured take moves
everything after it: v5.15). The four scenes are ONE function with its letter (`mkEnding2`), so the engine's reading of
any scene's source finds every cue of all four (main.js cuesOf, the warm scan). This file is the record: what each shot
is and why, every number's reason, what is measured, what is still open. Read with FILMS.md (FILMS-1's half and its
FILMSAPI) and PLAY.md (the play's side of every hand-off).

## 0 · Where each ending begins and what it is given

- It begins where the decision leaves him (PLAY.md 2): standing at his dining table (`STATION.ask.at`, 300.4, 0.65, yaw
  0.3), his phone in his right hand, the pressure held on the picture at the play's value (0.35 to 0.75). The first key of
  every ending is the decision's own view (`f2From(s)`, the engine's snapshot): nothing jumps.
- The play gives back at the ending's first frame its hold on the sound, the heart and the lens (c_play.js fxTick,
  `night5.handed`); the ending lays its own pressure (`kit.press(k, { cine: true })`) from the play's own value
  (`stage.info().story.pressure`, `F2.p0`), its own beds (`stage.beds.film`: the play's night beds as they would stand at
  that pressure, `f2NightBeds`), its own Spirit Vision (held by the film's clock: `kit.vision({ r })`).
- The four lines under the cards are the engine's (`sayPrefix` 'zv51': zv51A to zv51D, the plan's 9.10); the lesson card is
  DATA.core (the plan's 9.11, its default: line 1 with line 4 under it).

## 1 · The four endings: each a whole story (v21.30)

Each tells what he does, how it is answered, what it costs or gives him, and what he understands; four KINDS of answer,
four scenes (the plan's 9.6, 9.8). The lines are the plan's (§10), voiced; none is new.

| | what he does | how it is answered | what it costs or gives | what he understands (dawn) |
|---|---|---|---|---|
| A (best) | calls at once: his thumb on the name, two rings | "I'm here. Tell me what you feel." / "Listen to me, and do exactly what I say." | the night is shortest; the barrier holds | "You called at once. That is the first protection: knowing when something is more than you." |
| B (good) | lays the phone face down ("Let him sleep."), sits with his palms together; two waves, his sight forced open on the threads at his feet; 3:41 on the oven; on the floor against the sofa, a slit of picture; crawls to the phone | "How long has it been like this?" "Forty minutes. Why did you wait?" ... "You held the water for her. Now let me hold it for you." | forty minutes; the threads already round him, the gold pushes harder | "A student who won't wake his teacher is protecting the wrong person." |
| C (bad) | "It's a migraine.": at his counter, his hand down to the drawer and up with the strip of pills before him, one to his mouth, the tap; the sofa, a cushion over his eyes (its head on the sofa's arm turned a little to his glass: under the cushion's lower edge, a sliver of the room, the top of his glass doors and the city's night); a wave, the glass ticking; his sight opens by itself on his red footsteps ending at the sofa and the threads at his feet; he sits up with the phone as the call connects and listens facing his glass | 3:22: "Tell me." ... "This is not a headache. A headache does not follow you home." | the pills did nothing; the threads already at his feet | "Don't believe too fast. Don't dismiss too fast either. Look first. Then ask." |
| D (worst) | opens Spirit Vision on purpose, follows the threads to his balcony door, slides it open; one thread turns like a head and lunges: a band of red light round his left wrist, the picture crushed to a slit; tears himself back in, on his knees | "I'm here." "It's outside. It's looking for me." "Then stop looking for it. Sit down. Now." | the band burned off by the gold (a white flash, a hiss); a red mark left on his wrist | his teacher sees the mark: "You went to a stranger's door and knocked. It answered." ... "Curiosity is not courage." and ties the white thread over it |

Their clocks (y_endings.js EN2, measured lines; seconds): A 148.4 (own 17.1, barrier 81.2, dawn 50.1); B 169.0 (38.5, 82.4,
48.1); C 164.1 (33.0, 80.6, 50.5); D 161.3 (27.1, 83.0, 51.2). Longer than the plan's estimates (100 to 130 s): the
plan's barrier is 56 s with a 14 s chant, and the Jinapañjara as voiced is 36.6 s (its four verses on the take's breaths).

## 2 · The barrier (the plan's 9.7, the case file's; in every ending)

| marks (from b0) | shot | why |
|---|---|---|
| 0.35, 7.56 | his teacher's two lines on the speaker ("The one who made the spell felt it break..." / "Get the white thread from your bag..."), the view the ending left him in | the phone before him, low, its screen lit (the call's seconds counting: `f2Screen`) |
| walk0 = x2 + 2.2 | he goes to his bag by his front door (`F2PATH[k]`: from where each ending left him, round his table, behind his sofa along the wall; the sofa 2.1 m at x HX-3.35..-1.25, z -1.4..-0.5 passed behind, the table and the counter cleared by half a metre); his phone lowered out of the frame (the call stays open) | about 0.8 m a second, a man in pain; `WALK2[k].rise` the getting up first where the ending had him down |
| bag, zip, spool | crouched at his bag (eye 1.0 m): its zip, his right hand into it, the spool of white thread out (the hands' `reach`, the spool in it: `w51threadreel`) | his own bag, `e4bag`, where he keeps the thread for his teacher (the plan's 4.5) |
| spool + 0.9 | up facing along the wall (round his sofa's end the way he goes), past his altar, to the middle of the room (`F2PATH.on`) | risen facing the room, the sofa's back stood a hand from the lens and filled the frame (photographed, build 1: fixed) |
| sit0, circle | he sits facing his glass (eye 0.82 at the circle's middle), the phone on the floor before him on the speaker | the circle: (HX-2.2, 1.0), r 0.75 (WORLD) |
| circle (eventWait) | CLOSE THE CIRCLE: the film's clock stands still until it is laid; the thread drawn on the floor round him by the event's own progress (eased on the wall: a finger's stop never jerks it), his head following it (right as it goes to his right, front while it passes behind him, left as it comes round: within 60 degrees), the spool in his right hand then his left; "Close it." said once at 0.78 of the way; the spark where its ends meet | the event's kind is craft's twist (`circleOpts`: briefed with START, its own picture `circle`, never failed) |
| after, x4 | "Good. Now stay inside. Whatever you hear, stay inside." his eye lifting to level | |
| chant | the Jinapañjara through the phone (`ph51jinatel`), its captions on its four verses' breaths (`kit.captions` on the wall: muted it works, v21.31); the gold rising from the thread in rings into a dome over the first verse | gold is Grandmaster Pho's alone (v25.5): his chant raises it |
| vis0 (2nd verse) | Spirit Vision opened by the film; the red threads come in under his front door and through his glass (`F2THREADS`, seven), feeling along the floor | an insert of his door's foot (door0..door1: a cut to a thing, v21.30): the threads under it |
| touch (3rd verse) | the first thread meets the gold: SLOW MOTION (the threads' own clock at 0.4 over 1.5 s: `slow2`), sparks, the thread burning back from its tip, curls of ash | the plan's 4.4: slow motion once in each ending |
| surge | the last surge: the picture pressed hardest (the vice) | |
| brk (4th verse) | it breaks: the press springs back (0.55 s), his ears pop, the long breath out; the gold settles into the thread and fades; the bottle on his altar goes still | |
| D only: wrist0, burn | his left hand lifted, the band of red light still round its wrist; the gold burns it off (a warm flash opening out from the wrist, a sharp hiss); the red mark left, the hand held up until the barrier is calm so it is seen | in Spirit Vision the band is a red spirit laid where the hands' pass draws it (`f2BandSpirit`): the vision turns his hands black and white with the world (everything but the entities), and the band drawn in the hands' pass read there as a grey ring (run 7); the flash drawn white at 0.9 stood as a solid white bangle, and the hand let down before the calm took the mark out of the picture 0.9 s after the flash (run 7, photographed) |
| x5, zv x1, x6 | "It's gone. Breathe." "Who was it?" "Who it was does not matter tonight. Rest. I will come in the morning." | |
| lie, black | he lies down inside the circle: the ceiling, the city's glow on it; the black | |

Endings B and C give the barrier the threads already at his feet (`near`); B's gold pushes harder (`push`).

## 3 · The dawn (the plan's 9.9; 7:10 AM)

| marks (from d0) | shot | why |
|---|---|---|
| 0 to sit | on his back inside the circle where he lay down, his eyes down along himself to his glass: the white thread on the floor round him in the low sun; he sits up, the thread still round him | the morning bed and the koel; M8 (coloured per ending) comes in at `m8`, 3.0 to 6.1 s in (below) |
| knock | two knocks at his door; his head turns to them over his shoulder | |
| door (a cut) | at his door, drawn open (`WORLD.hisDoor`): Grandmaster Pho standing in the corridor in white, his cloth bag on his shoulder (`FILMSAPI.phoStand`, `props.phoBag`): "Eat first. You fought all night, even sitting still." (his talk capped at 0.35: his open hands) | his eye beside the door clear of its leaf's swing |
| inside | he steps back and aside to let him in (behind the middle of his sofa, 1.2 m off his way: at 0.65 m his teacher filled the picture passing and cut off his own head, photographed), his look going with him into the room | `helpers.walk` at 0.85 m/s |
| wind (a cut) | his teacher sitting on the floor at the circle's edge, cross-legged as he always sits (the seated `cast.pho`, CROSS), the spool held upright in his right hand before his belly and turned as he winds, his left hand a little before it pinching the thread that comes up from the floor and feeding it on (both hands laid by `handTo` after his seated rest, as FILMS-1 lays his at her table; measured: 6): the loop drawn in across the floor to his hands (the circle scaled about the point where it leaves the floor: `f2CircleWound`), the sun behind him | the plan says "kneels": he has no kneel, and on the floor he always sits so (chapters 3 to 5, and her table here) |
| table (a cut) | the dining table, his teacher across it on the other chair (WORLD's `chair2`, which faces the table: w51dinchair's back stands 0.245 m behind its middle, measured; his teacher sits forward on it), the kopi and the toast on his teacher's half to his right (`w51breakfast`), the spool set down on the other side; "I only held the water." "That was enough for it to find you. There is no 'only'. Whoever helps becomes part of it." and the ending's own line; a slow push on him (0.3 m) | the plan's 9.9 |
| tie (a cut, an insert from his eyes) | his left wrist held out across the table (the hands' `place` turned over), coming up into the insert with the cut into his teacher's waiting hands, which come to its two sides and tie the white thread round it, knotting it twice (knot1: the first turn and the knot, its two cut ends on the side his eye sees; knot2: the second turn), in D over the red mark; his teacher's robe behind | THE NARROW LENS that makes one size of his hand and his teacher's. His own hand is drawn in the hands' pass, on its own 52 degrees, at a place fixed on the screen (low on the left). On the world's lens f the same picture is a hand whose depth along the lens is zv / s (s = tan(f/2) / tan(26), zv its depth in the hands' camera) at the same sideways and upward metres: so his wrist IS at E + R (xv, yv, -zv / s), R the lens's turn. The insert's lens (20 degrees on both screens) is TURNED, no roll, so that point lies where his teacher reaches it across the table (past its middle toward him, 15 cm over its top: `tieWant`; `f2TieCam`, `f2TieW`), his eye leaning in over the table's near edge (0.28 m on and 9 cm down from where he sits). The first build looked at the table's middle and left his wrist where the lens put it: under the table's top, his teacher's hands short of it on his chair's back (photographed); at 22 degrees with his eye 0.21 m in, the wrist lay 0.55 and 0.60 m from his teacher's shoulders, past an arm of about 0.50 m, and his hands stopped 10 cm short, over the back of the held hand (run 8, read and photographed) |
| up (a cut) | his eyes up to his teacher's face: "Before we help anyone, we protect ourselves. From now on, we prepare first." | a cut: drawn as a move, the insert's 20 degrees opened to 50 in a second and a half as the look rose, a zoom no eye makes; his held hand is drawn back out of the insert after the second knot |
| (after) | his thought, "I had thought I was only there to assist my teacher."; M8's last chord under it, and the picture and the music down together | v15.3 |

M8 is 45.09 s, its last chord ringing out over its last 3.6 s; the dawn runs 48.1 to 51.2 s on its measured lines. Begun at
0, as the plan's table has it, it fell silent before his last thought and left the black with no music; so it begins at
`m8` = the dawn's end less 45.1 s (A 5.0 s in, B 3.0, C 5.4, D 6.1: under the knock or the door), and its last chord sounds
under his thought and fades with the picture.

## 4 · The things and the people the endings use

His phone (`e4phone`, the play's model: `f2PhoneGroup`, its screen drawn: 3:03 and his teacher's name, "Calling…", the
call's seconds), held with its screen to him (`f2PhoneFace`: the play's hold at the decision shows the phone's back to the
lens, its screen's normal (0.31, -0.77, 0.56) in the lens's frame, measured: a finding for PLAY, said in the report);
his oven's clock (WORLD's `ovenClock`: each ending's own time, 3:03, then B's 3:41, C's 3:22, D's 3:05, and 7:10 at dawn), the spool (`w51threadreel`), the pills (`w51pills`), a cushion (THINGS' `w51cushion` once its file is in the build; until then episode 4 chapter 5's `w5cushion` stands in), the breakfast (`w51breakfast`), his
bag (`e4bag`, WORLD's), the bottle on his altar (WORLD's, trembling with each wave, still at the break), the dining table and
its two chairs (WORLD's, as WORLD stands them: build 2 of these films turned the chairs about for the dawn, read from a
picture where his teacher sat back through the backrest; measured, they face the table, and the turn is gone). Grandmaster
Pho standing is FILMSAPI.phoStand; seated on the floor, cast.pho; never both drawn at once (each swap on a cut, v24.12).
THE RINGS ROUND HIS LEFT WRIST (D's band of red light and its haze, the mark it leaves, the dawn's white thread in two turns
and its knot) are tubes laid on his own skin, in the hands' pass (`f2WristLoop`, `f2WristDress`): the hands' model hangs its
hand bone from the armature, whose own units are not metres (arms.glb: `hand.R` a child of `armature`, which carries a
hundred times, and the model is sized to a real hand by its own scale), so they are measured in the hands' own world:
the forearm's line from the skin itself (its middle 3 to 9 cm behind the wrist's joint), a slice of the skin across it
1.6 to 2.1 cm up the arm, and round the slice, every 7.5 degrees, the furthest skin from its middle, smoothed, then a
little out (the thread 1.6 mm, 2.4 mm thick: a cotton cord's), carried by the armature in its own units. The knot is laid
each frame on the side of the first turn his eye sees (`f2KnotLay`). Sized in metres inside the armature's frame, as the
first build had them, they stood far out round his wrist, off every picture: no ending ever showed them (run 8's reading:
the old measure, taken in the hand bone's frame, read 0.0042 of its units, the whole arm). THE STRIP OF PILLS in C is laid
EVERY FRAME from the hand as that frame's pose draws it (`f2PillsIn`, after `f2Hands`, on the right arm so its sway
carries it): held by its top end, 1.5 cm into the pinch (the middle of the thumb's tip, `thumb03R`, and the first
finger's middle joint, `f_index02R`), a centimetre nearer his eye so the thumb lies over it, the rest hanging below his
fist with its tablets to him and its foot swung 0.2 rad to his left, clear of his forearm. From his eye the back of his
hand covers everything above the pinch: held at the palm the strip lay under the hand (run 7); stood up out of the pinch
it went up behind the back of his hand (run 9, d7's desktop at 5.3 s); leaned toward his eye from the pinch it still
showed one tablet (run p11's phone at 5.1 and 5.4 s).
His legs in the circle are framed out, not drawn: the game has no take of his body sitting cross-legged, and a take
retargeted from another body is a new motion that must pass the body rules before it is shown.

## 5 · Sound (y_endings.js; the static scan)

Every cue a literal `sfx(t, 'name')` in the scene's own source (v10.2), none after the film's last track (v12.3). The
static scan (tools/probes/voicescan.mjs, with the phone copies `*tel` counted as the voices they are): NO VOICE OVER
ANOTHER in any ending; the stretches of 1.5 s or more without a voice: the opening of A (the phone lifted, two rings, the
call connecting, his heart under it all: 5.3 s), of B (the phone laid down, the sofa, his palms, his breath, the waves: 6.3
s; the oven's clock and the floor: 9.9 s, his heart, the clock's tick, the crawl, the phone up, the ring), of C (the walk to
the kitchen, the drawer, the foil, the tap, the walk to the sofa, the cushion, the wave, the glass doors ticking, his sight
opening: 14.3 s, his heart under all of it) and of D (his sight opened, his steps, the door slid, the balcony's air, the
threads, the band, the slam, his knees, the phone, the ring: 16.6 s); in every barrier his walk to his bag and round to the
circle (12.3 to 14.1 s: his steps, the bag's zip, his heart, the spool, the floor as he sits, a wave, the thread closed); the
barrier's end into the dawn (8.4 s: the morning's bed from the black, the koel, his rising, his breath out, the knock, M8
coming in, the latch, the door), the dawn's walk-in and winding (9.1 s: his teacher's steps, the thread drawn in and wound,
the paper bag, the cups, M8, the morning bed), and the last 2.2 s (the picture and M8 going down together with the birds).
Every other stretch in all four is spoken over. (tools/probes/voicescan.mjs's walk over the assembled chapter, 27 Nov, with
the phone's copies of a line, `*tel`, counted as the voice they are: the tool as it stands leaves them out, a finding.)

## 6 · Measured

Everything here was read from the game itself (tools/probes/e5c1ends.mjs, a phone at 390 x 844 drawn at two pixels a point,
each ending reached through the decision's panel by a finger; CLOSE THE CIRCLE laid by a real finger in its own run) or
from the models' own files. Runs 4 to 7, 27 Nov 2026; every picture opened at its own size and read.

- THE MODELS' OWN MEASURES (their files): the dining chair `w51dinchair` 0.56 x 0.62 m, 0.82 m tall, its back 0.245 m behind
  its middle, its seat's top 0.50 m from 0.23 m behind its middle to 0.30 m before it; the table 0.693 m; the breakfast set
  0.30 x 0.33 m, 0.25 m tall; the spool 0.10 x 0.08 m, 0.084 m tall (drawn at 0.62); his teacher's cloth bag 0.32 x 0.18 m,
  0.50 m with its strap. M8 Dawn 45.09 s, its last chord falling away from its 41.5th second (its loudness, half-second
  steps). The balcony's rail 1.1 m up, 1.56 m out from his glass (b_world.js BALC).
- THE STATIC SCAN (5): no voice over another in any of the four; every stretch without a voice listed there with what holds it.
- READ FROM THE GAME BEFORE A CHANGE, and what the change answered:
  - his teacher at the table (run 5): in his talk his hips stand 0.69 m up, 0.20 m behind his body's own place; in his rest
    his shoulders stood behind the chair's back (z -1.30 against the back's -1.295), and clipscan counted 5,110 and 6,083
    crossings of his body with the chair: so his hips are set on the seat whatever the take (f2SeatHips).
  - the tie (run 5): the wrist the hands' pass draws stood at xv -0.034, yv -0.128, zv 0.388 m in its camera (the reach at
    0.92); his teacher's right hand stopped 0.33 m short of it at a straight arm: so the eye leans in over the table, the
    held hand is the library's place, the wrist set where his hands reach it.
  - on the floor (run 5, feetscan): his right foot 2.2 cm and his robe's hem 4.8 cm into the floor: he sits 2 cm up.
  - jointscan at the winding, the table and the tie (run 5): no joint flagged.
  - the tie (run 8, read at its first knot): the wrist the insert's lens set stood at (300.68, 0.89, -0.45), 0.55 and 0.60 m
    from his teacher's shoulders (300.54, 1.07, -1.00) and (300.93, 1.06, -1.03); his hands stopped at 0.50 m from them, 10 cm
    short, and were photographed lying over the back of the held hand: so the lens is 20 degrees, the eye leans further in
    and the wrist is held lower and further over (3); the rings round the wrist were measured at 0.0042 of the hand bone's
    own units and never drawn where a lens could see them: so they are laid on his skin in metres (4).
  - his teacher's fingers at the tie (run 8, photographed straight and spread): the library's curlFingers looks for bones named
    RightHandIndex1 or mixamorig:RightHandIndex1; his standing body's are named mixamorigRightHandIndex1 (glTF takes the
    colon out), so it found none; the films' own curl (`f2Curl`) finds them either way.
  - run 9 (read in the game): the wrist's slice at the thread, 39 points of skin, 2.08 to 2.79 cm from its middle (the
    armature's unit 130.4 m in the hands' world: the old rings, sized in it as metres, stood 0.8 m round the wrist); his
    teacher standing 3 cm up, his lowest skin 1.1 cm over the floor, and seated 2 cm up, 1.2 cm over it (so 2 cm and 1 cm:
    feetscan's 3.2 and 2.2 cm under stood the same with him lifted or not, so it does not read him against this floor); at
    the tie the held wrist at (300.73, 0.85, -0.61), and his hands' palms 7 cm to its sides over the back of the held hand,
    their fingers straight (so they are turned in to face across it, 5 cm to its sides).
  - run 10 (read in the game, every vertex): his teacher standing 2 cm up, his lowest skin 0.03 cm under the floor; seated 1
    cm up and 12 cm further back, his lowest skin 2.35 cm under it (a few points: every third point read 1.2 cm over it at 2
    cm up, so the robe's bulk lies on the floor and a few of its points below), the thread rising before his knees clear of
    his robe (photographed from his side); at the tie his right hand's twelve finger joints found and its first joint bent 38
    degrees by the films' own curl; his left hand has no finger bones (his standing file carries them in the right hand only:
    build.py's `p5pho`), so its fingers lie straight along the wrist's side.
  - THE LENS AS A MOVE (run s7: each ending sought from 0 to its end every tenth of a second on a phone's shape and a desk's,
    tools/probes/e5c1ends.mjs MODE=seek, read by tools/probes/e5c1bounce.py and framebounce.py). What it found and what was
    done: his sitting down into the circle (every ending) dropped the eye its last 0.38 m in a tenth of a second (the keys
    0.1 s apart: now over 1.45 s), and the lens stepped from the circle's 70 degrees to the chant's 66 in one frame (now eased
    as his eye lifts); B's first look down to his phone fell 42 degrees and closed the lens 12 to 20 in 0.3 s (now 0.9 s); C's
    look dipped to 0.72 m and rose at 112 degrees a second as he came to the drawer (now kept on the counter's top), and he
    sat and lay back at 1.5 m a second (now 0.9 s each); D's first look rose 40 degrees in 0.4 s (now a second), and between
    the door and the doorway the keys' curve through a look-at point 40 m out threw the look back under his eye, 80 degrees
    down and round in half a second (now 6 m out). Read and left: every lens leap it lists at a cut (the door's insert, the
    dawn's door, winding, table, tie and face: cuts with no person in the frame, which the reader cannot tell from a leap);
    the dawn's first frame (a change in the black); head turns of 90 to 100 degrees a second as he turns to walk or to the
    knock; and his teacher's "drawn height" steps, which are parts of him outside the picture (their extent past the
    screen's edge) or a reading taken before he is in it. The fixed moves are measured again (runs s12, s13).
  - EVERY KIND OF CLIPPING (R15, the tracker's CP9.3a), my films' part of it. (6, 7) THE FILM'S EYE AND HIS WAY against the
    place's solids, every tenth of a second of all four (run s7's rows against the stage's blockers, their 0.14 m of growth
    taken back): the door's insert looked from inside his sofa (32 cm up, 0.75 m out from the door's line: moved to between
    the sofa's end and the wall) and C's way from the tap to his sofa crossed his teacher's chair's back corner (now along
    the counter behind it); read and left: his eye over the sofa's front edge as he sits on it (B, C), over his own chair at
    the table, and in the balcony's open doorway (D: the closed door's footprint, the door slid open). (9) LIGHT OVER WHAT
    STANDS BEFORE IT, read in the full-size pictures: the gold's rings and dome drawn inside the room before his glass and
    the balcony's chairs; the threads through the glass and under the door (spirits); the band, its flash and the white
    thread in the hands' pass, nearest of all; the band's spirit twin under his hand in Spirit Vision; the dawn's dust in
    the light. One found and fixed: the band's twin drawn over the chant with no hand under it (run 10, 88.8 s). (1, 2, 3, 4)
    THE SWEEP by measure (run c21, after R17's hands; c14 was set aside for it): each ending's own part every 2 s and at every touch, the barrier and the dawn every 2 s
    in A, clipscan over the world within 4 m of the lens, the limbs' own check (tools/probes/limbclip.js, the shared file at
    5b212b7: his teacher standing and seated), clipscan over the hands' own scene (his arms, the phone, the strip, the
    spool, the rings, the cushion), and his teacher's bodies at their moments (jointscan, feetscan): its findings below.
  - THE DESKTOP (run d7: every ending's beats at 1280 x 800 drawn at two pixels a point, each picture read at one pixel a CSS
    pixel and its details at its own pixels). What it found, and what was done: (a) the gold in the barrier, while his sight
    was open, crossed the balcony's chairs and the glass's frame as dark bands, as if behind them (A 58.6, 66.0, 77.0 s):
    its light on the world was turned with the world into the vision's negative; now, as his sight opens, the gold is the
    vision's own glow alone (`onWorld`), and back on the world as it shuts. (b) The tap's water met the sink above his hand
    and, on a desktop, a fifth of the screen to its side (C 6.6 s; the phone at 7.2 s: 5 % of the picture above it): the
    tap's two shots are lifted and turned for each screen's shape so the water's line crosses his knuckles and meets the
    sink just under their line (`f2TapGeo`: the reach laid whole and read), the water whole from the spout to the sink, his
    hand drawn over it from his knuckles down. (c) The cushion over his eyes was NEVER DRAWN, in any run (C 14.2 s, every run since 5): laid in the hands' scene beside
    the hands' own root while his hands were hidden, it fell under the engine's skip of a hands' pass with nothing visible
    in that root (OPT.vmSkip); the grey I had read as the cushion was his ceiling, and the "sliver" its glass doors' head.
    Now it hangs on the hands' root, drawn with his arms hidden; the stand-in's red paint is taken off at runtime (red is
    the spell's colour alone here, the plan's 4.5), THINGS' faded indigo cushion (`w51cushion`) used once its file is in
    the build, and a little of its own colour given back as light. (d) The burn's flash
    stood as a hard-edged white disc behind his wrist (D 91.3 s): now a soft round light of its own at the band's middle,
    7 cm across and 19 cm as it fades. (e) The strip of pills stood behind his knuckles, a sliver (C 5.3 s): laid every
    frame from the hand as drawn (4). Read and left, for others: past 70 m the vision leaves the city as it is, its edge a
    curve across the blocks out of his glass (D 7.2 s, A 77.0 s, C 17.6 s: the chapter declares no `vision.rmax`, the
    engine's 70 m; put to the coordinator, and the films now follow whatever the chapter declares); his front door's foot
    shows a white wedge with blue and yellow slivers (A 30.0 s: the corridor's light through the gap, WORLD's); at the
    dawn's door his cloth bag's side lies over his right forearm (A 104.6 s; clipscan 1,092 crossings of the bag with his
    body there, from 1,639 at FILMS-1's place: the strap's way down past his shoulder and the bag's side by his forearm),
    and a flat white patch stands over his right elbow (A 110.3 s: his robe's inner face unshaded, the model's, CAST's).
  - RUN t16 (27 Nov, the fixes above read back full size): the strip of pills hangs under his fist with its tablets to him
    on a phone (5.1, 5.4 s) and a desktop (5.4 s); the tap's water falls from the spout onto his knuckles and goes into his
    hand on both (6.9 s), the shot turned and lifted for each shape by `f2TapGeo` (a phone: turned 3.8 degrees one way
    and lifted 13.3; a desktop: 6.9 the other way and 9.3; the water's line crosses his knuckles' middle and meets the sink
    a tenth of the half-screen under their line); his sight in C opens over his room at its old pace and then over the city
    (17.6 s on a desktop: the room turned and the city still dark beyond the wave; 19.6 s: all of it turned, no edge across
    the blocks). Found and fixed from it: at 8.1 s his hand under the tap and his hands to his mouth shared 0.3 s and the
    reach dropped to nothing in one frame (its share now ends before the mouth's begins).
    D on a phone (run t16): his sight out over the city at 7.2 s has turned every block, its sky still dark until the wave
    passes 190 m (the chapter's sky), all of it turned at 8.5 s: no edge across the blocks. The burn's flash at 91.2 and
    91.4 s is the soft round light at his wrist, the welt left under it; found and fixed from it: the haze ring, warmed for
    the flash, still stood round the light as a pale hard-edged ring over his hand (now the band's alone).
  - RUN v19 (a phone): the gold in Spirit Vision (A 62.0, 77.0 s) is solid gold bands, unbroken over the glass's frame and
    whatever stands behind it, the city all turned at 77.0 s (at 62.0 s its sky still dark, the wave not yet at 190 m); the
    cushion over his eyes drawn at last (C 14.2 s: the stand-in in plain faded indigo, its folds facets at that nearness,
    which THINGS' own cushion replaces), its lower edge in the vignette's dark, so it is lifted 1.5 cm for the room's
    sliver; as he brings his hands to his mouth after the tap (8.1 s) the library's `mouth` pose carries both hands up
    through the lower picture, the fingers large across it for 0.3 s (the pose's own way up, read and left).
  - R15'S SWEEP, RUN c21 (30 Nov, after R17's hands: every 2 s of each ending's own part, of the barrier and of the dawn in
    A, and at every touch; clipscan within 4 m of the lens, limbclip.js on his teacher standing and seated, jointscan and
    feetscan at the dawn's moments; 153 moments, no page error). What it found in MY films, and what was done: at the
    winding his teacher's back stood 2 to 10 cm into the glass wall's frame (958 crossings, 112 to 116 s) and the spool's
    foot in his robe over his lap (200): he now sits at the circle's side toward the kitchen's end (nothing within 0.8 m of
    the seat, on the place's solids), the spool 4 cm higher (7d9b315). Read and left: his robe on and behind his chair's
    seat at the table (4,973 crossings, unseen behind him) and his forearms on the table's edge (322, under 2 cm); his limbs
    "in a solid" as he walks in at 110 s (head, left thigh and shin, right forearm and hand, 7 to 12 cm): the solid is the
    SHUT door's collision column (blocker 53, x 295.66 to 296.74), which the film draws open, so a false lead; the opened
    door's foot on the threshold strip (13 crossings, 104 to 110.8 s). jointscan: none flagged at any moment (the door,
    walking in, the winding, the table, the talk, the tie's face). Everything else it lists is the place's own and stands in
    every moment the lens is near it (WORLD's and THINGS': his front door in its wall, 505; a neighbour's door, 503; the
    clothes rack through the plant beside it, 244, and the plant through the balcony's wall, 85; wall pieces meeting, 61 to
    229): findings for WORLD, as in 9. The hands' own scene (his arms and what floats before him) read "nothing measured"
    at every moment: it is not standing between drawn frames when the probe reads it, so that measure answered nothing; the
    hands' contacts there are by design (the rings laid on his skin, the palms together in the prayer) and were read in the
    full-size pictures (8). RUN b23 (a phone, the fresh snapshot with THINGS-3's things): the breakfast bag in his two open
    palms at the door (104.3: his palms under its foot, the fingers of his left round its front edge, the rolled top up), its
    top at the foot of the picture as he says "Eat first" (106.5); jointscan none flagged at the door, as he speaks, walking
    in and at the winding; his palms and fingers stood up to 2 cm into the bag's base (776 to 951 crossings), so its foot
    is 2.5 cm higher (7057960; run v24 reads it again); at the winding's new seat nothing of his body crosses the glass
    wall, and the spool stands on his right palm (187 crossings in a 3 by 2 cm patch at its foot: a thing resting on a
    hand). The winding's insert from his student's eye now looks past the thread's rise into his robe over his lap, the
    rise bending where it reaches over his knee.
    On a desk (b23): the bag held out on his two open palms in the doorway (104.3), and the winding's insert (113.6) the
    loop on the sunlit floor drawn in to the thread's rise past his knees. THINGS' cushion (`w51cushion`, in the build
    since db7c98b) at C 14.2 came out a flat dark grey over the picture, read at first as his ceiling: lit from its own map
    at 0.14 in his dark room; now at half (dccfc8c). RUN v24 (a phone): the cushion over his eyes reads as faded indigo
    cloth with a cream stripe, soft at that nearness, a sliver of the room and the top of his glass under it (C 14.2;
    nothing rests on it in these films: it is held before his eyes, so its 2 mm lower height moves nothing); the bag no
    longer crosses his palms (no pair at the door or coming in: 104.6, 110.8).
  - THE COORDINATOR'S FIVE (30 Nov), RUNS w25 TO w28 (a phone and a desk, the fresh snapshot with THINGS-3's paper bag made
    again at Meshy, 408fe71; every picture opened at its own size). (1) THE WINDING'S FLOOR THREAD: its dashes were the tube
    itself, squashed to a fin by the mesh's scale about the point where it rises (the scale took its round section with it,
    s wide and full height), whose two faces read lit and dark by turns along the loop; and the thread's underside went 0.3
    mm under the floor where its height dipped, its painted shadow straddling the floor's plane (-0.6 to +1.0 mm). Now its
    rings are drawn in about that point with their round section kept, its underside 1.8 mm over the tiles and its shadow 1.0
    to 1.4 mm, and that point is the loop's own (6 mm out from the old one at r, which left a gap where the thread rose). The
    KINK was the rise's climb straight up before his knees and its turn in to his hands; he now sits 0.62 m behind that
    point and the thread runs to his hands in one straight taut line. The shot, from his student kneeling at the loop's far
    side (his hands measured before it was built: their lowest at 0.88 of a phone's half height and 1.07 of a desk's, over
    the letterbox's 0.78): the loop one clean line all round, drawn in toward his crossed knees under his robe at the
    picture's top until only its end is left, the thread rising straight out of it; no hand (w25 phone 111.3, 112.6, 113.6,
    115.9). clipscan at 111.5, 113.6, 115.5: the rising thread meets his body only at his hands at the spool, 0.53 to 0.57 m
    up (36 to 43 crossings: wound onto the spool between his hands, above the picture), the spool on his right palm (196 to
    265: resting there); nothing at his knees. (2) THE DOOR AND COMING IN: his face and chest from the door's first frame, a
    slow push in as he speaks, the bag's rolled top at the picture's foot and his palms under it (w25 phone 104.3, 106.5,
    108.6); coming in, his head and chest in profile, the bag and his hands under the picture (110.5, 111.0); the new bag
    crosses nothing (no clip pair at 104.6 or 110.8). (3) THE TIE'S INSERT: looked straight down at, the table's own sheet
    (`w51dintable`, its top 323 texels a metre, measured on its file with its nodes' scale) was drawn some 13 pixels a
    texel, smeared, the seams of
    its charts light streaks (w25 140.9: a finding for THINGS); turned to the breakfast on the table (the paper bag's sheet
    3,800 texels a metre, the breakfast set's 2,400: under 1.2 pixels a texel there), his wrist over the table before its bowl,
    the thread two thin turns with a small knot and two short cut ends (w26, w27 phone 140.9). (4) C's TAP: the strip of
    pills held before him at his drawer through the water's sound and down as it stops (w26 6.6, 7.4; w27 8.1). (5) THE
    CUSHION: near-dark (its sheet gone, 1,630 texels a metre as drawn, which lay 8 to 15 pixels a texel at 7 to 13 cm
    from the lens: nothing of it is sampled now), a thin sliver of the room under its
    edge; its edge stands only 7 cm before the lens, so each millimetre moves it about 1.8 % of a phone's picture (at 9.5 cm
    up the lowest sixth was room, at 8.5 and 7.5 cm none: w25, w26, w27), and the room there is his dark room at night (its
    brightest 12 to 18 of 255), so a soft cool glow is painted behind the cushion in the sliver (w28).
  - THE LENS INSIDE A SOLID (R15 kind 6; CLIP's tools/probes/lensclip.mjs, run l22 on a snapshot built with these films: each
    ending every second on a phone's shape and a desk's, 1,290 moments, no page error): the lens never cuts a surface and is
    never inside a solid. Its only spans are the lens inside the gold dome during the chant (A 48 to 80 s, B 71 to 102, C 64
    to 95, D 60 to 93): the dome is a see-through glow laid round him by design, and his eye is inside it. The nearest
    surface at any moment is 11.5 cm off (his sofa, C 14 s, lying back) and 17 cm (the floor as he lies in the circle),
    against a near plane of 8 cm. Run w27l (30 Nov, a build with the five's films, A and C every half second on a phone's
    shape and a desk's, 1,252 moments, no page error): the same, and the new eyes (kneeling across the loop, the insert's
    over his table, at his drawer) never at a surface or inside a solid; nearest 17 cm (A 94.5) and 11.5 cm (C 14).
  - jointscan at the door, the winding, the table and the tie (run 8): no joint flagged. clipscan (run 8): his teacher's robe
    with his own chair, 4,209 crossings at the table (his robe over the seat and against the chair's back: read from his
    side, a sitter's cloth on and behind his seat, which no shot sees: left); with the table's far edge, 316 (his forearms
    resting on it, under 2 cm into its top); the cloth bag through his arm at the door (1,639) and the thread through his
    knees at the winding (45) are what the bag's place and the thread's way were changed for (run 9 reads them again).

## 7 · What is still open

1. THE PLAN'S "KNEELS" to wind the thread: Grandmaster Pho has no kneel in his file, and on the floor he always sits
   cross-legged (chapters 3 to 5, her table here): so he sits to it (3).
2. HIS OWN LEGS IN THE CIRCLE are framed out, not drawn: the game has no take of his body sitting cross-legged, and a take
   retargeted from another body is a new motion that must pass the body rules before it is shown (4).
3. THE BREAKFAST HE BRINGS (the plan's 9.9, 6 to 14 s) is THINGS-3's `w51paperbag` since db7c98b (made again at Meshy,
   408fe71: 0.16 x 0.12 x 0.234): carried before him in both open hands, palms up under its foot, which the door's and the
   walk-in's pictures keep under their foot (8, row 21); his cloth bag is no longer hung on him at dawn (8, row 16). At the
   table it is the breakfast laid out (`w51breakfast`, its own bag among it), and the tie's insert looks over it (8, row 15).
4. M8 begins 3.0 to 6.1 s into the dawn, not at its first second, so its last chord falls under his thought (3).
5. THE WINDING is 5 s and the spool is set on the table off the picture (the plan's 14 to 24 s gives it 10 s with the
   setting down): the dawn already runs 48 to 51 s on its measured lines.
6. THE BURN'S FLASH in D (0.45 s) is a soft round light at the band's middle (6 (d)), read on a phone and a desk (8).
7. HIS TEACHER'S LEFT HAND at the tie (his standing file, `p5pho`, carries finger bones in the right hand only): no longer
   drawn; the tie is his face, and then the knotted thread's insert with his hands drawn back (8, R17).
8. IN C THE TAP is heard, not drawn: the strip of pills before him at his drawer while the water runs (8, row 8).
9. Findings for other pieces, left as they are: PLAY's PHONEHELD shows the phone's back to the lens at the decision (4);
   FILMS-1's clasp in its films was at the engine's default height, -0.235, which shows the thumbs (since its R17 pass,
   bd46bd6, it is not drawn at all: heard only; B's here likewise since 30 Nov); THINGS: the altar cabinet's top right edge, ragged where the lens passes it in the barrier
   and in C (photographed in runs h20 and c21, which drew the OLD cabinet, `w51altarcab`), is CLOSED: THINGS-3's new
   cabinet, `w51altarcab2`, photographed in its place from five spots, every edge clean (the coordinator, 30 Nov); his teacher's cloth bag hangs where his right arm swings (FILMS-1's c_yfilm.js phoBagOn1, and
   the dawn's copy of it); tools/probes/voicescan.mjs counts no line's phone copy (`*tel`) as a voice; the cast's library
   `curlFingers` (copied from episode 4 chapter 5) finds no finger on a body whose bones glTF named `mixamorigRightHandIndex1`
   (it asks for `RightHandIndex1` or `mixamorig:RightHandIndex1`), so it does nothing on his teacher's standing body, where
   FILMS-1's films call it too (c_yfilm.js, her table and the gift); WORLD's two picture frames on the wall by the passage
   stand into the wall (clipscan, 428 and 422 crossings at x 303.3 to 304.2, 1.45 to 1.8 m up), and the clothes rack on his
   balcony through the plant beside it (244); his oven's clock reads the world's own 11:52 through the play at three in the
   morning (b_world.js sets it once; nothing in the play sets it again: the endings now set it to their own time, 4); THINGS:
   the dining table's top (`w51dintable`, 323 texels a metre on a 1024 sheet) smears when a phone sees it within a metre,
   and the seams of its sheet's charts show there as light streaks (run w25's insert at A 140.9, before it was turned to
   the breakfast): no film of mine comes that close to it now.

10. WHERE IT STOOD when the coordinator took the chapter over (30 Nov, Chad's call: no more helpers on it). Live at build 5
   up to 42b4381; committed after it: cefd312 (the cushion's edge at 9.3 cm, the room's glow under it at half, and
   F2TUNE.cush, a probe's handle { y, rz, leak }). OPEN: (a) THE CUSHION'S SLIVER (C 14.2, 15.6) is NOT YET PHOTOGRAPHED at
   9.3 cm: at 9.5 cm (w25) the lowest sixth was room, at 9.0 cm (w29) only a hint of it at the right in the vignette's
   dark, at 8.5 and 7.5 cm (w27, w26) all black; the glow (painted, behind the cushion, opacity 0.5) has never been seen
   in a picture, because no sliver stood open when it was photographed (w28 was never run; w29 drew it at 0.32 under a
   closed edge). The four tries meant to settle it in one phone run (y 0.093 and 0.095 at rz 0.18, 0.092 at rz 0.20, and
   0.093 with no glow, at C 14.2, through F2TUNE.cush) were stopped before they ran: /home/user/f2/runseq19.sh holds them.
   No desk picture of the cushion since w27. (b) Read and passing, not otherwise open: the winding (w25 phone, w27 desk),
   the door and coming in (w25 phone, w29 phone and desk at the 1.53 m aim: no wrist at the foot), the tie's insert over
   the breakfast (w27 phone and desk; its desk's right edge holds his teacher's forearm, its hand under the table's edge),
   C at his drawer through the tap (w26, w27 phone; w29 phone and desk, the tap out of the picture), the lens check over A
   and C (w27l). (c) Findings left for others: THINGS, the dining table's top smears within a metre on a phone (9).

## 8 · Every hand on screen, and its verdict (R17)

Chad, 30 Nov 2026 (plan §0, R17): "there is so many extremely awkward hand poses, hand animations and actions in this
chapter. Either fix them, or skip the unnecessary ones. For example you dont always have to show the first person hands
grabbing something, and can just show the object floating as being picked up. There is way too many bad twisted mangled
hands in this episode. And too many character models clipping into things." Every hand of the barrier, the four endings
and the dawn, his own (the hands' pass) and Grandmaster Pho's, with its verdict: KEEP only where the hand IS the moment and
is posed as a real hand holds it (measured, photographed full size); FLOAT (the thing moves by itself as if picked up and
carried, no hand drawn: `f2Float`, a thing on the hands' own root with his arms hidden, placed by shares of the picture at
its own depth, brought up from under the picture's foot); TURN or CUT AWAY (the picture framed or cut so the hands are not
in it). The pictures are run h20's (tools/probes/e5c1ends.mjs, a phone at 390 x 844 drawn at two pixels a point and a desk
at 1280 x 800 at two; /home/user/f2/h20, not committed), read one at a time at full size.

| # | the moment | whose hand | verdict | what is drawn now | pictures (h20) |
|---|---|---|---|---|---|
| 1 | his phone at the call, A, B, C, D (and on the speaker, let down a little) | his | FLOAT | the phone before him, its screen to his eyes, no hand (the play's hold showed the phone's back and straight fingers under it) | A 0.6, 10.0; B 26.0; C 23.6; D 18.6 |
| 2 | B: the phone laid on the table, and taken up again when it rings | his | FLOAT | it goes down out of his sight as the table's copy appears; it comes up from the table as that copy goes | B 0.6, 22.8 |
| 3 | B: he prays | his | CUT, heard (30 Nov, the coordinator's call; KEEP before) | his palms meeting heard (`u51palms`), his hands not drawn: the engine's clasp, kit.pray's `pray` pose, reads out of a real hand's range by jointscan (FILMS.md 4), as at his altar in FILMS-1's film. It was kept at e3c2's -0.33, which hides the thumbs | B 8.0 (the clasp, before) |
| 4 | C, D: the phone as he gets up and walks | his | FLOAT | it goes down out of his sight | C 1.0; D 2.3 |
| 5 | C: his hand down to the drawer | his | CUT | no hand; the drawer is heard | C 5.2 |
| 6 | C: the strip of pills | his | FLOAT | it comes up before him with its tablets to him and goes down again (held, it lay under the palm, then behind the knuckles, then hung under the fist: runs 7, 9, p11, t16) | C 5.2 |
| 7 | C: a pill to his mouth; water to his mouth | his | CUT | no hand (the library's `mouth` carried both hands up through the picture, fingers large across it: run v19 8.1) | — |
| 8 | C: his hand under the tap | his | CUT, heard (30 Nov, the coordinator; TURN before) | no tap shot: he stays at his drawer, the strip of pills floating before him while the tap's water runs off the picture (`u51tap`), and it goes down as he takes them as the water stops; the water's stream (a grey tube under a tap of two bars, h20's phone at 6.9 s) is never drawn. A look down at his oven's clock in its place (run w25) showed its digits half under the counter's lip | w26 C 6.6, 7.4; w27 C 8.1 |
| 9 | C: the cushion over his eyes | his | FLOAT | the cushion close before his eyes, his arms hidden (as since 61284ef); since 30 Nov near-dark (its picture taken off: its sheet, 1,630 texels a metre as drawn, lay 8 to 15 pixels a texel at 7 to 13 cm from the lens, a smeared navy with a white streak, run v24's phone), its lower edge tipped, a thin sliver of the room's light under it, thicker at the right (a soft cool glow painted behind the cushion: the room there is dark at night) | w25 C 14.2, 15.6; w28 C 14.2 |
| 10 | D: his left hand on the door as he slides it, the band of red light binding its wrist, pulled | his | TURN | the wrist at the picture's foot, the band's middle at 70 % of the half-height under the middle (`f2WristLow`), the fingers that hang below it in the library's place under the letterbox | D 11.4, 12.5 |
| 11 | the barrier: the phone as he goes to his bag | his | FLOAT | it goes down out of his sight | A 27.2 |
| 12 | the barrier: his hand into the bag, the spool | his | FLOAT | no hand into the bag; the spool comes up out of it into his sight and goes down with him | A 35.2 |
| 13 | CLOSE THE CIRCLE: the spool in either hand, low, as the thread is laid | his | FLOAT | the spool low at his right as the thread goes round to his right, at his left as it comes round | (drawn by the same float as 12; photographed there) |
| 14 | D, the barrier: his left wrist held up, the band burnt off by the gold, the mark it leaves | his | TURN | as 10 | D 90.5, 91.3, 92.5 |
| 15 | the dawn: his left wrist held out for the tie | his | TURN | only in the insert after the knots, the fingers under the letterbox (`f2WristLow`, 62 %); since 30 Nov his wrist over his table before the breakfast his teacher brought (no longer against his teacher's chest), his arm drawn 12 cm further off in the hands' pass, the white thread two thin turns (1.1 mm, 3.2 mm apart) with a small knot and two short cut ends (at 2.4 mm and 14 mm ends they read as a white cord with an X, h20) | w25, w26, w27 A 140.9 |
| 16 | the dawn: his teacher at the door, talking, his cloth bag at his hip | Pho's | TURN | his chest and face from the door's first frame and a slow push in to his face as he speaks (no cut: the same eye, the same man), his hands under the picture; the cloth bag no longer hung on him at dawn (wherever it hung it went through his forearm or his side: clipscan 1,092 crossings at the door, 1,639 at FILMS-1's place) | w25 A 104.3, 106.5, 108.6 |
| 17 | the dawn: he walks in past him | Pho's | TURN | his head and chest followed (the lens 34 degrees on a phone, 30 on a desk, since 30 Nov: at 50 and 42 his hand under the bag showed at the picture's edge, b23's phone at 110.8), the bag and his hands under the picture's foot | w25 A 110.5, 111.0 |
| 18 | the dawn: he winds the thread onto the spool | Pho's | TURN, no hand drawn (first KEEP) | since 30 Nov from his student kneeling at the loop's far side: the loop on the floor drawn in toward his crossed knees under his robe at the picture's top until only its end is left, the thread rising out of it straight and taut out of the picture; his hands (the spool held at his chest) above it. He sits at the circle's side toward the kitchen's end (at its front his back went into the glass wall's frame, R15), 0.62 m behind where the thread leaves the floor. Kept at first (jointscan none flagged at 113.6, his seated body has no finger bones), but photographed whole his right hand under the spool fanned its fingers down like a claw (h20's phone at 113.6 s, the hand his scan made); then low and close on the thread's rise, which read as a line on a pale floor, abstract (the coordinator, of b23's 113.6) | w25 A 111.3, 112.6, 113.6, 115.9 |
| 19 | the dawn: at the table, talking with his hands open | Pho's | TURN | the table's width while he listens, then a cut in to his face as he begins to talk (`dawn:talk`), his hands under the picture | A 117.6, 122.0 |
| 20 | the dawn: his hands tying the thread round the wrist | Pho's | CUT AWAY | his face as he ties it, his eyes down to the wrist, his hands under the picture (his left hand has no finger bones and lay straight along the wrist); his hands drawn back before the insert of the knotted thread | A 137.4, 140.9; his face again 143.6 |
| 21 | the dawn: the breakfast he brings, at the door and coming in | Pho's | TURN (30 Nov, the coordinator: a real photograph to hold his palms against, or the turn; KEEP before) | the paper bag (`w51paperbag`, made again at Meshy, 408fe71) in both open hands, palms up under its foot (FILMS-1's trayGrip: no finger is bent), and the picture framed so its rolled top rides the picture's foot and his palms are under it, at the door and coming in (16, 17). Kept before: b23's phone at 104.3 drew his palms under it, his left curled; the turn closes it without a judgement of a hand. His right middle fingertip is carried by his standing rig's old end site, RightHandEnd, a child of the hand (86 of its points by tools/probes/fingerskin.mjs), so any curl of that hand leaves it straight; his left hand has no finger bones | w25 A 104.3, 106.5, 108.6, 110.5 (no clip pair with the bag at 104.6 or 110.8) |

READ ON A PHONE (h20, every picture at its full size): the phone floats before him readable, "Calling..." (A 0.6); the
spool floats up out of his bag (A 35.2); the strip of pills floats before him, its ten tablets and the one pushed through
plain (C 5.2); the water runs from the spout onto the flat steel of his sink, no hand (C 6.9); the prayer's two palms
together, fingertips up, no thumb (B 8.0; cut since, row 3); the phone comes up from the table, 3:41 on it (B 22.8); his wrist low at the
picture's foot with the band of red light round it and no finger in sight (D 11.4), the burn's soft round light and the
welt it leaves (D 91.3); at dawn his face and chest at the door, no hand and no bag (A 105.96), his profile and chest as he
comes in (A 110.8: his forearm at the picture's edge, the hand beyond it), his face at the table and as he ties (A 122.0,
137.4: no hand), the knotted thread round his wrist in the insert with his robe behind it and no hand of his (A 140.9).
jointscan at the winding and at the tie: none flagged.
READ ON A DESK (h20, 1280 x 800, each at one pixel a CSS pixel): the phone floats readable before him in his room (A 0.6);
his teacher's face and chest at the door (A 105.96); the knotted thread round his wrist, his robe behind it (A 140.9: at the
insert's edge a forearm of his teacher's, the hand beyond the picture's foot). Found and fixed: the winding's insert, aimed
12 cm up, still had his hands at a desk's top edge (A 113.6): aimed at the floor where the thread rises, narrower (820cc60).
On a desk the pills float before him (C 5.2), the prayer's fingertips stand at the picture's foot (B 8.0; cut since, row 3), the burn's light
and the welt are at the wrist at the foot of the picture, fingers out of it (D 91.3); found and fixed: just after his sight
shut, the band of red light was drawn as its twin from the vision and all but unseen (D 11.4: the vision is held at nothing
for a third of a second after it shuts), now drawn plainly the moment the sight's radius closes (b2e577a).

What it costs: the hands that were the films' own work (the held phone's turning, f2PhoneFace; the strip hung from the
pinch, f2PillsIn; the tap's aim for a hand, f2TapGeo; the bag's placement on him, f2PhoBag) are taken out with them
(7f0319a).
