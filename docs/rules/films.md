# FILMS AND CAMERAS

(Moved here from CLAUDE.md on 1 Jan 2027, word for word, at his word: "You got so many rules now that everything is over convoluted and way too big for your context". The short form of what matters most is CLAUDE.md.)

- The loading word is on screen whenever the player waits (except the title card straight after an opening film: no
  'Loading'). (v15.3)
- Every shot and screen works in desktop and phone framing. (v21.19)
- A beat that matters is guaranteed to be seen, never left to chance or to one option. (v21.17)
- No long stretches of black in a film or ending; always a picture. (v7.7)
- HOW A FILM IS MADE, FROM THE FINALE ON (his R51 to R106 of docs/V33.0-E5C5-PLAN.md, 21 and 22 Dec 2026: "I'm tired of having to
  keep teaching you one by one. I dont have the time to keep doing that, you need to re review everything and see where can be
  creatively improved", R89). Every one of these is looked for in EVERY film before it ships, unasked:
  THE LENS: wide, close, over a shoulder, from far off with both people in the picture, each picked for what it says ("You can vary
  between wide shots, close ups, all kinds of framing, zoomed out shots, showing both characters from a distance etc. in a way that
  makes complete cinematic creative sense. Right now its all straight on framing that is really bad", R85), a slow push in where the
  drama is (R89), every move eased at both ends (R78); a film's lens is stepped 30 times a second and every jump listed
  (tools/lab/jerkall.py: it found a jump before EVERY cut that no picture showed). The study: docs/V33.0-E5C5-SHOTS.md.
  THE BODIES: nobody snaps from one pose, turn or place to another, in a film, in play or where one gives way to the other (R87, R91:
  one rule, c_yfilm.js blendOf); a neck hardly moves, a head turns a little and slowly (R75); a walk is unhurried and natural (R93);
  someone beside the player turns, eased, to what he touches (R101); two people side by side are thoughtful, never gazing at each
  other (R76, R37). A door, a pillar or a wall through a body or a car is measured, not spotted (R87: tools/lab/doorclip.py).
  THE FACES live: lips from the voice itself, blinks, feeling eased in and out at a natural speed (R71, R74; tools/face,
  masters/v33.0/people/faces.sh), and each face has its own soft light, or it is the darkest thing in the picture.
  THE TALK is whole, as people talk, with nothing skipped that the listener needs ("the dialogues seem too cut and short. In real life
  people dont speak like that, and it seems to jump through alot of missing context", R96; "very mechanical and robotic ... the verbal
  content", R97), and no past is made up for anyone ("There is no need to fabricate those fake background story details", R55).
  THE LOGIC of every line, label and message is read against what has just happened ("There is no need for cheryl to say checked in
  safely when they literally walked up the room together, how did this pass your logic?", R83, R84).
  EVERY PRESS IS ANSWERED, right or wrong, by sight, sound and shake (R99), and a rhythm game asks for the rhythm: hits and misses,
  timing, never won by tapping fast (R90: the echo kind's `strict`). A TITLE CARD stands on black, as every chapter's (R92).
  AND THE WORK GOES SIDE BY SIDE (R63, R106: "Can you try to parallelize your work when you are waiting on something?"): what can run
  without me runs in the background with the next piece going on beside it. (v33.0, R51 to R106)
- EVERY BUILD'S FILMS ARE STEPPED FRAME BY FRAME BEFORE IT IS SENT, AND THE DEPLOY REFUSES A BUILD THAT WAS NOT ("Im tired of repeating the same shit again and again, why cant
  you fucking make it a sop to check for these sort of jerking problems? And the pillar still clips through the entire taxi that is still unfixed", 22 Dec 2026, R112 of
  docs/V33.0-E5C5-PLAN.md; R107 and R111 before it, of bodies shaking in the taxi, which were my own "nobody snaps" rule of build 152). THE STANDING MOTION CHECK,
  tools/filmcheck (its README says how): `ENC_DIST=<the build> sh tools/bslot.sh node tools/filmcheck/filmcheck.mjs` opens the built chapter and steps every film thirty times a
  second with nothing drawn, as the game plays it (a quick moment's slowed clock included), about three minutes; it reads the lens, every head, hips, hand and foot, the taxi,
  the doors, and lists what a viewer would see: a lens that jumps, a body that snaps, trembles, glides or spins, someone in a wall, a door or the car, the two of them nearer
  than 1.2 m, the lens left off its mount as a film ends. MEANT moments are named one by one with their reason (allow.json), KNOWN ones may only shrink (baseline.json), anything
  else is NEW: no pass is written and `tools/netlifydeploy.py` does not send the build (`--no-filmcheck` only at his own "deploy now"). A new chapter with films gets its own
  FILMS table in page.js the day its first film exists. WHAT THE FIRST DAY TAUGHT: (1) the thing he names is looked for among EVERYTHING on the way, never among the things I
  thought of (the "pillar" was a street lamp post on the kerb: I had measured the porch's four columns three times); (2) a fix of mine is run through the check before it is
  believed: three of that day's own rules (a hips-speed rule, a root rule, a place rule) each put a new hitch into a film and each was caught on the next run; (3) a check
  that can be silently skipped is no check: five runs read "no fault" for whole films because the taxi's cabin was merely drawn, so every gate inside the check is on what
  the film says that frame, never on leftover state; (4) what a film adds to the camera it sets, never adds (`camera.position.y +=` in the first glimpse left the lens up to
  1.3 m high for the rest of the sitting, live from build 121 to 154): a film's frame begins with the lens on its mount, and the check reads that it ends there; (5) A FAULT OF A KIND HE HAS NAMED IS NEVER LEFT ON THE KNOWN LIST (a body in a thing, the two too near, a snap): her 2.6 cm in the wardrobe was on it, build 155 went
  live, and he found it the same day (R118: "When cheryl exits the room, she clips into her room's cupboard"). The check reads the posed SKIN against every solid since (three points a centimetre inside), the distance by his own words (a metre and a half
  where both walk), and each ending as it plays with the first choice's mark as well. (v33.0, R112, R118)

- I NEVER GENERATE AN AI VIDEO FOR THE GAME ("I dont want our films to be ai videos"; "If i provided a video, thats fine. Im just saying you should not generate ai videos yourself", 24 Dec 2026, R192 to R194). (v34.0)
- WHAT MAKES THE FINALE A FILM GOES INTO EVERY OLDER CHAPTER, ITS TALK FIRST ("ep 5 chp 5 works and feels like until dawn is because i asked for fuller dialogue to feel more like a movie"; "You need to figure out everything in ep 5 chp 5 that made it feel like a movie and like until dawn, and apply the same to all previous chapters ... But it should not change the mechanics or gameplay of older chapters. I dont need that moth butterfly thing in older chapters", 28 Dec 2026, R300 and R301 of docs/V33.0-E5C5-PLAN.md): the twelve things and the count of every chapter are docs/V35.0-WHAT-MAKES-A-FILM.md, READ BEFORE an older chapter is touched: whole conversations written before one camera is placed, scenes with time in them, Master Zavier seen, somebody with him who feels it, ordinary life first, no holes, fear held back, what happens stays on people. No older chapter's game or mechanics change; the moth stays the finale's. (v35.0, R300/R301)
- HIS CAMERAS ARE HIS, IN EVERY OLDER CHAPTER ("I think the only way to improve older chapters is to upgrade the visuals without touching or changing the camera framing, shots and angles and what has been decided before. Afterall, those shots and framing were all decided by me ,based on my own taste, with many hours invested in deciding them. Your sloppy work cannot match my human taste", 28 Dec 2026, R307 of docs/V33.0-E5C5-PLAN.md, after two openings shot again were "horrifying"): no shot, cut, angle, lens, move or timing of a film from chapter 1 to episode 5 chapter 4 is ever changed, and no words added to one; only what is INSIDE his pictures is made better: faces, bodies and poses, light and graphics, depth of field and motion blur, things built in code replaced by better models that fit the scene, whatever else makes the same picture clearly better. It stands over every ask before it here that says more (R291, R295, R300 to R302). PROVED, never trusted: tools/lens/his.mjs steps every film of an older chapter against the cameras kept of his (docs/lens/his) and stops a build that moved one. THE MEASURE IS THE FINALE ("Ep 5 chp 5 feels like a modern high quality game ... all the older chapters suddenly feels like old 2000s game", R308). HIS ONE EXCEPTION SO FAR, THE GOLDEN MILE'S OPENING (e3c3, 1 Jan 2027: "the cutscene camera movements on both mobile and desktop is pretty clunky, abrupt, awkward. Can you improve it or revamp it, so that it better shows off all the work we've done? ... it should still have a proper cinematic and storytelling flow and purpose", R398): a film is shot again only where he asks for that film, his words laid in docs/lens/his/asked.json, and then as ONE JOURNEY WITH A REASON FOR EVERY MOVE: nothing begins or ends by itself, no black between places, somebody in it whose way it is, no turn faster than 37 degrees a second, and the whole of it filmed on a real chip and read picture by picture (a lens through a bus's post and a hole in the sky were seen nowhere else). (v35.0, R307, R308, R398)
### Camera, scenes and staging

- Everything in a film is a pure function of the film's clock (poses parked at the frame the clock asks for, paths as
  functions), so a seek, a skip and a slow phone land on the same picture. (v6.4)
- cineSeek applies every passed track every frame: a track that changes state says when it stops, anything that must
  survive a seek is a track not a step, and a skip runs passed steps in push order. (v6.12)
- A chapter's play-time frame functions do not run under a cutscene, so a scene drives its own effects (flares, fades,
  ramps) as explicit tracks. (v12.1)
- An opening film keeps its black at its end (keepFade, endFade 1), fades its music with the picture, and ends on the
  light play begins in, so nothing snaps. (v14.1)
- A film ends with its props exactly where play keeps them, by play's own constants, never a new number. (v5.25)
- For a close-up, narrow the lens rather than pushing the camera through the 8 cm near plane. (v6.12)
- Framing is measured in NDC and pixels on the target screen, through a copy of the camera rig; a fixed world size is not
  a size. (v13.0)
- Each shot names the points that must be in frame and solves its distance for this screen's aspect (a portrait phone sees
  a third of the width); every lens position is checked against the set's solids. (v21.8)
- A centre-ray miss is not a clear frame; coverage is a property of the whole frustum. (v14.2)
- Frame an outcome scene from a stated standoff distance, never from wherever the player happened to stop. (v14.1)
- A scene is directed: the camera goes, on the word, to what the words are about and pushes in on the speaker when it
  matters; in a point-of-view scene a cut away from his eyes needs the cast looking at him; a scene with words and no
  direction is not finished. (v21.30)
- Every prop in a scene belongs to that scene's story. (v21.30)
- A look starts from the neutral head and eases onto its target within a neck's reach, aimed from eye level with a slight
  downward bias (a face tilted up reads as disdain). (v6.9)
- A character talking to the player turns his whole body to face him; a turn handing over to a walk ends where the walk
  begins, never a snap. (v14.5)
- A character who speaks plays his talking take on the line's own start, finishes the line before moving off, then goes
  back to rest; a take a scene set is cleared by whatever ends the scene. (v11.4)
- Cutscene paths obey no collision: audit every timeline against the blockers, keep every stand clear of the furniture,
  deal walking lanes by where each man stands so paths never cross. (v5.03)
- To face a model at something use faceFrom(...) + Math.PI (faceFrom aims cameras; a Mixamo rig at 0 faces +z);
  pitch.rotation.x positive looks up. (v5.0)
- Write a shared sign convention down as a named contract (DOOR_AJAR, DOOR_OPEN) and measure it: a guessed or commented
  sign can be wrong. (v4.6)
- In play, a shake, stumble, recoil or sway is laid on the look as deltas and taken off again, so the player's look stays
  his. (v11.1)
- A ghost who is already there is the beat; one who fades in under your eye is a special effect. (v9.5)
- A reaction (a banner, a sting) lands on the frame its cause is seen. (v13.0)
- A change in the world is made on a cut or in a shot that cannot see it. (v24.12)
- A film from play leaves the world in the same state whether it ran, was skipped or never played. (v24.12)
- The viewmodel's cut-off upper arm is never on screen; a held thing stays in a phone's frame (slid inward, never out); a
  prayer clasp never shows the thumbs. (v20.1)
- Hotspot anchors sit at eye height, never on the floor or under the lens at the closest standing spot; a mark the
  chapter turns him to is within reach and inside its aim cone. (v7.5)
- A chapter declares its spawn facing (spawn.rot), turned to what the player must see first within a portrait phone's
  narrow view; what play needs first is staged inside the opening's last line of sight. (v12.3)
- The far plane is 160 m: sets fit inside it, a pocket world past it is never drawn from the main one (distance does the
  hiding), and the sky stands where the stage says. (v8.9) A chapter may declare `render.far` (v32.0, the ninetieth seam: e5c4's road is 305 m
  long); then distance no longer hides its pocket worlds, and the chapter hides them itself (e5c4's worldTick).
- A film set outside the world's fog uses fog-free materials, its sky bubble is a depth surface, and a film opening on
  async assets waits for them in ready(). (v6.6)
- Paint a film set at half the brightness wanted on screen; the tone mapping pales whatever is painted. (v8.9)
- Light new things without adding a light (emissive, painted pools, unlit painted shading): a light costs the phone a
  shadow pass, and changing the light count builds shaders on screen. (v9.4)
- For a coloured glow over a bright surface, normal-blend the hue and add the glow as its own layer; additive colour sums
  to white. (v8.8)
- Never let two surfaces share a plane; offset them by millimetres. (v19.3)
- Sea and sky outside a window are geometry with perspective, never a vertical painted sheet. (v8.9)
- On a phone nothing casts shadows: a contact shadow is painted, and a body sinks a little into what it rests on. (v9.3)
- A doorway is visibly open from both sides and has a walkable way to it. (v8.9)
- Shots look in at the subject; whatever a shot looks straight at is built, never a flat painting. (v24.22)
- A cutscene is skipped only by the Skip button or its keys, and only from 3.0 s. (v6.6)
- A scene change happens in the black: place, warm and land everything before the black lifts. (v16.1)
- The grown Master Zavier is never seen: no mirror, reflection or third-person shot shows him, as there is no model of
  him in the world (Chad: "it will then require a new master zavier model"; `zav` is the equipment panel's figure); every
  shot is his eyes. (v24.56, e4c2 plan) Lifted by him for e4c5's tag-team climax (20 Nov 2026, docs/V28.0-E4C5-PLAN.md R3
  and R5): there Master Zavier is played in third person, his body made from his photograph. Lifted by him again for
  episode 5 chapter 5's films (22 Dec 2026, R73 of docs/V33.0-E5C5-PLAN.md: "Ok show zavier, using the same model as the one in
  the nine prai fight"): that fight's own body, `p5zavier` and `p5zavierh`, never another; play stays his eyes.
- A cramped interior gets a wider lens on a phone. (v24.21)
- Frame and fade a rig by where its body actually is, not its group's spot. (v24.4)
- Lay a long thin strip near the lens in short lengths; it clips badly. (v22.3)
- Whatever is solved every frame of a moving shot (a fit, a clamp, a level chosen) is a SMOOTH function of the film's
  clock: a lens widened a step at a time jumps each time the shot crosses a step. A fit names the one subject it holds,
  never wherever a pan has got to (the call: the lens thrown out to hold the phone and the half-turned aim both). (v25.5)
- A colour over the whole screen (a white flash) is the film's fade in that colour (`fade(.., color)`, the 43rd seam),
  never a card drawn in the picture: the vignette lies over the canvas (a white card comes out grey at the sides), and the
  hands' pass is drawn over the world (his own hands stand on it). (v25.5)
- A flat card of light (a sprite) set among a body is drawn over what stands at its depth (`depthTest` off): tested
  against depth, a bowed face cuts it along a hard curved edge. (v25.5)
- A cutscene ends at its last TRACK (a sting is not a track), so a cue written after it never plays: cue the last sound
  under the fade; chaptertest walks every film and scene and fails a late cue. (v12.3)
- A verb a cutscene calls never plays the sound itself (it stays a scheduled cue the cue log and chaptertest can see) and
  never writes what the cutscene owns, such as the pitch. (v13.2)

