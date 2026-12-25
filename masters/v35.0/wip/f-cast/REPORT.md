# FACE-CAST: the whole game's faces, and how one system reaches all of them (R170, 24 Dec 2026)

His question: "How do you ensure this can be applied across the entire game across all chapters and episodes?"
The table of everyone: CAST.md (to read), CAST.json (for scripts). Everything below is counted from build 170's own files by the scripts named in section 9.

## 1. What decides things

1. **One system in the engine can reach every chapter.** Every person in 25 chapters is loaded, copied and drawn through three places the engine already owns, and the engine already knows every voice as it is said. Proved by running it: with no chapter touched, my page found, from the voice alone, the right person's head for **395 of the 400 film lines whose speaker is in the picture** (99 %). The other 5 are lines where one body stands for several men at once (e2c1 `b1huh`, e2c3 `s3brief` `b3D`, e3c2 `lw2look` `lw2pull`): there a chapter names which one. 110 more lines are said by someone out of the picture and need nothing.
2. **Faces are seen SILENT longer than talking**: 2,122 seconds of readable faces that are listening, waiting or afraid, against 1,540 seconds talking (all films, 120 px or more on his phone, turned to the lens). So eyes, blinks, brows, breath and mood come before better lips. Darren: 239 s readable, 46 of them talking. Ryan: 130 and 17. Amma: 96 and 2.
3. **Three moving faces at once are enough**: in 99.9 % of 9,420 seconds of film there are three readable faces or fewer (none 64.3 %, one 31.9 %, two 2.7 %, three 1.0 %). That fixes the phone's bill whatever the size of the cast.
4. **Eight people carry 62 % of all the talking faces**: the finale's three (28 %) and Pho, Darren, Ryan, Desmond and Lily (34 %). Pho alone: 404 s of talking face in five chapters, more than any other person, and 517 s more beside the player.
5. **Nobody in the game has a jaw, eye, brow or lip bone** (189 rigged files read). Shapes are the only way, as in the finale.
6. **The recipe takes 12 of the 18 people made here as it stands. It takes none of the people Chad sent for episodes 2 to 4**, for two small reasons, not a deep one: their bones are called "mixamorig:Head" and the tool asks for "Head" (33 files); and 14 files keep the face in a later piece while the tool reads the first (Pho, Ton). Through a copy with those two things cleaned, all 16 of his that had stopped were measured, Pho, Lersi Chin, Pong and Krukai among them; in four of them an eye is still misread.
7. **His own models need his word, once**: not because a file would change (it need not: section 3) but because closed eyes and an open mouth were never in his scans, so what is seen of them is new.

## 2. Who, how long, how near

- 1,943 lines, 8,005 s. By anyone but the player: 922 lines, 3,874 s.
- The lens in films comes to 0.3 to 1.5 m of a face through a 26 to 60 degree lens: the big ones stand 450 to 1,300 px tall on a 1,688 px screen (Zavier 1,295, Cheryl 1,095, Darren 1,072, Pho 819, Ryan 763, Ravi 725, the medium 699, Lily 695, Lersi Chin 692, Ton 671, the collector 587, Mala 585, the first master 569, Amma 562). In play (72 degree lens) a face is 290 px at a metre, and in most chapters nothing stops the player at arm's length.
- Talking face seen in films, seconds: Pho 404, Zavier 258, Cheryl 151, Lersi Chin 80, Pong 52, the encik 48 (small: 158 px), Darren 46, the owner 42, the collector 41, the medium 39, Koh 34, Desmond 28, Lily 27, Pim 24, Krukai 24; the rest under 21.
- Per chapter (CAST.md section 4), readable faces are most in e5c5 (567 s), e4c3 (453, nearly all Pho), e4c4 (390), e4c5 (329), e5c2 (301), e5c4 (297), e5c1 (250). Episode 2 has 55 s in all; ch4 none.
- Faces at rest matter for the choice of shapes: Jason, Benny, Mei Ling, Rose, Pim and Ton were made SMILING, Jason broadly with his eyes narrowed to 4 mm. In frightened scenes that is a fault on the open list (e5c4 items 9 and 13). For them the first shape is "smile taken out": no credits, no new body (a new one costs about 60). **Ravi does not smile**: drawn straight on he is worried, brows up in the middle; the tracker's list is wrong about him.

