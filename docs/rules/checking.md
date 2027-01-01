# HOW A THING IS CHECKED

(Moved here from CLAUDE.md on 1 Jan 2027, word for word, at his word: "You got so many rules now that everything is over convoluted and way too big for your context". The short form of what matters most is CLAUDE.md.)

### How the work is done and checked

- Measure first, before anything moves. (v8.4)
- A TEST CHECKS WHAT ITS AUTHOR THOUGHT OF: IT IS NOT A NET UNTIL IT IS MADE ONE ("Your automated tests are weak and prone
  to missing things"; "You need to figure out better ways that are 100% reliable. And also figuring out by reading code
  too.", 7 Dec 2026, R85 and R86 of docs/V30.0-E5C2-PLAN.md). "My tests passed" is never the proof for a change that can
  reach many screens or chapters. The ways that do not lean on foresight, used together (docs/HUD-LAYOUT-PLAN.md §3): the
  LIST of what is checked is taken from the source by a script, never written from memory; the code is READ, every rule
  for what it assumes of another; states and words are ENUMERATED (every state the stylesheet tests, every string the
  sheet holds), not sampled; two methods that must AGREE (what the numbers say, what is measured); the exact pixels
  before and after, so any difference is flagged whether or not anyone looked there; the net itself MEASURED by planted
  faults (the share it catches is its strength); the rule held by the game itself on the device where it can be; and
  what no lab here can run (a real Safari, a real Samsung Internet) said plainly and put on his phone by one tap. What
  "100 %" cannot mean (taste; an engine nobody ran) is said, never implied. (v30.0, R85/R86)
- A DEBUG ASKS WHAT NO PICTURE OF A STILL SHOWS AND NO SCAN OF THINGS AGAINST THINGS READS ("Its hilarious your
  comprehensive debugging always still end up with these bloody obvious issues", 11 Dec 2026, R19 of
  docs/V31.0-E5C3-PLAN.md, after a debug that missed a bar across every doorway, a man walking at a fifth of a player's
  pace, a player walking through him and his voice changing line to line). Every chapter's debug also: WALKS THE PLAYER
  INTO EVERY PERSON in play and stands in every walk's way (a person is solid and waits: e5c3desmond.mjs); MEASURES EVERY
  WALK'S PACE on the ground (a clamp that hides a measure reading nothing is a fault: an on-the-spot take is paced from its
  planted foot); PHOTOGRAPHS EVERY DOORWAY AND OPENING from where a player stands (a rail across an opening passes through
  nothing, so no clip scan sees it: e5c3doorway.mjs); and MEASURES EVERY SPEAKER AS ONE PERSON across his lines
  (tools/voiceid.py: eleven_v3 re-rolls a voice's character take by take; a cast voice whose lines read under about 0.4
  to one another, or far from the voice's own sample, is said again, eleven_v4 at stability 0.8 and similarity 0.9 held
  e5c3's Desmond). (v31.0, R19) The same for HIS OWN EYE IN A FILM ("why did the player suddenly fly at so fast speed when
  walking in the corridor to the room?", 13 Dec 2026, R59): a walking shot's keys are spread over the ground at a walker's
  pace, and every film that walks him is measured by its eye's place every 0.1 s (tools/probes/e5c3pace.mjs) before it
  ships: a walk 1.3 to 1.9 m/s, nothing faster but a cut or a blow. (v31.0, R59)
- A PROBE DOES NOT HANG, AND A RESTART LOSES NOTHING ("Look at how fragile your tests and probes are. And always stuck,
  reset, or crash through session resets, wasting my time", 7 Dec 2026, R87). A check that can run without booting a
  chapter does (the HUD lays out without the 3D world); every result is written to disk as it comes and a stopped run
  goes on from the next case; every case has a hard time limit and is counted "did not finish", never waited on; a tool
  that will be used again is COMMITTED the day it is written (tools/sheetgrid.py was rewritten twice in scratch folders
  that died); a probe that lays something in a chapter that also lays it is the only one laying it while it runs
  (capsizes read "no caption" under the fight's own line standing exactly right); and in a shell `a && b && (c) &` puts
  the WHOLE list in the background: a command that needs `b` done is not started on the next line. (v30.0, R87)
- Photograph it: numbers, probes and a plausible bounding box can all say yes while the frame is wrong; a fix is proven to
  change the picture (render it in red if need be) before it is reported. (v13.1)
- Verify a model by photographing each kind on its own, every clip, front and side, before wiring it in. (v6.17)
- Judge a model at the distance the player can walk up to, never only from a wide shot. (v5.31)
- Review on a phone at real size and pixel ratio (his only device): desktop and close-up previews miss the phone-only path
  and minified textures. (v5.11)
- A phone picture holding a window, panel, the HUD or a caption is taken at the phone's real CSS size (390 x 844), never
  twice it: windows lay out in CSS pixels, so at 780 x 1688 the decision's window stood half its real height and hid
  nothing, and Lersi Chin, hidden behind it on a real phone, passed every lab picture. A film frame with no window may be
  larger. (v25.5)
- A walk slowed or a path changed is photographed again through EVERY shot that watches it, not only those the ask named
  (the calmer pace asked for endings B and C left ending D's walk out a doorway and two slivers). (v25.5)
- A harness's "it built" counts the thing itself (the meshes drawn), never a shape of the scene graph (a healthy world of
  three groups failed `children.length > 3`). (v25.5)
- A cut changes what is looked at: a lens changing in one frame while the eye and its subject stay put is a jolt; every
  step framebounce lists is read by where the picture's subjects stand before and after, never by the numbers being whole
  (three such steps passed as cuts). (v25.5)
- A fit is given the EXTENT of what it must hold (a head's two sides as that eye sees it, a thing's corners), never its
  middle; the drawn thing's own extent on screen is measured after (the master's face held at 0.84 of a phone's
  half-width, as asked, his head drawn out to 1.03). (v25.5)
- A sentence written down as his is found in his own message first (two records quoted him in words that were mine).
  (v25.5)
- A probe seeking a film back to its start puts the film's black back first (a seek applies passed tracks and undoes none:
  a film with no fade until its close was photographed under its closing black); a dark picture is neither dismissed nor
  believed until the real path is measured. (v25.5)
- A camera move is MEASURED as a move: lens and subject's on-screen size every tenth of a second, phone and desktop
  (tools/probes/framecheck.mjs STEP=0.1, then framebounce.py). A still from each end cannot show a lens that jumps on the
  way (the note's shot: twelve jumps in three seconds), nor a "push" that makes its subject smaller (the same shot on a
  phone: the note 139 px wide down to 113). (v25.5)
- A film is measured AS IT PLAYS too: a seek freezes every body, so a shot whose look or fit follows a LIVING head
  (`headOf`, `faceOf`) stands still under framecheck and sways in the game. tools/probes/filmlive.mjs plays the film on a
  slowed clock (film and cast a fixed step a drawn frame), writing lens and look at each; liveread.py marks stretches
  where either goes there and back. A FIT never leans on a living head: it holds where a man stands, his take's travel
  beside it (my fit made that morning to hold two heads whole breathed a phone's lens 57.7 to 55.3 degrees and back as
  Pong talked). Where a held shot's LOOK rides a living face, that is a direction to measure and say (e4c2's close shots
  of Lersi Chin do, up to 3.5 degrees as he talks: put to Chad, docs/V25.5-AUDIT.md §6). A shot's fix is measured this
  way before it is called done. (v25.5)
