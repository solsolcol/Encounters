# The survey of fifteen chapters (PLAN-C, for R238 to R241, 24 Dec 2026)

HIS WORDS THAT RULE IT. R238: bring every older chapter to this one's level. R240: *"you need to be very careful not to break anything, and be sure the framings are perfect on mobile and desktop and careful to check for issues with how it all looks. Whatever you do for the older chapters need to be clearly superior and better to what currently exists, which is carefully curated and done with my taste, so you need to surpass it clearly."* R241: *"You should not remove or delete anything from the older chapters, but you can add to them"*.

So nothing here takes away a line, a shot, a beat, a choice, a game, a prop, a person or a sound. Each film's verdict is one of three: **LEAVE** (right as it is, and why), **LIFT** (what stays is shown better, each thing named), **ADD** (a new moment or shot beside what is there, and why the chapter wants it).

How the numbers were made (the scripts lie beside this file): `facts.mjs` reads the source and the model files; `lengths.mjs` walks every film without a page; `census.mjs` steps every film thirty times a second in the game's own page with nothing drawn (its shots, its lenses, how near each face); `frames.mjs` does the same on four sizes of page (390 x 844, 384 x 650, 1280 x 720, 1920 x 1080) and reads who is cut or lost; `cost.mjs` counts what is drawn; `heads.mjs` reads how much face a body has to work with; `quotes.py` and `said.py` pull his own words out of the records.