## 3. The rules that bind each, and what a separate face file does to them

The full list, person by person, is CAST.md section 3. The ones that decide:
- "His models as delivered: never alter his files or their paint (a ruling like 'no green' applies at runtime); a scan's own flaws stay." (v12.4)
- "Ajahn Krukai's model stays untouched; chaptertest pins it." (v23.5): the file, its key and e3c1's use of it.
- Pho's look D: "unlit, except for the robe"; "never put lit against it again". (v24.52)
- "Every amulet, sacred image and hero model he gives keeps full detail" (v14.14); "An important person is never drawn up close from a lighter body" (v26.5); "A generated model is not made a second time without his yes" (v28.0).
- Episode 1 is the base game: "Base-game feel is its own decision, put to Chad apart from the chapter work" (v6.17).

**An added face file** (`<key>face.glb`: the face, a mouth's inside, the lids, the shapes; bound to the body by its bones' names; with a list of which of the body's own face triangles it replaces):
- does NOT change: his file's bytes, its checksum, his sheet, his takes, his rig; any chapter that does not ask for it, bit for bit (so Krukai can act in Season 2 while episode 3 stays as it is).
- DOES change what is seen: lids that close (skin over the eye that was never scanned), a mouth's inside, his paint moving with brows and cheeks; while at rest it can be exactly him.
- must be built "as delivered": none of the recipe's paint steps (eyes raised, brows drawn in, shade taken out) and none of the check's 37 limits, which are Chad's picks for Zavier, not for these men. Neither exists today: chaptertest refuses any file with a `blink` shape that has not passed. That is a new mode of the recipe and a new class of the check.
- **Pho**: his face is drawn as its own paint with no light on it, so a crease or a cheek's bulge made only by shape will NOT show. What moves the outline or the paint will (lids, jaw, lips, brows). Creases on him must be painted by the engine, softly, or left out.
- The four bought people (the engine's ghost, Ma, the tang-ki, the standing man) are CC BY 4.0, "Author must be credited. Commercial use is allowed." (their Sketchfab pages by api.sketchfab.com, read 24 Dec 2026): changing them is allowed with the credit they already have.

## 4. Can the recipe take them (tools/face/newface.sh, its measuring step run on 42 people, outside the repository)

| result | who |
|---|---|
| as it stands, good numbers | Darren, Ryan, Lily, Grace, Marcus, Mei Ling, Rose, Pim, the collector, Mala, Ravi, Jun; the auntie of ch3 (coarse sheet); the lady in red |
| runs, but its numbers are wrong | **Desmond** (reads the glasses fused to his face as a fold of skin 22 mm before the lid); **Jason, Benny** (eyes narrowed by a smile: not read); **Koh** (lips parted on a painted tooth, iris 13.3 mm: a wrong height); **Amma** (sunken, clouded eyes); the pontianak (parted lips, painted teeth) |
| stops at his bones' names; good through a cleaned copy | **Pho** (one eye misread at a flake of skin over the iris), **Lersi Chin, Pong, the owner, the first master**, the monk, the encik (one bone missing as well), the Yin keeper, the green-blouse woman, and episode 2's soldiers |
| the same, but an eye cannot be read | **Krukai** (heavy dark lids), the medium (his eyes are broken in the paint; iris 9.5 mm), Pa Noi (stray squares), Ton (a smile; his face in the second piece) |
| stops for good reasons | the towkay (an eye and a mouth corner broken in the paint; he is a stand-in anyway), Ma (her file lies in another pose), the boy (no bone at the crown), the staff man (ten pieces, the only one with real eyeballs, teeth and lashes), the tang-ki (410 drawn triangles: no face a tool can find) |

What the recipe assumes: bones named Head, neck, Hips, head_end, headfront; the face in the file's first piece; one sheet; an upright body at its true height (it checks by the iris: 11 to 13 mm); painted, open, unsmiling eyes; closed lips; nothing in front of the eyes. **Six additions make it take everyone in waves 1 to 3**: any bone names; the piece that holds the head; "as delivered"; a neutral first (smile out, lips closed); things worn on the face kept still (glasses, loose locks) or carried by it (moustache, beard, a mark on the brow); a triangle budget (his people have 4,000 to 25,000 triangles in the head against 24,000 to 163,000 in ours; the recipe already made the clerk's 2,900 into 42,000).

## 5. What it costs, what it gives, and the waves

Measured on the finale's three: a face adds **0.8 to 0.9 MB** to a download (geometry 0.38, 11 shapes 0.25, lid pictures 0.2 to 0.29); each further shape about 20 KB, so about 50 shapes make it **1.65 MB**. Lip movement for every line of the whole game: about 120 KB packed (133 lines are 17 KB today). Which voice is whose, for all 1,943 lines: 6 KB.
On the graphics chip, one live face: 9 MB at 11 shapes, **43 MB at 52** as three.js stores them (4-byte numbers, places and normals; node_modules/three/src/renderers/webgl/WebGLMorphtargets.js), and the same again in the page's memory. Places only, in 2-byte numbers, in a store of our own: **11 MB at 52**. With three alive at once: 27, 129 or 32 MB. "Alive" has to be made true: three.js keeps every face it has once drawn on the chip until its body is thrown away, so the engine must put away the ones that are not near. (A full body near the lens is already about 50 MB, v26.5.)
Credits: none, for anyone already in the game. My time: a guess from one measured case (the clerk, 1 h 34, which included mending the recipe): 25 to 45 minutes each, 5 to 7 of them the machine's; Pho about 3 hours, because he sets the "as delivered" way; moods and direction of scenes are not in it.

| wave | who | talking faces covered, running | silent faces, running | talk beside the player, running | my time |
|---|---|---|---|---|---|
| 0 | Cheryl, Zavier, the night clerk (the new shapes on faces they have) | 28 % | 7 % | 4 % | 0.5 h |
| 1 | **Pho, Darren, Ryan, Desmond, Lily** | 62 % | 50 % | 42 % | 6 h |
| 2 | the rest made here: Mala, Amma, Ravi; the collector, Koh, Jun, Ton; Grace, Marcus; Pim; Jason, Rose, Benny, Mei Ling; and three shapes each for the pontianak and the lady in red, whose faces fill a third of the screen as they strike | 74 % | 71 % | 59 % | 9 h |
| 3 | his own: Lersi Chin, Pong, the owner, the first master, the monk, the medium (eyes painted again), Krukai (for Season 2), Pa Noi, the Yin keeper, the green-blouse woman, the encik | 95 % | 92 % | 89 % | 10 h |
| 4 | episode 1 (his separate word): the tang-ki (a painted set of faces; 85 s readable, up to 985 px), Ma, the auntie, a jaw for the engine's ghost; and the staff man | 98 % | 96 % | 89 % | 6 h |

Not worth it, and why: the towkay (a stand-in: his face would be thrown away with him), the admin-tee buddies (never cast again; never over 149 px), the soldiers in helmets (88 px), the crowds, the tentage's audience, the hermits and the two seated masters (silent, far), the boy (the player himself, 4 s in all), Appa (158 px), the Prai and Amma's burden (light bodies in shadow), the taxi driver (from behind), the headless soldier.
Heaviest chapter: e5c4, thirteen faces, +12 MB at 11 shapes, +21 at 50, on 133 MB. No other chapter gains more than 8. If that is too much there: Marcus, Darren, Ravi and Mala are only extras in it and can go without (-7).

## 6. Each chapter's code, and what would change

**The three places in src/main.js:** (a) where a file is read (the loader every chapter is handed) and copied (`cloneSkinned`): a face is known by its shapes' names, or laid on from its added file; (b) where voices are known: a film's list of cues (`c.stings`: at, kind), a pure function of the film's clock, and play's `voiceHold` / `liveVoices`; (c) the frame, just before drawing: the nearest three faces are given their shapes. A chapter then declares its faces, says its moods, and nothing else. The finale's own code (c_zface.js, 150 lines, and the hooks in c_cast.js) is what moves up.

| chapters | how heads and faces are driven today | files that change |
|---|---|---|
| engine | nothing about faces or shapes in it today | src/main.js (or a src/face.js it takes in), src/chapters/chtest.js, fixturetest.mjs, chaptertest.mjs, build.py (asset rows), tools/face/* (the six additions), docs/FACE-STANDARD.md |
| ch1 to ch5 | heads turned by hand, bone by bone; ch4 has nobody | src/chapters/ch2.js, ch3.js, ch5.js (wave 4 only); then the single-file build grows too (csptest) |
| e2c1 to e2c5 | each its own `mkRig`, `castSay`, `headLook` | src/chapters/e2/e2c1.js, e2c2.js, e2c5.js (the encik) |
| e3c1, e3c2, e3c3 | `mkRig` with a nod; `mkSitter`; `rigTurn`, `headOf` | src/chapters/e3/e3c1.js (only if he wants Krukai's face there: it is pinned), e3c3.js |
| e3c4, e3c5, e4c1 | `mkPerson`; from e4c1 `gaze`, `headOf`, `faceOf`, and a nod while talking | src/chapters/e3/e3c4.js, e3c5.js, src/chapters/e4/e4c1.js |
| e4c2 | the same (its own parts) | masters/v25.0/parts (a_head.js, c_tail.js) |
| e4c3 | `mkPerson` with four levels of body | masters/v26.0/parts/a_head.js, c_cast.js |
| e4c4 | the same, `talk`, `rest`, `gazeTick`, `lookNow`; **its films never choose the body** (section 7) | masters/v27.0/parts/a_head.js, c_ufilm.js, assemble.py |
| e4c5, e5c1, e5c2, e5c3, e5c4 | the same | masters/v28.0, v29.0, v30.0, v31.0, v32.0: parts/a_head.js and assemble.py (one edit each: a readable face draws the full body, as the finale's `faceFull`); then a mood table beside the films (c_yfilm.js, y_endings.js) |
| e5c5 | the only chapter whose mouths, lids and eyes move | masters/v33.0/parts/c_zface.js, c_cast.js, a_talk.js, assemble.py: its face code goes to the engine, its feelings stay |

Never edit `src/chapters/e4/e4c2.js` to `e4c5.js`, `e5/*.js` (generated), nor any `pinned/` copy: each chapter is assembled from its own frozen copies, so one can be changed without moving another.
In every chapter where a person of waves 1 to 3 speaks near, their full body is already loaded. Only the face file is new.

**What would break without a word, and what catches it:**
1. Spirit Vision's glow is a second skin over a body and does not take its shapes (`ctxSpiritAura`, main.js): a still face would glow over a moving one. One line shares them. It lies on Amma and Pho in e4c4, and on Darren and Pho in e5c2.
2. Some chapters re-cut a body as it loads: Pho's robe (102,523 triangles become 80,534), his fingertips given to other bones. A face laid on by triangle numbers must go on first, in the file's own numbering.
3. A new kind of material first drawn on screen is a stutter: every face, with its glow, must be drawn once under the curtain, and src/lightseeds.json made again.
4. "Everything in a film is a pure function of the film's clock" (v6.4): springs and random blinks have a memory. A seek, a skip and a slow phone must land on the same face: moods and lips by the film's time, springs set at once on a cut or a seek (as `eyesGo` does).
5. leaktest: the engine must let go of a chapter's faces when it is left; the shapes' store goes with its geometry.
6. Lighter bodies have no face: without the `faceFull` edit a face freezes as the lens backs off past 2.2 m.
7. Saves hold nothing of a face: a mood is worked out from the phase, never stored.
8. The motion check knows only the finale's films. The page I ran (section 8) reads all 25 chapters without a browser and can hold the rule for every one of them: "whoever speaks near has a mouth that moves, whoever is near blinks, nobody's face jumps".

## 7. Found on the way (nothing touched)

- **e4c4's films draw people from their lighter bodies at any distance.** Its films never call the code that picks the body (src/chapters/e4/e4c4.js: `peopleLevels` runs only outside films, line 8706; every later chapter calls it in films too), so the body that stood in play stays: Amma at 0.74 m, Mala at 0.95, Ravi at 0.67 (725 px tall), 41,000 triangles each, their full bodies loaded and hidden: 185 s of readable faces. It goes against v26.5 and is live. A run of the game itself shows it (run/levels.mjs). In play the right body is drawn.
- Ravi is on the list of smiling faces and is not smiling (section 2); Ton is not on it and is.

## 8. Season 2 (docs/V34.0-SEASON2-PLAN.md): who the system must be ready for

- **6.1 first**: Krukai, on his pinned file, seated and talking to the lens ("We see Krukai's face, not the paper"): the added-file way, and the first of Chad's own after Pho. Three new bodies seen within a metre: the mover (45), the nurse (28), the old man (72); the men with the car, the recovery truck and the dead motorbike have a line or two (existing bodies).
- 6.3 Pho and an Ah Pek; 6.4 Zavier robed and shaven (a new body) and his family; 7.1 another monk; 7.2 a client; 7.3 a little girl and her family (a child's face: the standard has numbers for a man and a woman only); 7.4 a frightened man, and the Pret; 8.1 three homes on one screen (six faces or more at once: the rule of three alive must hold in each picture, not in the whole); 8.2 to 8.5 clients' homes. Its emotional line (shame, fright, surrender, peace, tenderness, guilt, loneliness) is faces, not fights.
- So, before the first of them is made: the reference picture asks for **open eyes, closed lips, no smile, no glasses, hair off the face** (three of today's troubles come from the pictures asking a "warm closed smile"); the body is rigged at the person's real height; and the face is made by the same command the same day.

**A tool for the next step, made for this work:** the built game runs whole in plain Node, no browser (run/page.mjs, run/scanch.mjs: a stand-in page, graphics chip, sound and clock). All 25 chapters' films, 9,420 seconds, were stepped in 873 seconds of one core, no page errors. It moves the real bones, takes and lens, so it can test a face engine on every film of every chapter in a quarter of an hour. It draws nothing: how a face looks still needs a picture.

## 9. What I am not sure of, and what would settle it

- A phone's speed with three moving faces: not measured here (no graphics chip). Settled by one build with Pho's face and his ?diag.
- Whether a separate face sits on Pho without a line round it, in his unlit look: not tried. Settled by making it (about 3 hours) and looking.
- A wall, a hand or another person may hide a face I counted; play is counted by lines, not by where the player looks. The order of the first ten would not change: they lead by too much.
- Finding the speaker was tested on films only; in play the same names are said through `voiceHold`, but I did not run every line of play. Settled by the same page, one chapter at a time.
- My minutes are guesses from one case.
- Chad's large originals (about 590,000 triangles) are in his Drive, not on this machine: only the medium's and Pa Noi's broken eyes would need them.

Scripts (this folder): voices.mjs, keys.py, skins.py, glbscan.mjs, named.py, chapters.py, morphbytes.py (what the files hold); run/page.mjs, scanch.mjs, playnear.mjs, levels.mjs (the game in Node); cast.py, facts.py (what only an eye or a rule can say), films.py, table.py, bychapter.py, twins.py, atonce.py, lightface.py, costs.py, cards.py, castmd.py (the counts); meas.sh, norm.mjs, meas/ (the measured faces and their pictures, meas/<key>/front.png).