- Where a body's hands are sent is checked against its own cloth and limbs first: measure the height of what stands
  between (his lap, cell by cell); photograph the pose from his side and from above, not only through the film's lens,
  which looked at his face while both forearms went through his lap. (v25.5)
- A phone probe is a touch device (the phone path depends on touch); a narrow desktop window is not a phone. (v14.5)
- A phone's PAGE is shorter than its screen by the browser's own bars (Samsung Internet keeps two: about 384 x 650 on a
  384 x 832 phone; Chrome about 704): a HUD hung from the top, the middle and the bottom is also photographed at the page a
  real browser leaves (tools/probes/samsungfit.mjs), not only at 390 x 844, the whole screen no browser gives. (v30.0, R66)
- Read every frame of a film on both crops (desktop and the phone's centre crop, as contact sheets) before shipping it.
  (v6.8)
- The deep-debug method: read-only lenses, one concern each (save and resume, geometry and framing, sound and timing,
  models and rigs, words and HUD, the engine since the last review, a regression audit of the last pass); a real-input
  phone play-through to every ending; every beat photographed on the phone crop; every finding verified before it is
  touched; verdicts and what was left alone written down. (v18.5)
- Audit findings are leads, not bugs: verify each adversarially (default to refuted, quote today's line, ask whether a
  player can reach it) before fixing. (v12.3)
- Before calling a chapter debugged, review the code added since the last review and play every ending with the sound on;
  report honestly what did not pass; name your own regressions as yours. (v24.5)
- Photograph endings after a REAL play-through as well as after a probe's jump: what play changes and what an ending
  re-stages are read together. (v24.10)
- Never dismiss what a photograph shows as an artefact; measure it. (v24.5)
- Feet on the ground are MEASURED too ("You didn't notice many masters have their feet sunk clipping into the ground?"):
  tools/probes/feetscan.mjs at every phase, on each person's near skin (LEVEL=1), every foot against the floor under it.
  clipscan leaves the ground out (everything stands on it), so a sole under it was never a pair; a take made on another
  body keeps that body's hips: a body is set down by its own lowest contact (c_cast.js groundTakes); a seated one has its
  legs laid to the ground from its seat and is brought forward until its shins clear the seat's front. (v26.3)
- A take's head motion is measured before casting (tools/probes/headturn.mjs: the face's turn against the body, over the
  window it plays in): the kneel's look round swept 54 and 61 degrees either side, and Grandmaster Pho's talk 56 to his
  right, before Chad saw them ("too extreme", "moves too much"). (v26.3)