The finale's things, by the short names used below: FACE (73 movements, a performer's acting on every line), LIPS (from every sound), EYES (lead, hold, open, blink), BODY (chest goes with the head, breath, a listener who answers), WALK (even left and right, a step heard as the foot lands), EASE (nobody snaps from one pose to another), CAMERA (a reason for each cut, framing by the eyes, an operator's hand), FOCUS (depth of field by distance), BLUR (motion blur), PLACE LIGHT (people lit by the lamps they stand under), BAKED (light worked out for the room), COLOUR (a grade and a film look for each place), STEPS (his own steps and breath), MUSIC (heard at -19 to -21 dB, a line 10 dB over everything), QUICK (a quick moment answered by sight, sound and shake), LOAD (no stutter, a warm pre-roll), CHECK (a table in the motion check).

THREE RULES OF HIS THAT RULE EVERY VERDICT BELOW. (1) v14.10, of an added sleeper in e2c2's opening: *"Why did you change the camera angles and sequence? I did not ask for that"*: a shot he set keeps its place, its order and its seconds; focus, light, colour, faces and breath may lie on it. (2) R241: an ADDED picture takes seconds of its own; what it interrupts goes on from where it stopped, nothing under it is lost, and every line and cue after it moves by the same amount (checked by recording every timed call before and after, v21.20). Where he has directed a scene himself, nothing is added inside it. (3) v24.56: the grown Master Zavier is never seen: every picture of episode 3 is through his own eyes or of somebody or something else. He lifted it for e4c5's fight and for the finale's films, for those only; so no added picture below shows him, and whether his own body may stand in the older films is his to say (one tap, never assumed).

## 1 · e3c5 · The Children On My Altar (S1·10)

**1.1 Facts.** Hand-written, `src/chapters/e3/e3c5.js`, 10,233 lines, 829 KB, one closure: 3,000 lines of picture-making functions at the foot, `build()` from line ~3,000, the films' frames inside `build()` (`madeF`, `introF`, `homeF`, `cardF`, `redF`, `shyF`, `littleF`, `endFrame`), only their cues outside. Every picture is already a function of the film's clock (`frame(t)`), so a seek lands on the same picture: the same shape as the finale's, one step from being cut into parts.
Films: 11, **708 s, 109 shots** (33 stand still, 139 s; the longest 47 s):

| film | s | shots | lenses | who speaks |
|---|---|---|---|---|
| opening | 23 | 2 | 72 | he, 1 line |
| made (where they came from) | 25 | 3 | 46 to 72 | the owner, over it |
| card (the owner's three asks) | 53 | 11 | 34 to 72 | the owner, 3 |
| home (the weeks) | 35 | 11 | 44 to 72 | he, 3 |
| red / shy / little (the three openings) | 38 / 38 / 53 | 1 / 4 / 2 | 62 to 90 | he, as each child, 21 |
| endings A / B / C / D | 91 / 97 / 101 / 156 | 16 / 12 / 17 / 30 | 34 to 72 | he 41, his mother 1 (phone), the monk 2 |

People: the owner (Chad's own model, 149,472 triangles, 20,118 of them the head, 0.96 texel a mm; Mixamo bones, no fingers but two; 11 takes; the lens comes to 1.11 m, his head a third of the frame's height); the monk (`monkshop`, his model lightened, 50,181 triangles, 3,683 in the head; 2.0 m); the three kumanthong, his scans (747,170 / 576,390 / 1,529,116 triangles, still figures, never bodies). He himself is never seen: his hands, his voice (Brian), 79 lines, 372 s; the owner 11 lines, 124 s; monk 2, 28 s.
Places: his room (dusk, night, dawn, day, the endings' hours: twelve looks), the Golden Mile shop after closing, a temple hall at night, its garden at first light. No lamp in any of them: one sky light, one sun, one fill, and painted glows (its own rule, line 60: "never a new light").
Games: three drinks prepared (cap, straw, set down) and the water poured (`craft`), three openings held (`yield`), two short quick moments inside the red one's film. Sound: 18 beds, about 150 chapter sounds (his "huge lack of music" of 28 Oct, answered at v24.3).

**1.2 HIS PICKS, all KEEP** (docs/V23.0-E3C5-PLAN.md §0; docs/V24.2-E3C5-DEBUG.md §0; docs/V24.7-E3C5-NOTES.md §0; docs/V24.8-THE-COMPOUND.md; docs/HISTORY.md v23.0, v24.1 to v24.10)
- What the chapter is for (his words of 25 Oct govern every beat): kumanthong made by monks are not "yin baby spirits"; long-term care and constant merit; never greed; never "cheap horror entertainment and jump scare"; felt for, "not to be scared of them"; the model for its feeling is e3c4's merit film ("quite emotionally beautiful").
- Three, not six; no candle anywhere, one incense stick each; the play is the bottle's cap and the straw; opening himself to them happens "no matter what", before the choice; ending C is his own (wishing every day until he seems to lose his sanity).
- His eleven notes of 28 Oct, each a thing that must stay exactly: the owner's long talk shown in ten different angles with the three close (film card); no bag in the hand; the look turned to the desk and its mark; no game for the incense, for the peek-a-boo, for the long-haired one (the scenes simply play); something always shown at the end of A and B (no long black); the phone never shakes (B, and A's too); C's line is "They would never feed my greed... no matter how much I asked."; ending D's merit scene is its own (another chant, another tree, water heard, the three laughing, the lights up into the tree, then in at the window, one into each).
- Behind ending D's monk: temple buildings, never HDB blocks (v24.8). The incense in D is his three sticks (v24.10). The chapter's sound "buffed up more" (v24.3).
- His three scans at full detail whenever near; the owner's and the monk's paint untouched.

**1.3 Film by film**
| film | verdict | why, and what |
|---|---|---|
| opening | LIFT | the walk to the lit glass and the owner's nod are right. Lifts: his steps carry the lens (today a smooth glide at 1.6 m/s with step sounds under it); the shutters and the shop's light fall off with distance (FOCUS on the glass as he nears); the owner's FACE as he looks up and beckons |
| made | LEAVE, one lift | three quiet shots he has never touched, praised in the build's own photographs. FOCUS only: the monk soft behind the three, then the three behind the thread |
| card | LIFT | his own ten angles stay to the frame. The owner's FACE, LIPS, EYES are the whole film (37 s of talk at a metre); FOCUS on whoever the words are about; his head breathes with the lens (BODY). The largest single gain in the chapter |
| home | LIFT | seven locked shots are meant (the weeks go by): keep them locked. COLOUR a week at a time (dusk, night, grey morning) and the drinks' FOCUS; his STEPS at the door |
| red, shy, little | LIFT | one unbroken look each, from inside the child: right. BLUR on the swipes and the head turned by another; the breath and the heart HEARD under the lines; the three's glow lights the altar (PLACE LIGHT); the red one's quick tap answered (QUICK) |
| ending A, B, C | LIFT | 45 shots already cut with reasons. FOCUS (a phone's words, a note, a straw against the room), COLOUR per night, a breath of the operator's hand on the shots that move, none on the locked ones |
| ending D | LIFT, small | the garden film is his (v24.7): shots, chant, lights stay. The monk's FACE and hands' ease as he speaks (28 s, 2 m), FOCUS through the leaves, the pour's water already heard |
ADD: nothing. The chapter is full; its honest answer is "light, faces, focus, and leave the rest".

**The picture on four pages today** (390 x 844, 384 x 650, 1280 x 720, 1920 x 1080): Already fitted to each page (it asks the page's shape in 45 places). Nobody is lost on a phone in any of its shots; in the card film, his longest talk, the owner's head stands the same on all four (a quarter to a third of the picture's height), never cut. One small thing: in `made`, the first 3.2 s, the top of the owner's head stands under the upper black bar on 390 x 844, for about half the shot (clear on the other three pages): the lens a hand higher, on that page alone.

## 2 · e3c4 · The Pieces That Answered (S1·09)

**2.1 Facts.** Hand-written, 10,753 lines, 849 KB. Four worlds in one file (his desk, the Yin shop, the Golden Mile shop with its corridor, the Chinatown shop with its street, and the merit film's temple). Films as functions of the clock (`filmO.frame`, `meritFrame`, the run-out's, `endFrame` with `endA` to `endD`), cues outside: the same shape as e3c5.
Films: 7, **348 s, 29 shots**, nearly all through one 72-degree lens and in one unbroken look (ending C 40 s in one shot, the opening's longest 28 s):

| film | s | shots | who speaks |
|---|---|---|---|
| opening (his desk; shop to shop; the old mall; her door) | 52 | 5 | he, 4 |
| merit (the envelope, the monk, the water, the light up the tree) | 51 | 9 (lenses 34 to 72) | he 3, the monk 1 |
| runout (running out of the shop) | 23 | 3 | the staff man 1, he 1 |
| endings A / B / C / D | 65 / 61 / 40 / 56 | 3 / 4 / 1 / 4 | he 21, the towkay 10 |

People: the Yin keeper (`yinkeeper`, his model, 149,628 triangles, 25,455 in the head; 5 lines, all in play; 0.38 m is as near as a player gets); the owner (his; 3 lines); the towkay (a STAND-IN: his congregation man's body, 47,839 triangles, 18 lines, 87 s, 0.79 m in ending A: the most talking face in the chapter, on a body that is to be replaced); the monk (`monkshop`, 1.29 m, his face a fifth of the frame); the staff man (standing man, bought, real eyeballs and teeth); three passers. The Yin girl: his ghost scan (`yinghost`, a still figure, 59,359 triangles, no bones at all).
Places: five, each lit by one sky light, one sun and one fill, with 82 unlit painted things (glows, signs, lamps): no lamp of the shops lights anyone.
Games: STEADY (hold her inside the ring), a timed set-down, HOLD on three pieces; the cold (blur and a heartbeat), a roar, a giant's steps. Sound: 15 beds, about 120 cues.

**2.2 HIS PICKS, all KEEP** (docs/V22.0-E3C4-PLAN.md §0; docs/V23.1-E3C4-QUEUED.md; docs/HISTORY.md v22.1, v22.2, v24.6, v24.29, v24.30)
- Every amulet in a shop of its own with its own look, the Hanuman one in chapter 3's; the Yin shop eerie, "the whole experience ... scary, haunting, eerie and dramatic"; each piece with its own effects.
- The merit film: *"this scene now is already very good"*, *"quite emotionally beautiful"*. His refinements are in: the music louder from the pour, the light more prominent, the climb held 2 to 3 s longer, many leaves drifting down on a phone too, no flicker behind the monk.
- The Hanuman moves with the lens as if pushing into him; the giant's floor shakes and stomps loud; ending A's figure in the glass is the female ghost; ending B's bag is plain brown paper; ending D's card lies clear of the tray; the third piece a naga crystal ball; the metal shine as he had it set (v24.29, v24.30).

**2.3 Film by film**
| film | verdict | why, and what |
|---|---|---|
| merit | LEAVE | he praised it, twice, and set its pace by the second. Only what cannot touch that: the monk's FACE while he chants, FOCUS on the falling water and the leaves. Shown to a blind judge against today's; if it does not win, it stays |
| opening | LIFT and ADD | its four places are right and its lines stay. LIFT: STEPS and a walker's lens, FOCUS on the search page, the mall's one tube really lighting what it stands over (PLACE LIGHT), COLOUR for the old mall. ADD: two or three close pictures inside the shop-to-shop stretch (a tray slid over, an owner's head shaken, a hand on the next door) beside the long look, so "from shop to shop" is seen |
| runout | LIFT | BLUR on the whip-turn and the run, his breath from the first step, the faces in the corridor turning (EASE), the lens shaken by his feet; nothing else |
| endings A, B, C, D | LIFT and ADD | each is one long look from his own eyes. Keep every line and what each shows; LIFT the owner's FACE (see the stand-in question), FOCUS, the lamp and dusk light (PLACE LIGHT, COLOUR), EASE of his turn and hands. ADD, beside the long look: in A, one low picture through his own eyes as he comes round on the floor, the counter above him, and the shape in the glass held a breath longer; in B, the drawer seen from inside the dark room; in C, the street's evening from across the road after he has gone; in D, the card's words close as the pen writes them |

**The picture on four pages today** (390 x 844, 384 x 650, 1280 x 720, 1920 x 1080): The same people in every shot on all four pages. Ending A: the old towkay leans up into the upper black bar for 10 of the 30 s he is seen, on ALL four pages: the lens a little higher or longer, everywhere. The run-out: the boy who carries the tray stands half as large on a phone as on a desktop (he is at the edge).

## 3 · e3c3 · The Dance On Buddha Day (S1·08)

**3.1 Facts.** Hand-written, 9,834 lines, 753 KB. Two worlds (the shop at Golden Mile with its street and bus; the medium's shrine with its lorong, buses and kopitiam). Films written the older way (camera moves as `camTo`, `yawTo`, `lens` tracks on the engine's language, with helper shots) and the roar's own solver: lens positions tried against the room's walls for this screen.
Films: 7, **431 s**; the opening 7 shots, the trance 4, the roar 5 with a 360-degree orbit, ending A 12, B 2, C 3, D 3:

| film | s | who speaks |
|---|---|---|
| opening (the bus, the stop, the crossing, the building revealed, the corridor, inside) | 46 | he, 5 |
| trance | 60 | the owner 4, the staff man 2, the girl 2, the auntie 2, he 2 |
| roar | 21 | he 1, the medium 2, his assistant 1 |
| endings A / B / C / D | 85 / 58 / 79 / 82 | he 27, the medium 11, the assistant 3, the owner 2 |

People: THE MEDIUM (`medium`, his model, 178,152 triangles, 23,100 in the head; 18 lines, 78 s; 1.17 m through a 44-degree lens in ending A: his face 699 px on a phone; in play 0.36 m). FACE-CAST found his eyes broken in the paint (iris 9.5 mm). The owner (0.86 m), the monk who leads the chant (30 s of chant), the staff man (0.48 m, the only body in the game with real eyeballs, teeth and lashes), the kneeling girl and man (his congregation), the auntie, the youth, the assistant, the wife, the father (episode 1's tentage sitters and the botak recruit: STAND-INS until his models), seven at the kopitiam, walkers and riders. Speakers nine; lines 45 beside his 50.
Places: a shop by day, a street by day, a corridor, a night lorong, a shrine by lanterns: no lamp lights a person anywhere; the mood is one sky, one sun, one fill, 62 unlit painted things.
Games: `focus` (the trance fought), the masters' gallery (read in order), a dance in the hands' own pose. Sound: 14 beds.

**3.2 HIS PICKS, all KEEP** (docs/V21.0, V21.2, V21.8 to V21.12, V21.17, V21.21, V21.23, V21.25, V21.30 plans, each §0; docs/HISTORY.md v21.0 to v22.5)
- It is Buddha Day, never Vesak; the film begins outside the mall ("Golden Mile Complex", its two rows of shops, the sign lower), shows the building off with panning and a pull back, on a phone and a desktop alike; its first line is his pick, its last his own words ("I only meant to stay for the chanting....but something else happened....").
- Thai radio music 2 in the shop. The monk in front leading, the rest behind him. "Luang Phu Tim" said in full. The amulet given before the dance.
- Everything in the shop is pressed, never timed (v21.9). The lersi masks' and the Buddha shelf's lines are his (v22.5).
- THE MASTERS' GALLERY IS "OF CRITICAL IMPORTANCE": read whole, in order, no way out early, its music over the shop's; the stories fact-checked. Nothing here is touched but its light and sound level.
- The medium's tongue cannot be made out, whispered and quick, no "hah"; his row of deities (v22.5), the two real paintings; he is kind and throws nobody out (v21.30); four different endings, none about the LP Tim.
- The roar: the orbit shortened to his order, his line "I feel something roaring through me", the lunge from far behind, the medium taken aback only a little and never into his seat (v21.9, v21.30).
- The shop: the Luang Phu Tim with no glass box and a glow of its own, episode 3 chapter 1's altar row, the girl's "sadhu, sadhu, sadhu!", the monks' portraits in one high row (v21.8, v21.9); the shrine's street "like a real Singapore street", trees and all; "thank you sifu" from each who leaves; the medium's longer words before the roar and his answer "what...? ghost...?" (v21.12).
- The Hanuman fades up glowing, stands about a second, the lens goes round it, and the roar sounds "at the very moment the lunge begins" (v21.12): the order of that whole minute is his.
- The Pali of the chant captioned, word for word as he sent it; real people in the kopitiam and the buses (v21.12, v21.16).

**3.3 Film by film**
| film | verdict | why, and what |
|---|---|---|
| opening | LIFT | already the best-cut opening of episodes 1 to 3 and his own direction. BLUR on the bus and the cars, FOCUS on the crossing and the glass, COLOUR of a Singapore morning, STEPS that carry the lens down the corridor; the bus a code-built set (docs/OPEN-ITEMS.md A3): a real bus body would add |
| trance | LIFT and ADD | one body fighting itself, seen from inside: right. The owner's and the staff man's FACES at half a metre are the largest gain in the chapter (they shout into his eyes); BLUR and a lens that swings with his body; breath and heart. ADD, offered: two one-second pictures through his own eyes of what goes on round him while his body dances (the girl's face over the phone she holds up at him, its small light on her; the monk's back, chanting on, not turning) |
| roar | LEAVE, small lift | his own shot, ordered by the second. BLUR on the orbit and the lunge, the ghost's gold on the medium's robe (PLACE LIGHT); the pace, the path, the end stay |
| ending A | LIFT | twelve shots already. The medium's FACE in his close shots, FOCUS through the urn's smoke, the lantern's light on both (PLACE LIGHT) |
| endings B, C, D | LIFT and ADD | keep every line. Each is one or two long looks: FACE of the medium and the owner, FOCUS, EASE. ADD, beside them: B, the talisman left on the table seen after he has gone; C, the night bus's window with his own hand on the glass; D, the lorong from the shrine's door after he has gone: the lantern moving, nobody under it |
| the wai and his hands | LIFT | his own right hand's fingers bend sideways in every chapter's hand (docs/OPEN-ITEMS.md C13 s: put to him, unanswered) |

**The picture on four pages today** (390 x 844, 384 x 650, 1280 x 720, 1920 x 1080): The roar is already fitted to a phone. The trance is not: over its last 30 s the woman who watches is in the picture half the time on a desktop and an eighth on a phone; at 22 s, for 4 s, the monk and a guest are on a desktop's page and nobody is on a phone's; the staff man is seen 13 s against 6. A phone's own aim for those two shots. In the opening's street the passers are specks on a desktop and none on a phone.

## 4 · e3c2 · The Hands That Moved (S1·07)

**4.1 Facts.** Hand-written, 4,248 lines, 291 KB. One hall at evening, its forecourt, and three film sets (a tattoo's skin in macro, his table of cameras, Ma's flat of episode 1). Written in the engine's older camera language.
Films: 5, **205 s, 12 shots**: opening 55 s (needle, cameras, Ma's flat, the floor, the doors), A 32 s, B 45 s, C 38 s, D 34 s. Each ending is ONE look from his own eyes (28 to 44 s without a cut), and in A, C and D the lens does not travel at all.
People: nobody speaks to camera but the laywoman and Yai (2 lines each, both on the same body: his congregation woman, `cg_woman2hd`, 47,140 triangles, 14,747 in the head, 1.85 m), the rows (his two whose palms meet), the monks (`monkrow`, 707 triangles in the head, far). He himself: his two hands, dancing, are the chapter's lead actor.
Places: the hall by candle and lamp (two real point lights, 26 and 5.4: one of the two old chapters where a lamp truly lights people), dusk outside, Ma's flat's evening from chapter 4.
Games: the rapid-tap fight for his hands (`resist`). Sound: 4 beds, 50 cues.

**4.2 HIS PICKS, all KEEP** (docs/V18.0-E3C2-PLAN.md §0; V19.2, V19.4, V19.6 plans; docs/HISTORY.md v18.1 to v20.1)
- Another temple than chapter 1's. A rapid tap, hard, "even 1 second of tapping too slow will lose"; every game shows how it is played (his standing rule was born here, v18.2).
- The film: the needle so close that skin covers the screen, letter by letter; his table of cameras alone, no staff; Ma's flat "exactly"; the hall's doors with nobody else walking in.
- Play: no book in his hand, a glowing ring where to go and where to sit with a mark over it, his line "Better quickly join the chanting now... at the front.", the middle way in open, the gold leaf's beat not in play.
- His four white-dressed models with his praying and kneeling takes; only the two whose palms meet pray.
- The hands lower, further apart, moving a little less, never a cut arm in view (v20.1); the close darker with "I never expected to be kneeling"; the Thai fiddle.
- The lesson without the doctor's line.

**4.3 Film by film**
| film | verdict | why, and what |
|---|---|---|
| opening | LIFT | his five notes made it. FOCUS (needle and ink against soft skin, the hand against the altar), COLOUR per place, the lens on the shoulder at the doors (STEPS) |
| endings A, B, C, D | LIFT and ADD | all four stay as one look (being inside is the chapter's idea). LIFT: FOCUS that goes from his own hands to the Buddha and back; the candle's light on the hands and the rows (PLACE LIGHT); the laywoman's and Yai's FACES; his breath; the lens breathing where today it stands dead still. ADD, one picture an ending: A, his knuckles white from the side; B, the empty mat with the candles moving as he goes out; C, the rows' heads turning to him one after another, through his own eyes; D, his hands at rest and the boy's face turning back to the chant |
| the shadow of the Thevada | LEAVE | his "kept" at v21.16 is still unasked for (OPEN-ITEMS C12 k): it stays as it is |

**The picture on four pages today** (390 x 844, 384 x 650, 1280 x 720, 1920 x 1080): THE LARGEST DIFFERENCE OF THE FIFTEEN. The woman who kneels beside him is the one person of its endings: on a desktop she is in the picture 31 to 33 s of A, C and D; on 390 x 844 for 1, 9 and 1 s; on his own phone's page (384 x 650) for 26 to 29 s, but her head is cut by the edge for 14 s of A and 20 s of D. The man on her other side is never on a phone. So on a phone he is alone in the hall, or beside half a face. A phone's look turned some 6 degrees toward her in A, C and D (the Buddha still in the middle band) mends it; a desktop stays to the pixel.

## 5 · e3c1 · The Luck I Went Looking For (S1·06)

**5.1 Facts.** Hand-written, 6,122 lines, 398 KB. A whole temple at dawn (his model, 467,079 triangles, kept whole at his word), its walkway, the private Sak Yant room, and five film sets.
Films: 5, **275 s, 22 shots**: opening 62 s (camp gate, office, cameras, the desk's amulet, the cabin, the temple at dawn: 6 shots), then four endings of 50 to 59 s that share one way out: the talk (10 to 20 s, one look), then the same 31 s walk through the grounds for all four.
People: AJAHN KRUKAI (`ajarn`, his model, PINNED to the byte, 178,933 triangles, 9,606 in the head, heavy dark lids; 14 lines, 61 s; 0.91 m through the wide lens in ending C, 1.2 m in play), the monk (his, 179,224 triangles; 4 lines, 57 s, chant and blessing), the customer (his, 179,434 triangles, the trance under the needle, silent), the stall's auntie (3 lines, episode 1's sitter), the walkway's man (1 line), two sitters. Mixamo bones; nobody can move a face.
Places: dawn outdoors, a hall, a small room; no lamp; painted shafts and glows.
Games: the heartbeat (breathe on the strike), the choice of three yants. Sound: 4 beds.

**5.2 HIS PICKS, all KEEP** (docs/V16.0-E3C1-PLAN.md, V16.1, V16.4, V16.6, V16.9, V17.0, V17.1, V17.6, V18.7, V18.8, V19.0, V19.1; docs/HISTORY.md v16.0 to v21.31; CLAUDE.md v16.3, v23.5)
- KRUKAI'S FILE, KEY AND USE HERE ARE UNTOUCHED. "It is important that krukai is in the game as the master who gave the player his first sakyant."
- The monk blesses in the hall, the Ajarn works in the private room; nothing built was to be taken out. The praying hands are chapter 1's, thumbs never seen. The customer's trance and his own line about it.
- The temple as he corrected it, some forty notes: white pillars, gold frames, the red and gold only where he left it, no green, no flags, no mural, no halo, a plain ceiling, his big nagas on the raised steps, his red and green guardians, his Buddha with its metal, only the short bush, no dog, the lersi masks no higher than the altar row, the thrones fitted to the men.
- The three yants exactly as their source, chosen in a window, then the strike.
- The film's office, laptop, cameras and cabin are the models he sent; no gates in the business scene.
- The chants captioned, and the Iti pi so he added (v19.9, v21.31).

**5.3 Film by film**
| film | verdict | why, and what |
|---|---|---|
| opening | LIFT | his models and his order. FOCUS (the amulet at night, the cabin's window), COLOUR for six places that today share one plain look, a breath of the lens |
| the four endings' talk | LIFT | the ajarn's FACE by an ADDED face file that leaves his own bytes alone (below), FOCUS, the room's light from its own lamp and door (PLACE LIGHT) |
| the four endings' walk out | LIFT and ADD | the same 31 s for every answer is the one weak thing in this chapter, and no word of his chose it. Nothing goes: the walk, its sound and his closing line stay. ADD to each answer one picture of its own beside the walk (A, the amulet in his palm, the road home behind it; B, the two big guardians close by as he passes between them; C, the yants he did not get (pictures the game already holds); D, the monk's hall once more, its one lamp lit, as he passes its door), and STEPS that carry the lens |

**The picture on four pages today** (390 x 844, 384 x 650, 1280 x 720, 1920 x 1080): Ajahn Krukai is seen the same on all four pages (12 to 22 s an ending, his head under the upper bar for 1 s of each). The opening at 42.4 s, for 7.8 s: three worshippers stand on a desktop's page and none on a phone's: a phone's own aim.

## 6 · e2c5 · The Last Question (episode 2's close)

**6.1 Facts.** Hand-written, 1,837 lines, 106 KB: small and plain. One apron in the late afternoon, no dark in it at all.
Films: 5, **221 s, 12 shots**: opening 33 s (4 shots), A 62 s, B 50 s, C 31 s, D 45 s. Each ending: one long two-man talk (28 to 59 s in one shot), then the crane up and out.
People: THE ENCIK (`encik2`, his model, 59,591 triangles but only 4,387 in the head, 0.97 texel a mm; Mixamo bones; 6 takes; 16 lines, 104 s, the most anyone but the player says in episodes 1 and 2; the lens 1.57 m from him, his face 158 to 177 px on a phone: small); the storeman, pushers, corporal, a walker (no lines), the clerk's voice (3 lines). The recruit's own voice (Aaron), 15 lines.
Places: one, outdoors, sun 1.55, sky 1.25: the best-lit of the old chapters. Games: none; three things handed in. Sound: 2 beds, the episode's own march, a closing theme.

**6.2 HIS PICKS, all KEEP** (docs/V14.0-E2C5-PLAN.md §0 and §1; docs/HISTORY.md v14.0, v14.1, v14.5, v15.3)
- The chapter's whole idea is his: the encik met again days before ORD, "Remember the question you asked me?"; "It should nicely resolve everything, not add another haunting". The four answers word for word, his ranks (B best, A good, D bad, C worst), and the encik's long story (`e5` lines) as he wrote them. The lesson about attachments.
- The two Kamaz reversed into bays, the encik's whole body turning to the player and staying with him, the music (v14.5). The closing theme that goes down with the black (v15.3).

**6.3 Film by film**
| film | verdict | why, and what |
|---|---|---|
| opening | LIFT, small | right as it is. FOCUS (the men on the apron, the form in his hands), COLOUR of a late afternoon, the figure by the stores kept soft until the push-in finds him |
| endings A, B, C, D | LIFT | the encik telling the story IS the chapter and it is played by a face that never moves, at arm's length and small in the frame. His FACE, LIPS, EYES (an added face, with more triangles than his head has), BODY (breath, his glance to the block), FOCUS with the apron soft behind, the sun on his cheek from its own side (PLACE LIGHT). Framing: the same standing place, his face held larger as the story turns, a slow push of a few degrees of lens inside the same shot, never a new angle in the middle of his words |
| endings A and B | ADD, offered | one picture under his longest passage, laid over his voice and given its own seconds: the empty shower's doorway in the afternoon sun. It is the place he is speaking of, never a ghost in it (his "not add another haunting") |

**The picture on four pages today** (390 x 844, 384 x 650, 1280 x 720, 1920 x 1080): The same on all four pages, nothing cut: the encik is in the picture 35, 18, 4 and 17 s of the four endings, his head a tenth of the frame's height. He is never larger than that in any film: his face is made for these distances, and a nearer picture of him is the one ADD this chapter could want.

## 7 · e2c4 · The Cyclist (case file: the live range)

**7.1 Facts.** Hand-written, 3,300 lines, 201 KB. A night range with boards, a berm, a flare, a tower.
Films: 5, **106 s, 9 shots**: opening 35 s (3 shots), A 22, B 18, C 18, D 13 s, each one look.
People: soldiers in full order (`fbosling`, his model, 59,307 triangles, 4,673 in the head under a helmet; the range NCO, the safety man, the tower man), a line of aiming shooters (a still figure, his), THE CYCLIST (his bought statue, 29,707 triangles, no bones; drawn opaque except while it fades). Faces small and dark (the nearest 2.04 m): no line of talk is ever read on a face here.
Places: night, one torch-like light of the engine, five small lamps, the flare (73): real lamps on people already. Games: the range (loads, serials, fire on the order), the watch, five game kinds, the rifle in his hands throughout. Sound: 6 beds.

**7.2 HIS PICKS, all KEEP** (docs/V12.0-E2C4-PLAN.md §0; V12.2, V12.3, V12.5, V13.0 to V13.2, V14.3; docs/HISTORY.md v12.1 to v14.4)
- A true range (his correction), the tower's words; the rifle always in his hands, no torch, no bare hands; targets large and staying down; his aiming statue for every shooter; lane six, and "Shooting only allowed at lane six".
- The flare "a smokey bright red trail shooting into the sky"; his muzzle flash; his ammunition crate and magazines.
- The film opens on the range panning (a phone saw nothing of a truck) and ends on the pan to lane six; the flare is SEEN going up, in film and in play; boards down until a wave begins and when it ends; one still wave, then the movers; the soldier on the finished tower, the encik at the table; no ammunition count, no reload; AIM as large as FIRE; everybody shouting, each his own line, as the thing first shows (docs/V13.0-PLAN.md, items 8 to 22).
- The cyclist drawn "the way i gave it to you"; his bell always while he is there; the eerie laugh and a fade when shot at, back 1.5 s later and nearer; the short wait after "last night you never say anything after".

**7.3 Film by film**
| film | verdict | why, and what |
|---|---|---|
| opening | LIFT | COLOUR of a flare's red coming over a blue-black field, FOCUS from the rifle in the rest to the boards, the flare's own light on the men's helmets (PLACE LIGHT), smoke lit from inside |
| A, B, C, D | LEAVE their staging and length; LIFT what lies on them | every one is his own direction (docs/V13.2: A "why are there so many voicelines ... It talks too long"; B his line as he walks in, the bell, the laugh, "GET BACK HERE! NOW!" before the black; C "quicker and limit to just 2 shots, before the third one, where the cyclist appears behind the player ... a 180 turn ... a shocked gasp"; D "runs a few steps away and then" the black). So: no picture is added, no second. BLUR on the 180-degree turn and the run, his breath and heart, the grass moving where the wheel passes, the cold light of the thing on the ground under it; the shot's own flash on the men beside him. A and D: the men's heads and hands EASED as they break and run (inside the same seconds). No face work: nobody is near enough |
| the watch (play) | LIFT | FOCUS while he aims (the sights sharp, the field soft, back again), the lens's kick eased |

**The picture on four pages today** (390 x 844, 384 x 650, 1280 x 720, 1920 x 1080): The opening's pan at 10.2 s, for 9.4 s: the soldier who stands at the range is on a desktop's page two thirds of the time and on a phone's a tenth. In the endings nobody is near enough to count, on any page (they are the cyclist's; he has no head bone and was not counted).

## 8 · e2c3 · The Pressure

**8.1 Facts.** Hand-written, 1,516 lines, 96 KB, the smallest file but one. A jungle harbour at night on his own forest model.
Films: 5, **107 s, 11 shots**: opening 49 s (the truck, the drop, the walk in, the harbour), A 12 s, B 12 s, C 21 s, D 13 s: the endings are the shortest in the game after chapter 1's.
People: one body for every man (`fbosling`): commander, buddy, two kneelers, a sleeper, a runner far off; the buddy speaks (5 lines), a sergeant (2), a voice; nearest 1.92 m, in a helmet, in the dark.
Places: night; his torch is the light (24), a low sky, two small lamps. Games: none; the torch found, put on, switched on, the seven looks, the pressure. Sound: 4 beds, wildlife.

**8.2 HIS PICKS, all KEEP** (docs/V11.0-E2C3-PLAN.md §0; docs/HISTORY.md v11.1 to v11.11)
- The chapter itself put third at his word; the truck and the forest road are his models; thick trees, bushes that shuffle; the ghost soldier running far off every ten seconds for two or three seconds; the men who speak move their hands.
- The flashlight a black metal thing in his hand, lower on a desktop, the hand swap like a scroll of a weapon; picked up from the ground with its light on, taken from the bag, then switched on.
- "Something was pressing on my leg" and "Nothing around..." said fast, scared, near panic (re-voiced to that). The bleed halved, and stopped while he chooses.
- Ending A is his own scene (the torch's round of light, 12 s); in B the torch goes off before the hand goes down; in C the buddy's hands talk; in D the ghost soldier runs off behind him with the laugh (v11.1, v11.4).
- The core lesson (vedana and sankhara), his standard for every lesson since (v11.9).

**8.3 Film by film**
| film | verdict | why, and what |
|---|---|---|
| opening | LIFT | on the truck the men's bodies do not breathe with the road (EASE, BODY); headlamps and dust (PLACE LIGHT); the walk in with his own steps carrying the lens; FOCUS from the back in front to the dark ahead |
| A | LEAVE its staging; LIFT | his own scene: the torch's edge soft on the leaves (FOCUS), dust in the beam, the grass rising back as the light passes |
| B, D | LIFT and ADD | 12 seconds each is thin beside every later chapter. ADD a breath at the very end of each, after everything he asked for has played: B, his own hand looked at in the light; D, the silence after "Siao ah?" held on the row of backs |
| C | LIFT | the talk with the buddy: his head turned under the helmet with the torch's spill on his jaw (PLACE LIGHT), EYES at least (a face in a helmet at 1.9 m needs eyes and a jaw, not a performance) |

**The picture on four pages today** (390 x 844, 384 x 650, 1280 x 720, 1920 x 1080): The truck ride, 14.4 s: the man who sits nearest on a desktop's page is never on a phone's; four others are, so the phone's picture is not empty, only shallower. The endings are the same on all four.

## 9 · e2c2 · Nobody There

**9.1 Facts.** Hand-written, 2,020 lines, 131 KB. The bunk at night (as chapter 1's) and the cookhouse by day.
Films: 5, **132 s, 11 shots**: opening 53 s (four nights, the clock, 11.6 s of black with his line over it, the cookhouse), A 19, B 17, C 26, D 16 s.
People: THE ENCIK (8 lines, 29 s; nearest 4.47 m in films, 1.01 m by FACE-CAST's count in C), nine recruits in the admin tee at table (never cast again elsewhere, kept here), sleepers, two cookhouse women (`cafestaff`, stills), the ghost by the flagpole. Aaron 17 lines; four bunkmates 1 line each.
Places: night bunk (moon and one tube), a bright hall open to trees. Games: none. Sound: 6 beds, marching, plates.

**9.2 HIS PICKS, all KEEP** (docs/V10.0-E2C2-PLAN.md §0; docs/HISTORY.md v10.0 to v10.8, v14.9, v14.10)
- THE OPENING'S EVERY CAMERA, TIMING AND ORDER: *"Why did you change the camera angles and sequence? I did not ask for that ... while retaining everything that was in that intro in the way it was"* (v14.10). His black before "I've had enough", 2.2 s longer at his word (v10.8).
- The bunk exactly as chapter 1's; him asleep on bed one; no blanket.
- The cookhouse: open sides, trees, sky, staff at the servery, people talking, plates, marching "left, right"; three asked, then the encik's shout; ending C's story as he rewrote it (the "Hmmmm.... okay...", the sigh); only the middle pole flies a flag.
- Music that is not calm (v10.4 to v10.7): bed C and laugh 4, picked by his ear.

**9.3 Film by film**
| film | verdict | why, and what |
|---|---|---|
| opening | LEAVE its cameras, order and pace; LIFT only what lies on them | the sleepers breathe (BODY), the shower's light moves on the wall, COLOUR of each night a shade colder than the last, a soft fall-off to the far beds (FOCUS). Nothing moves, nothing is added between |
| A, B, C, D | LIFT | the encik's FACE and EYES in B and C (he judges him with a look), the hall's daylight from its open sides on him (PLACE LIGHT), FOCUS with the tables soft. His body turns whole, eased (as v14.5 gave chapter 5) |

**The picture on four pages today** (390 x 844, 384 x 650, 1280 x 720, 1920 x 1080): On a phone the endings lose their company: the recruits at the table are in a desktop's picture for 17, 11, 4 and 15 s of A, B, C and D and in a phone's never: on a phone he eats alone in an empty hall. A phone's look turned toward the table in the stretches where nobody is speaking to him; the cameras of the opening, which are his, untouched. The encik is the same on every page (4 s of C).

## 10 · e2c1 · The Worst Bed

**10.1 Facts.** Hand-written, 5,537 lines, 335 KB: a whole day. Ferry cabin, jetty, parade square, bunk, toilet block.
Films: 5, **164 s, 12 shots**: opening 84 s (ferry, jetty, square, balcony, bunk, dusk, the door), A 25, B 23, C 18, D 14 s.
People: sergeant (`fbosling`), encik (`encik2`), buddy and bunkmates (admin tee, kept here only), the botak recruits on the ferry (1.57 m), sleepers, three ghosts of `fbosling` see-through. 58 lines; the lens is nearest the ghost in A (0.76 m, his helmet a third of the frame).
Places: morning, evening, night; four small lamps in the room; the cold light of the door. Games: fall in against the clock, push-ups (rapid), the standby bed (drag and match), the heartbeat on the beat. Sound: 3 beds, his approved dread under all of it.

**10.2 HIS PICKS, all KEEP** (docs/V7.1 to V9.7 and V10.3's plans; docs/HISTORY.md v7.1 to v10.8)
- The ferry seen from inside with the recruits in their seats (his five photographs), Tekong's walkway, the square like a car park with three poles (one flag, the stand to his photograph), the bunk; the film ends on the toilet door with the see-through soldier.
- Every bed with its man; his bunk bed model; sleepers sunk into the mattress to his measure; which man wears which sleeping take.
- The push-ups whatever happens, the encik's words; "report strength" and the tenth voice, louder and echoing; the toggle rope; the soldier in line; the figure at the shower who fades once seen; the one who runs into the wall in ending A.
- The life buoy tied to its ledge, no boots by the bunks, no green box on the lockers (v13.0, items 3 and 4).
- The bed's glowing ring, the look turned to the room by itself; the timer that cannot be missed; the heartbeat "music game", fair windows; no dark red corridor, no notice board; the toilet door.
- The film shot by shot is his order of 10 Sep 2026 (docs/V7.9: seated in the cabin and looking at the others, then out of the window; the walk under WELCOME TO PULAU TEKONG; the square with the recruits still and the encik facing them; the bunk from outside in; both sergeants facing him; the round clock). His last line is his own rewrite.
- Ending B and C: the sleeper lies in his quiet take first and groans only as he speaks (v9.6). Ending D: "instead of drawing that green overlay, just fade the whole" scene to black under the two lines (v10.3).
- The music: march, then bed C.

**10.3 Film by film**
| film | verdict | why, and what |
|---|---|---|
| opening | LIFT | his own sets in his own order. The recruits sit like statues at 1.6 m: BODY (breath, the boat's sway in every body, two heads that turn), EASE, sea light moving on faces (PLACE LIGHT), FOCUS, COLOUR from dawn to dusk so the day passes in the picture, not only in the sky |
| A | LIFT | BLUR on the turn, FOCUS down the corridor, water light on the tiles, his breath; the running man as he ordered him |
| B, C | LIFT | one still look each. The night breathes (a fan's shadow, a sleeper's chest), FOCUS on the near pillow against the lit doorway |
| D | LEAVE | 11.7 of its 14 seconds are black, and the black is his (v10.3); only its breath and water heard a little nearer |
| B | ADD, offered | after its last line, one picture of the drip on the tiles from inside the empty shower, looking out at the dark bunk |

**The picture on four pages today** (390 x 844, 384 x 650, 1280 x 720, 1920 x 1080): The square at 21.2 s: the front recruit is half lost on a phone. Ending C: the sleeper who speaks is cut by the side for the whole 6 s he is seen on 390 x 844, for 3 of 10 s on 384 x 650, never on a desktop: a phone's look 4 degrees toward his pillow.

## 11 · ch5 · The Lesson (episode 1's close; the base game)

**11.1 Facts.** Hand-written, 2,371 lines, 120 KB, in both builds (the single-file one too, so whatever is added must live inside it or be left out of it by the same table episode 2 uses). Ma's flat by morning.
Films: 5, **192 s, 8 shots**: opening 43 s (4 shots, the note on the table a close one), endings A 39, B 36, C 27, D 48 s, one look each.
People: THE TANG-KI (`tangki`, a bought old man, Mixamo bones: **1,000 triangles in all, 450 in the head**; no lids, no mouth; 7 lines, 41 s; the lens to 0.15 m of him in ending D by the count, his face 672 px on a phone, readable 81 s: the third most seen face of the fifteen chapters on the poorest body); MA (`mother`, bought, 23,002 triangles, 3,072 in the head; 2 lines; 0.65 m). Chad gave the tang-ki his takes and wrote where each is used.
Places: one room, one sky light, one sun with shadow, four small lamps: real lamps on people already. Games: none. Sound: 2 beds.

**11.2 HIS PICKS, all KEEP** (docs/V5.0, V5.02, V5.06, V5.07, V5.24, V5.25; docs/HISTORY.md v5.0 to v5.30)
- The tang-ki himself ("I want to replace the tangki medium in all scenes and chapters with this rigged fbx model"), his height, his five takes and what each is for; the paper never shown burning ("it looks very fake"), the crackle heard instead.
- The opening's cut from his walk to the table straight onto the note laid on it, with its sound. The sofa; no curtains in the living room.
- Ending A with no gap after "that is why this morning is quiet"; B with the lens shaking more and the footsteps louder; C ending on the one note lifting off the table and out of the window "as the camera tracks the hellnote"; D's one turn, never two, and his reach to the altar (v5.07, v5.30, v6.1).
- Ma as she is. Aaron's voice and its level.

**11.3 Film by film**
| film | verdict | why, and what |
|---|---|---|
| opening | LEAVE the order; LIFT | morning light through the door as he opens it (PLACE LIGHT, COLOUR), FOCUS from the note to the man, EASE of his turn |
| A, C, D | LEAVE their staging (C's flight and D's rite are his); LIFT | 81 seconds of a face with no lids. What can be done without touching his model: the side light of the window so half of it is in shade, FOCUS so what is sharp is his hands, the paper and the flame, Ma's eyes and brows (an added face), both of them breathing (BODY), the cast looking at the player as he is spoken to (built at v5.03 and never switched on in a film: AUDIT 6, "Chad's call") |
| B | LIFT | the memory's flashes with COLOUR of the chapter each comes from |
| the tang-ki's own face | PUT TO HIM, one tap | keep the body he chose and light it, or a finer body of the same old man with a face that moves. Until he says: kept |

**The picture on four pages today** (390 x 844, 384 x 650, 1280 x 720, 1920 x 1080): One camera for every page. Ending B: the tang-ki's head stands under the upper black bar for 18 of the 33 s he is seen, on ALL four pages. Ma: the opening 4 s on 390 x 844, 7 on 384 x 650, 14 on a desktop; ending D none, 26 (6 of them cut by the side), 37: she stands by her son at the altar on a desktop and is not there on a tall phone. Ending C is the note's, and he is seen 6 s against 9.

## 12 · ch4 · Back Home (the base game)

**12.1 Facts.** Hand-written, 2,141 lines, 104 KB. The same flat, evening. **NOBODY is ever on the screen**: Ma is a voice on the telephone (3 lines), the presence is only noise, light and moved things, at his word.
Films: 5, **210 s, 9 shots**: opening 32, A 47 (three memories inside it, 5 shots), B 38, C 43, D 51 s, one look each.
Places: dusk outside, a dark flat, the lamp that arrives; one lamp throws shadows, three more. Games: none; a clock of small hauntings in play. Sound: 3 beds.

**12.2 HIS PICKS, all KEEP** (docs/V4.9-CHAPTER4-PLAN.md; docs/HISTORY.md v4.9, v4.91, v5.24, v5.25, v5.30)
- "I don't want the ghost to appear or be visible anywhere... or have her string sound appear. Footstep sounds, flickering lights, things slamming or moving. That is creepier."
- The flashbacks "must look exactly like back in chapter 1, 2 and 3".
- The memory of the void deck with many notes, as in chapter 1; the block outside with its grass and no white boxes; "same block, same me" afraid (v5.30).
- His hands unseen in A, B and C; in D the handset truly in his hand, tilted as he said. The endings told in his own voice.

**12.3 Film by film**
| film | verdict | why, and what |
|---|---|---|
| opening | LIFT | the lamp's arrival is the film: BAKED light for the flat (dusk and lamp as two), the window's last light, FOCUS from the keys to the dark room |
| A | LIFT | each memory with its own chapter's new light and COLOUR once those chapters are lifted (they are copies: they must be remade after ch3, ch2, ch1, or "exactly like" is broken) |
| B, C | LIFT | the light that dips and the television's flicker on the walls (PLACE LIGHT), his breath and heart, BLUR on the whip to the screen, FOCUS along the row of doors. The fan stops when everything stops (the known fault below) |
| D | LIFT, small | the handset, his lip of light from the window; a slow move of the lens as Ma promises. No face: there is none, and that is the chapter |

**The picture on four pages today** (390 x 844, 384 x 650, 1280 x 720, 1920 x 1080): Nobody is ever in its pictures, by design (the unseen). What stands in them was not counted.

## 13 · ch3 · The Gathering (the base game)

**13.1 Facts.** Hand-written, 3,683 lines, 188 KB. The tentage at ten in the morning.
Films: 5, **141 s, 5 shots**: the opening 48 s in one unbroken walk, endings A 20, B 22, C 30, D 22 s, one look each.
People, thirty-odd: the tang-ki (as ch5's; 0.29 m in ending B, 985 px: the biggest face in the fifteen chapters, on 450 triangles), THE AUNTIE at the paper table (`granny`, his, 17,919 triangles, 5,416 in the head; 5 lines, 24 s, 1.22 m in C), the granny who scolds (`scold`, his, 38,620; 1 line), nineteen sitters of eight bodies dealt by a rule he asked for, the standing man, the boy; the ghost once, far off.
Places: full sun; tubes and a red altar lamp inside the tent; one lamp with shadow: strong light on people already. Games: none; the amulet to be worn. Sound: 7 beds: the best-sounded of episode 1.

**13.2 HIS PICKS, all KEEP** (docs/V4.1, V4.3, V5.05 to V5.07, V5.20 to V5.22, V5.29 to V5.31, V14.7, V14.8; docs/HISTORY.md)
- Morning, not night. No ghost at the event; she stands far outside in the opening, afraid to come in.
- The tang-ki moves, his magic take in A, B and C. The audience dealt for "maximum visual diversity", every body once at least; the encik in it; two women deleted at his word (never back); the granny scolding at the burner; the auntie and the pink shirt at full detail; the standing man.
- The amulet: the auntie gives it, the unlock window with the whole model turning, it must be worn before the tang-ki; the big mark on the altar once it is.
- His slower lines with "..." (v5.30), the edges of his voice.

**13.3 Film by film**
| film | verdict | why, and what |
|---|---|---|
| opening | LEAVE the walk; LIFT | the drum that stops and the empty chair are the chapter. FOCUS from the smoke to the man at the altar, the sun through the canvas on the sitters (BAKED for the tent), her far figure swimming in the heat, STEPS carrying the lens |
| C | LIFT | the auntie's FACE: 21 of its 30 seconds are her talking at a metre and a bit |
| A, B, D | LIFT | the drum's pulse in the light, BLUR on the run in D, FOCUS; in B the lens is 0.29 m from a head of 450 triangles: the light from behind him and his own shadow over it, FOCUS on his hand and the altar's flame past his shoulder, so the shot he has stays and what is poor in it is not sharp |
| the medium's head | LIFT, his word needed | "head tilted the way no one tilts a head" has never been seen: the scenes turn a hidden box (AUDIT 1; "Skip", 14 Nov). It is what was always meant to be there |

**The picture on four pages today** (390 x 844, 384 x 650, 1280 x 720, 1920 x 1080): One camera for every page and nothing lost by it: the medium 6 s of ending B on each, at half the frame's height; the auntie 22 s of ending C; the same rows of guests.

## 14 · ch2 · The Presence (the base game)

**14.1 Facts.** Hand-written, 2,103 lines, 105 KB. One bedroom at night.
Films: 5, **88 s, 5 shots**: opening 33, A 7, B 24, C 12, D 13 s, one look each.
People: Ma (1.56 m, 218 px, 5 s of talk), the engine's ghost (1.24 m).
Places: night, the street's light in bars through louvres (one lamp with shadow), two small lamps. Games: none. Sound: 3 beds.

**14.2 HIS PICKS, all KEEP** (docs/V4-CHAPTER2-PLAN.md; docs/V5.17, V5.24; docs/HISTORY.md v4.0, v4.6 to v4.8, v5.17)
- The film first, then the card, then play. His bed, wardrobe, table, chair, curtain. The door opening the right way in both endings, the corridor beyond it, Ma coming in, going out and closing it.
- Smallness: a room crossed in four steps. The lesson in Master Z's words with no Pali (he took it out, v5.15).

**14.3 Film by film**
| film | verdict | why, and what |
|---|---|---|
| opening | LIFT | the ceiling, the fan, the bars of light: BAKED moon and street light, FOCUS from the fan to the door ajar, COLOUR; the pillow's breath in the lens. The 18 s without a word are right |
| B | LIFT | Ma's FACE by the hall's light as she bends to him (the only tenderness in the chapter); her steps heard as they fall (WALK) |
| A, C, D | LIFT and ADD | 7, 12 and 13 seconds. ADD a breath at the end of each before its card: A, the note settling and the gap beside the bed going darker than it was; C, the corridor's light on the floor of the empty room; D, the dent in the mattress slowly filling out again |

**The picture on four pages today** (390 x 844, 384 x 650, 1280 x 720, 1920 x 1080): One camera for every page. Ending B: Ma the same on all four (11 s). Ending A: what stands in the gap is in the picture 1 s on 390 x 844 and 2 s on the other three.

## 15 · ch1 · The Hell Note (the base game's own first chapter)

**15.1 Facts.** Hand-written, 2,575 lines, 152 KB. The void deck at night, and the prologue's three memories by day.
Films: 5, **96 s**: THE PROLOGUE 62 s, 12 shots (50 and 72 lenses); endings A 8, B 10, C 8, D 9 s, one look each: the shortest in the game.
People: the boy (`young`, his model, 46,790 triangles, 10,235 in the head, 0.88 texel a mm; 0.71 m, 339 px, 4 s readable), the ghost (0.39 m, 746 px, her jaw never moves).
Places: a street's lamps and a burner's fire: strong lamps on things, one with shadow. Games: none. Sound: 1 bed and the prologue's own.

**15.2 HIS PICKS, all KEEP** (docs/V6.4 to V6.17; docs/HISTORY.md v2 to v6.17; CLAUDE.md "Episode 1: the base game")
- THE PROLOGUE, corrected frame by frame over eight releases: "the 4th scene is perfect now" (v6.9), "Scenes 2-4 were already perfect" (v6.12), the evening park, the playground, the walk of eight releases; the head that looks a little late and never pinned; the cut on the touch, "only the palm", the macro steady ("why is the camera shaking at the palm shot. Steady it"), the dip through black, the theme at full level (v6.13, v6.14).
- Her behaviour, her sounds, the cards' performance, the equipment screen: "not renegotiated".
- Real trees, thicker; the grass without squares; a word when he faints. The four choices as they are ("Skip").

**15.3 Film by film**
| film | verdict | why, and what |
|---|---|---|
| prologue | LEAVE | he made it shot by shot and called it perfect. One thing may be tried and judged blind: the boy's EYES (a blink, the eyes going to the thing before the head) and his lips on "Ooh! Nice."; if it does not clearly win, it stays out |
| A, B, C, D | LIFT, small, his word for the feel | the burner's fire on her and on the notes (PLACE LIGHT), FOCUS, BLUR on the whip and the run, her jaw on the wail. Nothing of when she comes, how near, how loud |
| A, C, D | ADD, offered | two or three seconds before the card, as in ch2: the deck after it (the note gone from the pile; the lift's light; the fire down to a red line) |

**The picture on four pages today** (390 x 844, 384 x 650, 1280 x 720, 1920 x 1080): The prologue is his and is the same on all four pages; the boy is cut by the side for 1 s on both phones. Ending B, about 4 to 8 s: her nearest pass fills a desktop's page and stands at the side on a phone: to be looked at in the "before" film first, because these endings were entered from where play begins (below).

## 19 · Against the finale, thing by thing (+ has it, ~ half, . has not, - nothing there to have it)

| | FACE LIPS EYES | BODY | WALK | EASE | CAMERA | FOCUS | BLUR | PLACE LIGHT | BAKED | COLOUR | STEPS | MUSIC under all | QUICK | LOAD | CHECK |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| e3c5 | . | ~ the owner nods and looks | - | ~ 0.3 s blends | + 109 shots, fitted to each screen | . | ~ the cold's smear | . painted glows only | . | ~ 12 looks | ~ one long take of steps | ~ there, 8 to 24 dB under | ~ one tap in a film | + | . |
| e3c4 | . | ~ | ~ passers | ~ | ~ the merit film directed, the rest one look | . | ~ smear | . | . | ~ | ~ | ~ there, 6 to 39 dB under | - | + | . |
| e3c3 | . | ~ | ~ walkers, a real walk's pace | ~ | ~ opening, roar and ending A directed | . | . | . | . | ~ | ~ | + | - | + | . |
| e3c2 | . | ~ rows pray, heads turn | - | ~ | . one look each | . | . | ~ two true lamps in the hall | . | . | ~ | ~ | ~ the fight | + | . |
| e3c1 | . | ~ | ~ the customer leaves | ~ | . | . | . | . | . | . | ~ barefoot | ~ | ~ the strike | ~ 1.55 M triangles at the gate | . |
| e2c5 | . | ~ the encik turns whole | ~ | ~ | . | . | . | + the sun is right | . | . | . | + | - | + | . |
| e2c4 | . far and dark | ~ | ~ | . | . | . | . | + flare, muzzle | . | ~ flare red | . | ~ | + the range | + | . |
| e2c3 | . | ~ hands move as they talk | ~ | ~ | . | . | . | + his torch | . | . | ~ boots | ~ | - | + | . |
| e2c2 | . | ~ | - | ~ | ~ the opening is his own | . | . | ~ | . | . | . | + | - | + | . |
| e2c1 | . | ~ | ~ real legs since v8.2 | ~ | ~ | . | . | ~ four small lamps | . | ~ a day passes | ~ | + | + the heartbeat | + | . |
| ch5 | . | ~ looks at you in play, never in a film | ~ his walk take | ~ | . | . | . | + lamps and a shadow | . | . | ~ | ~ | - | + | . |
| ch4 | - nobody seen | - | - | - | . | . | . | + | . | . | ~ hers, unseen | ~ | - | + | . |
| ch3 | . | ~ | - | ~ | . | . | . | + sun, tubes, red lamp | . | . | ~ | + the band | - | + | . |
| ch2 | . | ~ | ~ slippers | ~ | . | . | . | + bars of street light | . | . | ~ | ~ | - | + | . |
| ch1 | . | ~ the boy's takes | ~ | ~ | + the prologue, his | . | . | + burner and lamps | . | . | ~ | + | - | + | . |

Read down the columns: NOBODY's face moves; nothing has focus, blur, baked light or a check. Read across: **four of episode 3's five chapters paint their lamps instead of having them** (e3c5, e3c4, e3c3, e3c1; its own rule since v15.1, made for a phone's sake), so nobody standing under one is lit by it: they need the most light. e2c5 has no lamp either and wants none (an afternoon's sun). Every other chapter has true lamps and needs the least.

**How each is lit** (read from the running game at the first step of play; on a phone nothing casts a shadow):

| | where and when | sky / sun / fill where play begins | lamps that light things | shadow |
|---|---|---|---|---|
| e3c5 | indoors at every hour; a garden at dawn | 0.55 / 0.55 / 0.16 | NONE: every lamp is painted | the sun |
| e3c4 | five indoors, a street at dusk | 0.85 / 0.95 / 0.3 | NONE: every lamp is painted | the sun |
| e3c3 | indoors by day, a street by day and by night | 0.55 / 0.55 / 0.1 | NONE: every lamp is painted | the sun |
| e3c2 | a hall in the evening; dusk outside | 0.62 / 1.05 / 0.2 | lamp 26, 5.4 | the sun |
| e3c1 | dawn outdoors, a hall, a small room | 0.92 / 0.42 / 0.32 | NONE: every lamp is painted | the sun |
| e2c5 | outdoors, late afternoon | 1.25 / 1.55 / 0.42 | NONE: every lamp is painted | the sun |
| e2c4 | outdoors, night | 0.55 / 0.3 / 0.18 | spot 16; lamp 1.1, 0.9, 73.17, 0.55, 1.82 | the sun |
| e2c3 | outdoors, night | 0.32 / 0.08 / 0.06 | spot 24; lamp 1.48, 0.35 | the sun |
| e2c2 | a hall open to the day; a bunk at night | 1 / 0.95 / 0.35 | lamp 5, 5 | the sun |
| e2c1 | a room through a day and a night; morning outdoors | 0.22 / 0.16 / 0.08 | lamp 1.57, 2.8, 0.9, 2.4 | the sun |
| ch5 | indoors, morning | 0.85 / 0.95 / 0.3, 0.15 | lamp 1.7, 0.72, 0.85, 1.4 | the sun |
| ch4 | indoors, evening | 0.5 / 0.5 / 0.2, 0.5 | lamp (shadow) 3.2; lamp 1.7, 1.84, 0.9 | the sun and a lamp |
| ch3 | a tent in the morning sun | 1.15 + 0.72 / 1.85 / 0.34 | lamp 3.6, 3.6, 3.6, 3.6, 2.6, 2.29; spot (shadow) 9 | the sun and a lamp |
| ch2 | indoors, night | 0.85 + 0.62 / 0.95 / 0.28 | spot (shadow) 44; lamp 2.87, 0.8 | the sun and a lamp |
| ch1 | a void deck, night; three places by day | 0.85 / 0.95 / 0.28 | lamp 13.28; spot (shadow) 26; spot 17 | the sun and a lamp |

**What a phone already pays** (counted as drawn, 390 x 844 page; build 198): triangles in a film at the worst moment and at the median; looking four ways from where play begins; pictures and shapes held on the chip.

| | film, worst / median (thousand) | draws | play, four ways (thousand) | pictures | shapes |
|---|---|---|---|---|---|
| e3c5 | 284 / 229 | 235 | 283 153 326 443 | 1027 MB in 274 | 155 MB |
| e3c4 | 812 / 290 | 393 | 220 72 31 198 | 1414 MB in 280 | 181 MB |
| e3c3 | 500 / 195 | 173 | 496 176 65 282 | 1036 MB in 241 | 146 MB |
| e3c2 | 881 / 35 | 475 | 861 165 201 207 | 289 MB in 107 | 42 MB |
| e3c1 | 1785 / 51 | 562 | 1552 199 51 180 | 595 MB in 163 | 110 MB |
| e2c5 | 207 / 100 | 82 | 174 61 22 23 | 138 MB in 50 | 24 MB |
| e2c4 | 393 / 216 | 113 | 242 161 95 95 | 108 MB in 55 | 21 MB |
| e2c3 | 1424 / 524 | 78 | 105 233 324 238 | 103 MB in 41 | 26 MB |
| e2c2 | 680 / 240 | 531 | 444 13 91 93 | 172 MB in 58 | 41 MB |
| e2c1 | 663 / 106 | 178 | 267 247 132 230 | 221 MB in 68 | 43 MB |
| ch5 | 32 / 27 | 75 | 40 37 37 44 | 44 MB in 31 | 8 MB |
| ch4 | 9 / 5 | 78 | 16 13 13 19 | 38 MB in 29 | 3 MB |
| ch3 | 382 / 237 | 240 | 388 132 146 130 | 197 MB in 66 | 62 MB |
| ch2 | 20 / 8 | 68 | 35 18 13 14 | 40 MB in 31 | 9 MB |
| ch1 | 346 / 60 | 235 | 17 17 62 53 | 69 MB in 53 | 12 MB |
| *the finale* | 1985 / 1265 | 754 | 454 452 369 396 | 188 MB in 273 | 152 MB |

The finale's count holds its FOCUS already (it draws the scene a second time for its depths) and still plays at 1.3 million in its median film moment, so a chapter whose film stands at 100 to 300 thousand has room for all of it. Three do not, as they are: e3c1 (the gate: 1.55 million at the first step of PLAY, more than three times the finale's dearest look, and 1.79 in its film's last shot), e2c3's truck ride (1.42) and e3c2's doors (0.88): there FOCUS waits, or the far things are drawn lighter first, with nothing seen to change. Episode 3's pictures (1.0 to 1.4 GB on the chip against the finale's 188 MB) are the other wall: a face adds 11 to 43 MB each, so its big sheets that are never seen near (tools/probes/texseen.mjs says which) go to the size they are seen at first; his amulets and Buddhas stay whole (v14.14).

## 20 · Faults still open in each (from the records and tonight's counts; none is new unless it says so)

| chapter | what | where written |
|---|---|---|
| all of episode 3 | after a phone drops the page's graphics and it comes back, the metal of the Buddhas, trays and pieces goes dark until the chapter is rebuilt; the mend is written and parked | docs/OPEN-ITEMS.md A6, masters/v26.12/parked |
| all fifteen | his own right hand's three fingers bend 28 to 37 degrees sideways at rest, the left wrist 49 (put to him, unanswered); soft edges of every picture the engine loads drawn too dark; every bed skips 0.12 s at its seam; 66 old lines end while still loud (ch3 8, e2c3 13, e2c1 9, ch4 6, ch5 6, the rest 1 to 4) | C13 s, C13 aa, item 11 of C, C15.4 |
| e3c5 | film M still shows HDB blocks behind a temple he asked to have none behind in ending D; about 1.9 GB held at the decision; its music picked by measure, not by his ear | C12 b, c; A4 |
| e3c4 | the merit film shows the same estate; the towkay a stand-in; opening score take 3 of 4 and closing take c until his ear; ending B's morning lit as the afternoon; 1.4 GB of pictures | C12 c; C9; A4; docs/V22.3-PLAN.md "Left alone" |
| e3c3 | two buses built in code; the staff man and all customers stand-ins; the medium's eyes broken in the paint | A3; C9; FACE-CAST |
| e3c2 | the lesson leaves out "went and sought to understand it properly"; ending A's card says one thing, its scene another; the evening chant has no words on screen | C12 a, e |
| e3c1 | the three yants' bag pictures are line drawings; the morning chant has no words on screen; the gate's cost | A2; C12 e; this survey |
| e2c1 | the ferry built in code | A3 |
| e2c2 to e2c5 | none on record beyond the loud ends | |
| ch5 | the tang-ki and Ma never look at the player in any film (built, never switched on) | AUDIT 6, "Chad's call" |
| ch4 | the fan turns through "everything stops"; a lamp's dip can stay dimmed | AUDIT 2, 4; "Skip", 14 Nov 2026 |
| ch3 | the medium's head never tilts in three films | AUDIT 1; "Skip" |
| ch2, ch1 | the last line of ch2's B and ch1's C ends 0.08 and 0.03 s before its film; "Step back" speaks of a glowing pile in chapters that have none (ch2 to ch5) | AUDIT 5; B7, "Skip" |
| ch1 | its fire's lamp stays in the world after the chapter: CLOSED at his word, "Leave it", never raised again | C16.1 |

**Where his new ask stands over an old answer.** "Skip" (14 Nov 2026) was his answer to mending episode 1's known faults with nothing else on the table. R238 now asks for every chapter at this level; R240 asks that nothing breaks; R241 that nothing goes. My default: the fan, the stuck lamp, the medium's head and the two looks are mended WITH their chapter's lift, each judged beside the old, and named in that chapter's report; the four placeholder choices and the fire's lamp stay exactly as they are, never raised. "Change only what he asked" (v14.10) still rules the inside of a shot he set: light, focus and faces may lie on it, its camera, order and seconds do not move.

## 22 · The sound, measured as the game plays it (tools/probes/mixrender.mjs, a phone's band)

His rule since 12 Dec 2026 (R56, R58): music under every moment, about -19 to -21 dB with nobody speaking, each line 10 dB over what is under it, nothing over full scale. What a film's own cues give today (a bed that the chapter's frame keeps under a film is not in this measure, so "all carried by beds" is not silence):

| | music with nobody speaking, dB by film | lines less than 10 dB clear | samples over full scale |
|---|---|---|---|
| e3c5 | opening -29, card -36, home -32, red -36, shy -33, little -32, A -34, B -44, C -36, D -33 | shy (10), little (4) | A 33, B 40, C 36, D 38 |
| e3c4 | opening -37, merit -26, runout -44, A -46, B -52, C -48, D -59 | none | merit 61 |
| e3c3 | opening -19, roar -28 | roar (4), A (6) | opening 281, roar 1345, D 34 |
| e3c2 | opening -29, A -37, B -34, C -26 | C (8) | opening 96, A 114, B 118, C 100, D 109 |
| e3c1 | opening -22, A -26, B -26, C -27, D -29 | none | opening 78, A 48, B 27, C 42, D 25 |
| e2c5 | opening -72, A -31, B -31, C -31, D -31 | none | none |
| e2c4 | A -44, C -24 | B (9) | none |
| e2c3 | opening -54, A -41 | none | none |
| e2c2 | all carried by beds | none | none |
| e2c1 | opening -50, A -60, D -50 | none | opening 81 |
| ch5 | all carried by beds | none | none |
| ch4 | A -56, B -59, C -69 | none | none |
| ch3 | opening -60, A -38, B -30, D -52 | none | B 22 |
| ch2 | opening -39, A -31, B -57, D -41 | A (6) | A 30 |
| ch1 | opening -40, A -29, B -30, C -43, D -24 | opening (-0), A (8), B (8) | opening 58, B 35 |

So: e3c5's and e3c4's music is there and stands 5 to 35 dB under what he later asked of episode 5 (the finale's own films stand at -24 to -25, the target is -20); e2's and episode 1's are carried by his approved dread, which stays at his level; the roar (1,345 samples) and all of e3c2 crackle at their peaks and want the engine's limiter (`mix: { limit: true }`), which changes nothing else. A level is raised by the file's own average, never by a cue over 1, and his own words win over the number: the merit film was set by his ear (v23.1).

## 23 · Framing, all fifteen, as counted

HOW: every film and ending opened as the game opens it, stepped five times a second on the four pages with nothing drawn; every person's head measured against the picture between the two black bars (`frames.mjs`, results in `farm/`; every shot with its second, length and lens: `SHOTS.md`). IT COUNTS HEADS ONLY: whether a thing (a note, an altar, a cup) is well placed is for the "before" films. Episode 1's endings were entered from where play begins and not from where a player decides, so their first two seconds are not to be trusted; the rest of each is. (The same five chapters asked again from the deciding spot: farm ask 24212926-PLANC, sent by the farm's own rule to the second rented machine and not read by me.) e3c5's card film was read as black by the first count and was counted again by itself, whole, on all four pages.

WHAT IT SAYS
- **Nine of the fifteen never ask what page they are on** (ch1 to ch5, e2c1 to e2c4): one camera for all, so a phone sees the middle third of the desktop's picture. e2c5 to e3c4 ask in a few places, e3c5 throughout.
- **On every page, two faces stand under the upper black bar**: the towkay in e3c4's ending A (10 of 30 s) and the tang-ki in ch5's ending B (18 of 33 s). These two are plain faults and cost nothing to mend.
- **A phone alone loses**: the woman who kneels (e3c2 A, C, D), the recruits at table (e2c2, all four), Ma (ch5 opening and D), the watchers of the trance (e3c3), the worshippers (e3c1 opening), the soldier of the range (e2c4 opening), the nearest man in the truck (e2c3 opening).
- 384 x 650, the page of his own phone, is kinder than 390 x 844 in every case: a check on the taller one catches both.
- No shot is worse on a desktop than on a phone.

THE WAY, for all: **a phone's own aim** on the shots named above (the look turned a few degrees, eased as the shot already moves, only where the page is narrower than tall), the desktop's picture untouched to the pixel and proved so. It takes no shot and no second away. Every shot is then photographed on the four pages and judged before against after, by eyes that do not know which is new.

## 16 · People who are in several chapters: a face made once serves them all

Nobody in these fifteen has a jaw, an eye, a brow or a lip bone; nobody but he (his voice) moves a mouth today. FACE-CAST measured each (docs/research/V34.0-FACES-CAST.md; masters/v34.0/faces/cast/CAST.md): all but the bought ones stop the recipe at their bones' names, and none of his own may be altered, so each needs a face laid on as a file of its own ("as delivered": shut eyes and an open mouth are new to his scans, everything else exactly him). **That way of making a face does not exist yet** (nothing in tools/face knows it): it is the first thing to build, about 3 hours, and Ajahn Krukai is not the one to learn it on.

| who | chapters (lines) | head triangles | what stands in the way | worth |
|---|---|---|---|---|
| the encik | e2c1 (5), e2c2 (8), e2c5 (16) | 4,387 | the fewest triangles for the longest talk; a missing bone; a moustache that must ride the lip | high: e2c5 is him |
| the amulet shop owner | e3c3 (12), e3c4 (3), e3c5 (11), e4c1 | 20,118 | specks of stray paint near the eyes | highest: four chapters, 0.86 to 1.1 m |
| the monk (and his lighter body) | e3c1 (4), e3c3 (1), e3c4 (1), e3c5 (2), e4c3 | 12,295 (3,683 light) | the light body is the one the films draw: the full one near (v26.5's rule) | high, mostly chant and blessing |
| the medium | e3c3 (18) | 23,100 | HIS EYES ARE BROKEN IN THE PAINT (black and pink squares): lids laid over them hide it only when shut: his word, or lens and light that never show them sharp | high, 699 px |
| Ajahn Krukai | e3c1 (14), Season 2 | 9,606 | pinned; heavy dark lids the tools cannot read, set by hand | high, last to be tried |
| the towkay (his congregation man) | e3c4 (18), silent in e3c2, e3c3 | 11,598 | a STAND-IN; an eye and a mouth corner broken in the paint | his word: a face on him, or his own towkay at last |
| the Yin keeper | e3c4 (5, in play) | 25,455 | bones' names only | middle |
| the kneeling woman (Yai, the laywoman, the shop girl) | e3c2 (4), e3c3 (2) | 14,747 | one body for three people | small: eyes and a jaw |
| the auntie at the paper table | ch3 (5) | 5,416 | a coarse sheet; episode 1 | middle, his word |
| Ma | ch2 (1), ch5 (2); a voice in ch4, e3c5 | 3,072 | bought; stands in another pose than the tools expect | middle |
| the tang-ki | ch5 (7), ch3 (silent, 985 px) | 450 | no face can be made on 450 triangles | his word: light him, or a finer body of the same man |
| staff man; the soldiers; bunkmates; sitters; the father | 20-odd lines, small, dark, helmeted or a word each | | | a blink and a jaw at most; never the first |

Sizes to expect: about 1.65 MB a face to download; three alive at once are enough (FACE-CAST, 99.9 % of film time).

## 17 · What must exist before the first old chapter is touched

1. **Faces "as delivered"** (section 16): the recipe's new mode, the check's new class, the engine laying a face file on a body it did not come with. 6 to 8 agent-hours, once.
2. **A small kit of people for a hand-written chapter**: the finale's body, eye, lid, light and focus code, taken out of its own names, so a chapter gains it by a few lines in its `mkRig` or `mkPerson` (every one of the fifteen has its own copy of one of these two). 4 to 6 hours, once.
3. **Lamps by a list**: the finale lights its people from tables of its own rooms (b_worldz_people.js). Said as a chapter's own list (where a lamp hangs, how strong, which box it lights, when it is on), it serves every old chapter whose lamps today are only painted. 4 hours, once.
4. **The motion check for any chapter**: its page.js knows the finale's names. `census.mjs` beside this file steps any chapter's films in its page and finds cuts, walks and bodies; the snap, tremble, glide and wall readings go on top of it. 4 to 6 hours, once.
5. **The before**: every film as it is today on a phone's page and a desktop's (the second machine, R239), kept, because every change must beat it blind.
6. **A freeze of the copies**: ch4's memories copy ch1, ch2 and ch3 ("must look exactly like"); e2c2's bunk copies e2c1's; e3c2 copies ch4's flat and e3c1's table; e3c5 copies e3c4's shop, room and temple; e4c1 copies e3c4's. Whatever is lifted in the first is lifted in its copies in the same build, or his "exactly" is broken.

## 18 · Which files become parts first, and how, without a letter of what plays changing

THE WAY, by script and proved: a file is cut at lines that begin a top-level function (or a marked line inside `build()`), each slice saved as a part, and `assemble.py` does nothing but join them; the sha1 of what it writes equals the sha1 of the file it was cut from, or it stops. Nothing is rewritten, renamed or moved, so nothing can differ. After that a lift is a NEW part and a one-line hook, and several agents can work in one chapter at once with patches that do not touch one another. One script does all fifteen in one sitting (1 hour, with the proof).

| first | why | cuts |
|---|---|---|
| e3c5 (10,233), e3c4 (10,753), e3c3 (9,834) | many films, many hands at once; their worlds, films, endings and picture-makers already lie one after another | head and words; each world of `build()`; the films' frames; the endings' frames; per-frame and phases; cues; picture-makers |
| e3c1 (6,122), e2c1 (5,537) | long, and their films stand outside `build()` | words; world; people; play; picture-makers; opening; endings |
| the other ten (1,516 to 4,248) | three slices each are enough: words and world, people and play, films | the same script |

The cut and an edit never go in together: the cut is a build of its own, and the chapter's file after it is, byte for byte, the file before it.

## 21 · What each would take

Counted in agent-hours from tonight's own pace (a film's camera and light with its blind judge, one to three hours; a head with a tool that exists, about one; a line's acting and lips, some six minutes). "With ten" is the wall's time with ten agents on that chapter alone, its films dealt out and one merge at the end. Credits: the ElevenLabs numbers are for steps, breaths and small sounds only (no new line without his words); Higgsfield's are for filming before and after, twice, on the L40S at 71 an hour.

FIRST, ONCE (section 17): the way of an added face 8, the people's kit 6, the lamps by a list 4, the check for any chapter 6, the cut into parts 1, the before films (the second machine): **25 agent-hours, about 6 on the wall.** THE FACES (section 16), once for all chapters: encik 2, owner 2, monk 1.5, medium 2, keeper 1.5, the kneeling woman 1, Krukai 3, soldiers' eyes and jaw 1, Ma and the auntie 3: **17 agent-hours, about 4 on the wall**, no credits.

| chapter | films s | the pieces, and which run side by side | agent-hours | with ten | credits (11Labs / Higgsfield) | risk |
|---|---|---|---|---|---|---|
| e3c5 | 708 | six pieces at once (opening+made, card, home, the three openings, A+B, C+D), light and colour of four places, the owner's 11 lines, sound | 36 | 6 | 300 / 60 | low: already built as the finale is; the danger is touching his ten angles or his garden |
| e3c4 | 348 | merit (judge only), opening, runout, A+B, C+D, three shops' light, 28 lines | 34 | 6 | 300 / 45 | middle: the stand-in towkay is its most seen face; 1.4 GB of pictures already |
| e3c3 | 431 | opening, trance, roar, A, B+C, D, two places' light, 44 lines, a real bus | 42 | 7 | 300 / 50, and 60 for the bus | high: the medium's broken eyes; nine speakers; his most corrected chapter |
| e3c2 | 205 | opening, A+B, C+D, the hall's light, 4 lines | 22 | 4 | 200 / 30 | low |
| e3c1 | 275 | opening, the four talks, the four walks' added pictures, five places' light, Krukai's and the monk's lines, the gate made cheaper | 32 | 6 | 200 / 40 | high: Krukai pinned; 1.55 million triangles at the gate; forty rulings on the temple |
| e2c5 | 221 | opening, A+B, C+D, the encik's 16 lines | 17 | 4 | 100 / 30 | middle: one face carries it all, on 4,387 triangles |
| e2c4 | 106 | opening, A+B, C+D, the watch | 14 | 3 | 100 / 20 | low |
| e2c3 | 107 | opening, A+B, C+D | 17 | 3 | 150 / 20 | low |
| e2c2 | 132 | the opening's light only, A+B, C+D | 14 | 3 | 100 / 20 | middle: "Why did you change the camera angles" |
| e2c1 | 164 | opening by its five sets, A, B+C+D, the day's light | 26 | 5 | 200 / 30 | middle: the biggest of episode 2 |
| ch5 | 192 | opening, A+B, C+D, the flat's baked morning | 17 | 4 | 100 / 25 | high: 81 s of a face that cannot be made |
| ch4 | 210 | opening, A (after ch3 to ch1), B+C, D, the flat's baked evening | 17 | 4 | 100 / 25 | low; its memories wait for the three chapters after it |
| ch3 | 141 | opening, A+B, C+D, the tent's light, the auntie | 17 | 4 | 100 / 20 | middle: the base game's feel |
| ch2 | 88 | opening, A+B, C+D, the room's baked night | 14 | 3 | 100 / 15 | low |
| ch1 | 96 | the endings, the boy's eyes on trial | 12 | 3 | 50 / 15 | high for his taste: the reference itself |
| **all fifteen** | **3,424** | | **331, with what comes first 373** | **about 65 one after another; about 40 with two chapters open at once** | **2,400 / 445 and 60** | |

THE ORDER WITHIN HIS "BACKWARDS": e3c5, e3c4, e3c3, e3c2, e3c1, then e2c5 to e2c1, then ch5; ch3, ch2, ch1 before the memories of ch4. The first of all should be e2c5's encik or the shop owner in e3c5: one man, near, talking, in good light: the added face proves itself there or nowhere.
