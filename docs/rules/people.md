# PEOPLE: bodies, faces, hair, hands, how they move

(Moved here from CLAUDE.md on 1 Jan 2027, word for word, at his word: "You got so many rules now that everything is over convoluted and way too big for your context". The short form of what matters most is CLAUDE.md.)

- His models as delivered: never alter his files or their paint (a ruling like 'no green' applies at runtime); a scan's
  own flaws stay. (v12.4)
- Every amulet, sacred image and hero model he gives keeps full detail (every triangle, every map) wherever seen close; a
  lighter level only for distance. (v14.14)
- An important person is never drawn up close from a lighter body ("30k triangles up close should never have been
  allowed"): the people the story turns on (Ton, the woman at the bench, the seated masters, the woman lighting the
  candles, Grandmaster Pho) switch to their full model within 2.2 m; the crowd, dancers, children and the row's monks
  keep lighter bodies (a full body costs about 50 MB of a phone's graphics memory: "Only the important people like ton,
  candle lighter female, seated masters, pho, and those that already are built this way can retain."). A person is
  photographed from as close as the player can walk, the body drawn there read. (v26.5)
- Ajahn Krukai's model stays untouched; chaptertest pins it. (v23.5)
- Episode 2's admin-tee buddy (`admintee`) is overused: never cast again, not even as an extra walking past ("I dont want
  the admin green tshirt guy, he is overused"). (v24.37)
- A GOLD aura or glow is Grandmaster Pho's alone ("Golden will be used for grandmaster pho only"); Lersi Chin's light is
  white only and subtle, meditating, chanting and blessing ("use only white, and make the white glow more subtle"); no
  other master gets gold. (v25.5)
- Episode 1 chapter 3's auntie (`granny`) is overused, never cast again ("Dont use this auntie as she has been used many
  times. Use the thai green shoplady that has never been shown to the player before"): the woman at his counter in e4c2
  is his own woman in the green blouse (`e4stall`), his pick. Before a model gets a new part, count where the player has
  met it and say so. (v25.5)
- A HAND IS SHOWN ONLY WHERE IT CAN BE SHOWN RIGHT ("there is so many extremely awkward hand poses, hand animations and
  actions in this chapter. Either fix them, or skip the unnecessary ones. For example you dont always have to show the first
  person hands grabbing something, and can just show the object floating as being picked up. There is way too many bad
  twisted mangled hands in this episode. And too many character models clipping into things."): every hand on screen (his
  own in first person, or a character's) is posed as a real hand holds it (learned, measured by jointscan and
  fingerskin, photographed full size) or not shown: a thing he picks up or carries may float, no hand drawn; a shot may
  turn or cut away from hands. Never a twisted or mangled hand. (v29.0, R17)
- A RESTING HAND LIES FLAT, AND NO FINGER IS CURLED ("The fingers look absolutely ridiculous and you passed it? Unbelievable.
  Why dont the hands just sit flat on the thighs when you know damn well you suck at making fingers natural? I've said this
  so many times and you still dont remember. You're wasting my time and credits"): a seated person's hands lie flat on
  the thighs, palms down, fingers straight and together, thumb alongside; never a clasp, curl, fist or moving thumb. A
  hand that would hold, close or knock is cut away from, or the thing floats (R17); a thing carried on the hands lies on
  flat, open palms. Passed BY ITS NUMBERS (the play's in-page handRead, reading a forearm with twist bones piece by
  piece): every finger joint straight (bent toward a curl 10 degrees or less); fingers fanned no wider than half the
  hand's own fan (on these rigs 6 to 14 degrees at the knuckles, 6 to 8 between neighbours: a finger can be straight and
  squeezed in, or fanned; both numbers cannot be small at once); the palm on the thigh (gap 0 to 1 cm, no deeper than
  0.5), facing down within 25 degrees; the wrist 15 or less each way; a forearm turned for a palm laid down spread along
  its twist bones, no piece past 35 degrees (a rig whose bind holds the palms forward needs 160 to 200 degrees in all);
  fingerskin clean. My eye never passes a hand: I passed Grace's and Marcus's clasped hands from pictures, beside real
  photographs, and they went live looking ridiculous (build 5). (v29.0, R20) SINCE R35/R36/R37 (Meshy's takes, below): a
  body made here rests its hands as Meshy's own sitting take has them, nothing bent by code; these numbers still read a
  take, and a take whose hands fail them is replaced by another of Meshy's.
- A crowd of repeated models is SOLVED for maximum visual diversity (a balanced deal, a seeded shuffle, a local search
  over neighbours), with a stats report keeping the claim checkable. (v5.29)
- A lighter body keeps its paint: made lighter for a phone, its triangles are lowered (by the generator's own remesh)
  and its texture stays high wherever seen close ("I thought the issue is mostly due to textures and not the triangles.
  As long as texture remains high res, it should be ok?": e4c3's first people had faces smeared by a sheet cut to 1024,
  not by triangle count). (v26.0)
- MY EYE IS NOT A CHECK FOR A BODY ("Know your own limits, and dont pretend you know everything"; "If you are not sure why
  you are not able to tell whats the problem, then dont act smart and say it is solved"; "Stop pretending you know what is
  the problem"; "I want a real solution to this stupid blindness of yours, not for you to keep apologizing and fixing only
  when i repeat it"; "Biggest joke ever to see you call that arm natural": of the taper woman's arm, her elbow behind her
  back, and the brown hermit's fingers, reported as looking right; and of my first answer, which left the judging to him:
  "This is NOT the solution, the solution is for you to know how to fix it, not for me to do more work for you"). A body,
  pose, hand, arm or finger is never called natural, right or fixed on my judgement of a picture; the checking is mine,
  never his. Each pose is LEARNED before it is built (how a real person holds it, from real photographs: which hand, where
  the elbow is, the wrist's bend, the fingers' curl and spacing, as numbers), BUILT to those numbers, MEASURED against a
  real body (tools/probes/jointscan.mjs: every finger, wrist, forearm, elbow, shoulder and knee of every person against
  human ranges), and set BESIDE A REAL PHOTOGRAPH of a person doing the same from the same angle, every difference
  written down and closed; only then does it go to him. A report says what was checked and what I am unsure of, never
  "looks right"; I never guess at what he points to and call the guess the problem. (v26.3)
- EVERY CHARACTER'S ANIMATIONS COME STRAIGHT FROM MESHY, ON THAT CHARACTER'S OWN RIG, AND ARE PLAYED AS THEY COME ("send
  that to Meshy to generate the 3d model, then rig it, then add animations", 11 Nov 2026; "Why didnt you just use the
  models as is from meshy with the animations from meshy, instead of keep breaking the finger bones like that?", "I
  thought my original instructions have always been to add animations directly from meshy? Why didnt this get
  remembered", and "I said before the whole meshy flow should include rigging and adding animations all directly from
  meshy", 30 Nov 2026). THE WHOLE FLOW IS MESHY'S: model, rig and animations. A body made here is rigged at Meshy and given
  Meshy's own animations (its library, or its text-to-motion laid on the rig by Meshy) on its own rig, about 3 credits
  each; never another body's takes retargeted onto it to save credits (e5c1's Grace and Marcus wore the hermit's, Amma's,
  Mala's and Jun's, and every broken hand of R20 to R34 came from those and from my code laid over them); no finger,
  thumb, wrist or hand bone of it bent by code. A take that does not fit its place (a seat's height, a thing the hand
  must reach): the place or the shot is fitted to the take, or another of Meshy's takes is bought; a hand that would have
  to do what no take does is cut away from (R17). Meshy keeps a task three days: rig from our own copy of the model when
  its task is gone (meshy.py MODEL_FILE). His own delivered models with their Meshy takes are this already. (v29.0,
  R35/R36/R37) HIS ONE EXCEPTION, EPISODE 5 CHAPTER 3 ONLY (11 Dec 2026, R38 to R40 of docs/V31.0-E5C3-PLAN.md: his picture of the
  two on the lobby sofa, their hands circled in their thighs; "why dont you have a formula that instantly fix it?"; and his
  answer to the two options: "Fix it but only in this chapter , I dont want to have to go back and check every chapter
  myself"): there, a SEATED person's arms are raised by code from the shoulder and the elbow (a two-bone solve, the elbow
  toward its own place raised by what the forearm needs) until each hand rests ON the leg, 8 mm clear, read once a person
  on the posed skin (c_yfilm.js seatLift, seatLiftOf, seatLiftOff); the hand, the wrist and the fingers stay exactly as
  Meshy's take made them. LAID AGAIN IN EPISODE 5 CHAPTER 5 at his R21 there (20 Dec 2026: three pictures of Cheryl's
  borrowed seated takes, her forearms sunk to the wrist in her thighs, ringed, no words), the same code copied into its films
  (masters/v33.0/parts/c_yfilm.js, her two seated takes, a lift read a take). Every other chapter as the rule says.
- HOW A PERSON WALKS, STANDS AND TURNS IS SOMEBODY'S OWN, RECORDED, NEVER A TAKE BENT BY CODE ("Zavier's walking animation is still robotic, stiff, and his hips still sway too much like he is catwalking"; "he stands bent as though his butt is poking out"; "It looks like a female body"; "he rotates in place ... so stiff awkward
  and robotic", 25 Dec 2026, R270 to R273 of docs/V33.0-E5C5-PLAN.md): the CMU library (free, credited; 2,500 recordings of people) is read before any motion is made; a walk is laid whole (tools/manwalk.mjs), a turn where somebody stands too (tools/manturn.mjs), a stand is made on the body as it was modelled and looked at FROM THE SIDE; a walk passes
  tools/walkread.mjs (`jut`, the hips from under the shoulders, 1.5 cm or less; the standing knee about 14 degrees) and tools/gaitsym.mjs; a body passes tools/breadths.mjs (shoulders to hips: a man about 1.42 or more, a woman about 1.25). (v33.0, R270 to R273)
- HAIR REFLECTS NOTHING, AND THE SIMPLE ANSWER IS TRIED FIRST ("why both his and cheryl's hair look so plastic and reflective"; "Why his whole hair still looks so plastic?"; "You could have just made it non reflective", 26 Dec 2026, R275, R287, R288): a generated head of hair is lit softly and gives back no shine of a lamp, a room or a rim, in every chapter made or lifted from now on; and when a thing is wrong because of something, the first try is without that something, before anything is built to tame it (a night of taming the shine lost to ten minutes of taking it away). (v33.0, R288)
- A FACE IS A LITTLE BEFORE ITS VOICE ("There always seem to be a slight delay between what was spoken and the facial animations", 25 Dec 2026, R274): drawn ahead by the time a picture takes to the screen and 45 ms (cast.mjs AHEAD); measured by tools/face/voice/lag.mjs. (v33.0, R274)
- AN ANIMATION LIBRARY IS KEPT, AND READ BEFORE ANY MOTION IS MADE ("Why keep wasting credits generating new animations when
  you could have just reused old ones"; "You were supposed to maintain an internal animations library so you can easily
  reuse things", 20 Dec 2026, R16 and R17 of docs/V33.0-E5C5-PLAN.md, after the finale's Cheryl was given seated takes
  written for her by text-to-motion that reclined her like a sit-up, while the game already held proper seated takes):
  docs/ANIMATION-LIBRARY.md, written from the shipped files by `python3 -I tools/animlib.py` (every take of every rigged
  body: its rig, length and chapters; `--find <regex>` searches it), with what each was measured and judged to do
  (docs/animlib-notes.json), is searched FIRST. A take already in the game is reused: laid on the new body in world space
  (`node tools/retarget.mjs <take file> <target> <out> <take> same --align --hips` between two Meshy rigs), tried in the
  game without a build (tools/probes/swap.mjs: SWAP=<asset stem>=<file>), measured and photographed ON ITS SEAT OR PLACE
  like any take, never floating in an empty room (R19). A take is bought or written only where nothing there fits; the
  library is written again whenever a person or a take is added. His R16/R17 stand over R35 to R37's "never another body's
  takes" for a take that measures clean on the new body. (v33.0, R16/R17)
- A BODY'S REFERENCE PICTURE STANDS IN HIS A POSE, PASSED BY NUMBERS, AND MESHY MODELS IT AS IT STANDS ("This is what a
  proper a pose should be"; "Why are the wrists bent? Why do u keep passing things that are obviously wrong"; "why are her
  hands so small"; "You should just generate based on your reference image without the a pose setting on meshy", 1 Dec
  2026): arms straight about 30 degrees out, palms to the floor, wrists straight (each hand the forearm's own line),
  fingers straight and together, thumbs alongside, each hand a real adult's size. MEASURED against his photograph by
  tools/probes/apose.py before it goes to Meshy (wrist within 5 degrees, the hand edge-on from the front, no finger kink
  over 10, the hand 0.105 to 0.12 of the body's height), never passed by eye; Meshy's image-to-3D with NO pose setting
  (its a-pose turned the palms forward); rigged with NO FINGER BONES, as his own models (meshy.py FINGERS=0); and no code
  pass bends such a body's hands (the hands' pass copied from chapter 5, handsTrue, rebent Grace's and Marcus's fingers
  every frame: off for them, `P.ht = null`). The record: masters/v29.0/people/PROMPTS4.txt. (v29.0, R45 to R55)
- A generated model is not made a second time without his yes ("Why did you generate 4 models of zavier, when the first
  one already looked the best? You are burning my credits": Master Zavier's body was generated four times, 50 Meshy
  credits each, the first refused by me for its joined fingers and never shown to him). A model back with a fault is
  shown to him as it is, the fault said plainly, with what another would cost in credits; he picks: keep it, mend it
  here at no credits, or pay for another. A job that failed outright (nothing usable) is still re-run unchanged (v24.3).
  Once he has said which one he wants, it is used at once, no further options and no work on the others ("Stop wasting
  effort and just use the first model unless there is a very strong reason to use the 4th model": he had said twice the
  first looked best and was still handed three choices). (v28.0)
- A FACE NEVER DROPS AND ITS EYES NEVER TWITCH, IN ANY SCENE OF ANY CHAPTER ("Are the eyeball and lashes fixes always on and consistent throughout the entire chapter and every cutscene?"; "Sonetimes the eyes and
  iris and the white glitter in the eyes of both characters seem to randomly twitch and move rapidly left to right or right to left ... How to fix it in a way that works across all scenes automatically and in future
  chapters?", 23 Dec 2026): a face large enough to be read is always the full body's; one place lays every eye (c_zface.js eyesGo): it goes once, eased, when what the person looks at is really elsewhere, then rests; never a
  random dart, never a target let go or changed in a step. A later chapter with a moving face takes that code as it is, and its films are read by the motion check's kind `face`, which stops the build. (v33.0, R167, R169)
- A NEW PERSON'S FACE IS MADE BY ONE COMMAND AND PASSED BY ONE CHECK ("Will these learnings apply automatically to future models and chapters? So that i dont have to go through the same shit everytime we do a new
  chapter?", 23 Dec 2026): `sh tools/face/newface.sh <key> <body .glb> --man|--woman --work <folder>` takes a body straight from Meshy and brings its eyes, lids, lashes, brows, nostrils and mouth to his own picks for
  Zavier, no number set by hand; `sh tools/face/facecheck <file>` passes or refuses it by 38 limits, each a fault once named; chaptertest fails a face that never passed; the moving face is the engine's (docs/FACE-STANDARD.md section 5).
  A target changes only on his word, in tools/face/standard.json, and the next face follows. A face is still looked at full size in the game before it goes to him. (v33.0, R166)
- MASTER ZAVIER'S FACE IS CALM ("Zavier's facial animations should be more neutral, calm, pensive and not too expressive, but still reactive in small ways", 24 Dec 2026, R184 of docs/V33.0-E5C5-PLAN.md): wherever his face is seen, at
  rest and thoughtful, the feeling there but held, answering what is said in small ways only (a lid, a glance down, a breath of the brow); never a grin, a brow flung up, an open show of fear. Others keep faces of their own. (v34.0, R184)
- A FACE IS STILL AND ITS EYES ARE OPEN ("Cheryl's eyes are always half closed all the time and overly twitchy and overly dramatic. Zavier's eyes also have that problem plus he keeps emoting for no good reason ... a smirk and smug for no
  reason"; "you need to ease the facial expressions they are extremely rigid and stiff looking"; "the lips dont match and sync the voices", 24 Dec 2026, R185 to R187): nothing on a face moves unless something in the story moves it; it comes
  slowly, is small, and stays; never one side of a mouth; lips made from every sound of every word (tools/face/voice/lips.py) and kept in time by the sound's own clock. The motion check stops a build whose faces fail it. (v34.0, R185 to R187)
- HIS CHARACTERS ARE NEVER REBUILT UNASKED ("What the hell are you doing? I didnt ask you to rebuild the characters", 24 Dec 2026, R200, when an ask for better facial ANIMATION was answered with new heads and hair): how a thing moves is mended on the thing as it is; a new face, body, hair or skin only when he asks for one. (v34.0, R200)
- NOBODY IS BURNT TO WHITE ("Why some screenshots the faces and body of certain characters get so blown out and become totally white and bright?", 30 Dec 2026, R355): a generated body's skin is painted about twice as pale as real skin, so in good light it burns; every face in a round of pictures is measured against live (tools/place/faces.py) before a build. (v35.0, R355)
- A SHADOW BELONGS TO WHOEVER THROWS IT, AND WHAT IS WORKED OUT BEFOREHAND IS PROVED IN MOTION ("The shadows system seems pretty glitchy and very quickly changes position or rotates in a very unnatural way when player is walking around the area"; "figure out if prebaked stuff becomes glitchy and flickering later on in live gameplay or movements or cutscenes", R371, R368): nothing of a shadow, a light or a shade is asked for from where the PLAYER stands; each person has their own, from the lamp over them, still while he walks. A build that touches light is walked round in every place (tools/place/shadowwalk.mjs) and its films looked at ten pictures a second beside his own (tools/gpu/steady.sh). (v35.0, R368, R371)
- A PLACE MADE ANEW IS MADE ANEW WHEREVER IT COMES BACK, AND NOTHING STANDS WHERE NOBODY WOULD PUT IT ("During the later flashbacks to this scene, make sure those flashbacks are also updated to this new look as well"; "why is there an annual calendar on the pillar of the hdb void deck? It does not make sense, its a public space", 1 Jan 2027, R396 of docs/V33.0-E5C5-PLAN.md): every later memory, flight and picture of a scene is listed from the source (who asks for that place, and every film that shows it) and changed with it, in the same build; and before a thing is hung or stood anywhere it is asked who would have put it there. (v35.0, R396)