- EVERY ARM AND HAND IS MEASURED AGAINST SKIN BEFORE A PERSON GOES LIVE ("Look at all the arms and hands clipping issue.
  After so many versions you still get this wrong , dont you ever learn anything at all", 10 Dec 2026, R7 of
  docs/V31.0-E5C3-PLAN.md): jointscan reads joints and limbclip reads capsules against solids and OTHER bodies; neither
  ever read a hand sunk in its OWN thigh or an elbow in its own side, which is what a library take does first on a body
  it was not made on. tools/probes/armclip.js reads the posed skin (every forearm and hand point, and the upper arm's
  elbow half, against the rest of the same body and every other shown body) and counts only where the arm goes IN and
  the picture's own camera can see it (a depth pass); e5c3arms.mjs runs it over every film on a phone's frame and a
  desktop's and over every take of every person (RUN=lab); armread.py lists the stretches. A take that sinks a hand is
  framed away from it (R17) or replaced by another of Meshy's; a measure that reads zero is first proved on a pose known
  to clip. (v31.0, R7)
- Things passing through one another are MEASURED, not spotted ("The environment has many things that clip into each
  other that can be seen in your screenshots, im amazed you were not able to pick up on that"): tools/probes/clipscan.mjs
  over every phase and every 9 s of every film; each pair it finds is a lead, photographed full size and read as a joint
  (a post through a rail, a foot on a table) or a clip before anything moves. A tree is placed by its crown at every
  height (masters/v26.2/trees), never its trunk. (v26.2)
- Test saves at every phase: Continue from each saved phase through the title on a phone, a same-sitting Continue, every
  way into a chapter (Continue, the selector, natural progression), saves from the previous version. (v7.3)
- A ?ch= probe reads and writes no save, so test the real entry paths; a save fix also repairs the saves already on his
  phone. (v18.4)
- Test a same-chapter replay both ways: the pass run twice through the real replay path and diffed; read what reset()
  forgets. (v8.2)
- Probes drive the real input path (real pointer and CDP touch events with their own timestamps), never the press
  function, and simulate what headless Chromium cannot (the long-press menu). (v18.3)
- Test a reaction minigame on a fake clock with a simulated human reaction delay. (v21.2)
- A probe drives as a player can (reach the title through the menu, follow the order as given). (v24.9)
- Probes and harnesses capture page errors and the console, and count what should be there: checking only what is there
  cannot see what never loaded. (v8.5)
- A harness exits non-zero on any false check; runtests reads exit codes, not printed booleans. (v6.3)
- No fixed waits in a harness; poll. (v8.7)
- On a slow box a screenshot after a fixed wait can precede any drawn frame: wait for a drawn frame and for animations to
  settle. (v12.0)
- Photograph a world from play, not under a paused film: cineSeek re-applies every passed track and seek() pauses, so a
  cue only proves itself after resume(). (v6.17)
- Let a chapter boot before driving one of its phases; a beat fired before its first frame is re-applied as a resume.
  (v9.3)
- Every harness runs muted (headless has no touch); when a new thing fails, ask an old thing the same question. (v9.2)
- Make a claim checkable with a stage reporting function (seatStats, ambient, marchRate, palms); the cue log cannot see
  sounds played through worldSfx. (v5.29)
- Take a cue-log baseline before the call, not after the state changes. (v8.2)
- Probe traps: hiding a mesh hides its children; a canvas read-back is blank without preserveDrawingBuffer;
  renderer.info resets on each of main.js's two renders a frame. (v12.4)
- Slow-box probe laws: two 'quick' real clicks are not quick; a synthesized vertical touch is a tap; observe a caption,
  never sample it; a phase jump leaves the line queue full; never return the page's own promise from evaluate; a capped
  chapter clock turns a wait into minutes. (v21.25)
- An optimisation is proven, not argued: behind an OPT switch, the same frame compared pixel for pixel and every matrix
  bit for bit, invariants checked. (v15.0)
- Prove every new check by breaking what it guards, on a throwaway copy, never the real asset. (v14.16)
- WHAT IS SENT TO HIS PLAYERS IS PROVED TO BE WHAT WAS WRITTEN, IN EVERY BUILD ("Are you very sure the code that got removed is completely redundant?"; "Every single line.", 31 Dec 2026, R379 to R382 of docs/V33.0-E5C5-PLAN.md): the chapters go out without their remarks and spaces, and once that lost 1,632 paints their names and every film the sounds got ready for it, with nothing said. tools/sentsame.mjs and sentproof.mjs stop a build on one word; a change to how anything is sent is played through whole in both forms (tools/formsame.mjs) before it goes near him; whatever is laid by a name is asked which rows nobody met (tools/silent.mjs, in every gate). (v35.0, R379 to R382)
- EVERY VIEW IS LOOKED AT FOR WHAT IS WRONG IN IT, BESIDE HIS OWN, BEFORE A BUILD THAT TOUCHES LIGHT, GROUND OR THINGS GOES OUT ("I wonder how many more bugs and issues and problems there are if i didnt look for it and in the screenshots you sent", 31 Dec 2026, R386 of docs/V33.0-E5C5-PLAN.md): a measure of a whole picture passes a black square beside a desk, a pink line across a street, a palm darker than its other hand. One moment for every view his films hold and a look round in every phase of play, each looked at only for faults; what looks wrong laid beside his own of 26 December at the same second; the cause mended, not the spot; and the kind made a check (tools/place/patches.py). How: docs/WORKFLOW.md section 7. (v35.0, R386)
- What finds nothing says so and stops the build: a search, a replace by words, a measure, a take asked of a body (five faults of one night were silent and read as good: docs/LEARNINGS.md, 24 Dec 2026). (v34.0)
- Fix the class, not just the instance: the engine default with a console warning, the harness check or the build-time
  static scan that stops it coming back. (v14.1)
- If the same fix fails twice, the measure is the wrong one; find the measured why. (v9.3)
- Revert a guard written against a hypothesis the moment measurement disproves it. (v9.0)
- Harnesses teleport, so cannot see a sealed route: walktest floods the real collision grid from the spawn and from every
  arrival a stage names. (v7.4)
- A way OUT is proved shut by that same flood, never by the points one thought of: a set only filmed has no solid walls,
  and when a chapter makes it walkable its WALLS are made solid, not only what stands on its floor (his shop's front was
  walled and tried at the front; through its side walls the flood reached 257 square metres for a shop of 17). A chapter
  whose play is one place names it (`stage.keepIn`); walktest holds it there. (v25.5)
- walktest's chapter list (`KEYS`) is written by hand: a new chapter is ADDED to it, and chaptertest fails any chapter in
  the run it lacks (`walk` was green four times for v26.0 without ever walking its chapter). When a harness passes on a
  new chapter, check that it ran on it. (v26.0)
- A chapter whose ground changes (a crowd that moves, a second day) is walked in each ground: walktest floods the first
  frame only, so each phase's own collision is flooded from where that phase puts him (tools/probes/e4c3walk.mjs), and a
  same-chapter replay is read object by object against a fresh start through the card's own buttons
  (tools/probes/e4c3replay.mjs; e4c3who.mjs names what a path is). (v26.0) Since v26.18 the harness walks a LATER ground
  too, where the chapter names it: `stage.grounds = [{ what, enter(), ready() }]` puts it in place as a Continue lands, a
  hotspot belonging to it says so (`ground`), and `stage.keepIn` is read in it (a ground of several boxes: `boxes`). The
  hall's three places failed the first frame's flood, rightly: they are behind a gate the first day keeps shut. (v26.18)
- Harnesses may run on a hard-linked snapshot of dist while the next version builds. (v21.13)
- Reusable probes live in tools/probes, so they survive a replaced container. (v24.3)
- Unshallow the clone before making the backup bundle, so it holds the whole history. (v24.4)
- An urgent change while unreleased work sits on the branch is built from the last released tree in a worktree. (v21.32)
- Deploy first means once the changed chapter has been seen to boot. (v21.1)
- For every engine change, say whether episode 1 can reach it ('unchanged by construction') and run episode 1 as the
  control. (v9.3)
- State a change's cost, measured not guessed; put a costly one to him with the options. (v24.3)
- Audit his mid-turn messages too; they arrive as queued commands. (v21.9)
- Static-scan every film and ending against the live stage: no voice over another; every stretch of 1.5 s or more without
  a voice held by a sound with a reason. (v21.30)
- Check a re-timed film by recording every timed call against a stub before and after, and comparing. (v21.20)
- Propose a chapter's or an ending's shape (line by line where it is content); build only after he approves. (v21.30)
- A sheet past the Drive connector's base64 wall is exported, not published; the last published link stays the one to
  give him until it is published another way (docs/OPEN-ITEMS.md A1). (v7.9)
- Never write something down as impossible without trying it. (v6.1)
- Re-read LEARNINGS before redoing a kind of task; the lesson is often already written down. (v5.15)
- A retired asset leaves the build and the repo (git history and its masters recipe keep it); anything kept in the build
  unused has its reason written down. (v20.0)
- Re-run the previous release's regression probes on the live build before changing more. (v21.27)
- For a device-specific rendering report, ask him for the ?diag screenshot. (v15.2)
- A new sheet's diff against the last one is exactly the cells changed. (v14.2)
- A picture is judged by a reader who does not know what was meant: the end check hands every changed shot (phone crop and
  desktop) to an independent reviewer with only the pictures and the question of what looks fake, blank, floating, doubled
  or wrong, because the author sees what he intended (v24.33's bus-stop advert panel, lit and blank, passed every check
  as 'an advert' and read as a white block). (v24.35)
  WHAT A BLIND READER FINDS IS ONLY A LEAD, AND THE JUDGEMENT IS MINE, WITH THE DESIGN IN HAND ("Your helpers and
  independent reviewers all suck and they have no understanding of the prior context or how things were designed, and
  what was intended"; and "the white line across the door was always intended , how can you not know that?": Jun's thread,
  the plan's own beat, which a reviewer called a stray line and I sent to be removed; and "you didnt even see the biggest
  issues with those images": I led with the reviewer's ranking, a robe's white, over the body's own faults, the brown
  flecks on it and the stick through his wrist). Every point of a reviewer's list is read against the chapter's plan and
  tracker before it is passed on or acted on; a designed thing is struck from it, never "fixed"; every picture of a body
  is read for the body first (clips, joints, flecks, held things: measured by the probes); the ranking is mine. A helper
  is briefed with the design and intent of every part it touches (the plan's sections named, what is intended said
  plainly) and asks before changing anything the plan designed. (v28.0, R28 and R30)
- A pose or motion of a body is judged FULL SIZE, one picture at a time: from in front, from beside, and through the
  film's own lens at a phone's shape (tools/probes/poselab.mjs keeps the game open for it). Never on a contact sheet, and
  never reported as natural without those pictures and the list of what still looks wrong ("i find it unacceptable that
  you find his poses natural, it clearly is not. You are not trying hard enough": v25.2's poses, judged small by their
  author, were two flat hands side by side for a wai). (v25.3) A take retargeted onto another body is a new motion,
  judged the same way before it is wired in: the library's walks (the admin tee's, Meshy's own woman's walk) hold both
  arms out and swing a hand to the waist, a young man's march on an auntie, passed from small pictures and seen in the
  film (tools/retarget.mjs --calm brings the arms in). (v25.5)
- Before a real ceremony or place is designed, ask him what the real one is like, and for photographs: e4c3's Wai Kru
  was first designed as the calmest, whitest place in the game from written sources about other lineages; the real one
  is festive, loud and colourful. (v26.0)
- EVERY PICTURE IS VIEWED FULL SIZE, UNASKED ("You SHOULD ALWAYS VIEW FULL SIZE AND NOT WAIT UNTIL I TELL YOU TO. IM SICK
  OF THIS"; "how did that pass your review? This is not the first time i kept saying things that should not pass
  review and you are absolutely blind"). Whatever the player will see that a change touches (a body, pose, hand, seat,
  joint, prop) is photographed at the phone's real size from where the player stands, and each picture opened at full
  size, one at a time, BEFORE the change is built on, deployed or reported. A sheet of small pictures is an index, never a
  judgement. What looks wrong in each is written down and fixed first; nothing is called done, fixed, rebuilt or seated
  from a number, a lab view or a small picture. Looking is part of making, so deploy-first does not excuse it (the three
  monks went live with wrists broken back and hands like claws my own notes had described; "Pho's armpit: rebuilt" was
  said before it was looked at from his front in the game, where it still had a ragged opening). (v26.0)
- A face, a body or any painted surface a phone draws is judged on a low-resolution phone too ("You also need to consider how it looks on a low res phone or 720p phone, the faces are really bad there": tools/probes/e4c3beats.mjs VIEW=low, 360 x 780 points at two pixels a point), and a still that looks fine is not believed over his phone ("For some reason , it looks ok in your screenshot, but when i play it on my phone it looks absolutely horrendous"): a sheet drawn without mipmaps is SAMPLED, not averaged, where shrunk, and crawls as anything moves, which a still freezes sharp. Measure its texels a metre against the phone's pixels a metre where seen (tools/probes/texdensity.mjs). (v26.1)
- NO SMALL PICTURE IS EVER A CHECK ("You are banned from ever using small picture check, everything needs to be high res,
  full size images. If you need to have multiple images in one image, it should be a high res image, everything you do
  has been low res"). A photograph that judges anything is HIGH RES: a phone's window at its real CSS size (390 x 844, so
  its windows lay out as his phone's) DRAWN at two device pixels or more to one (780 x 1688 and up: tools/probes/e4c3beats.mjs
  by default), a lab picture at a thousand pixels or more a view, a detail taken with a narrower lens, never by enlarging a
  small picture. Several pictures in one image keep each one's full pixels; a whole larger than a viewer shows at its own
  size is opened a piece at a time. He sees the pictures the work is judged by: a low-res picture is a check nobody could
  have made. (v26.0)
- THE REPOSITORY IS PUBLIC (checked 11 Nov 2026). Photographs of real people and lists of names are never committed: his
  reference photographs live on the working machine under a path git ignores (`masters/v26.0/ref/`), described in words in
  the plan with their checksums in the research note, asked of him again if the machine is replaced. No part of a
  photograph showing a face or a name goes to a picture service, and nobody in one is copied into the game (no face,
  tattoo, name or group's badge). (v26.0) His photograph of Master Zavier (20 Nov 2026, R5 of docs/V28.0-E4C5-PLAN.md),
  sent for his model to be made from it, is the one exception at his word: it goes to the picture services, cut out of
  its place; still never committed.
- A HAND'S SKIN IS MEASURED AGAINST ITS OWN BONES before any hand is posed ("Why did you not see this problem all this time,
  and needed me to tell you it?" ... "How do you ensure this kind of finger fix can be saved for future reuse?": Grandmaster
  Pho's middle fingertip, carried by his rig's old end site, stuck out while every joint check passed: the checks read
  bones, and the contact check dropped the points it could not name): tools/probes/fingerskin.mjs on every rigged body whose
  fingers a chapter bends; a measure grouping points by a bone's name counts what it cannot name, never drops it; a graft
  proves what it assumed (tools/fingergraft.mjs fails unless the old end site carries nothing). A staff held in a hand and
  the arms' range after every take are written down by number in docs/LEARNINGS.md (v28.0), the reference code chapter
  5's PHOGRIP5 and LIM5. (v28.0, R39/R40)

