# v30.0 · the things of episode 5 chapter 2: the record (THINGS, tracker M4)

Plan §3 A (the café after closing), §4 (the amulet), §5 and §8 (every thing the story touches). Two kinds of thing:
made IN CODE here at no credits (Chad's R13 of e5c1: "If the objects are simple enough, generate with code instead of
generating on meshy", held to the v25.2 bar: real bevels, wear and textures, never a block of colour), and made at MESHY
his way (a checked picture, then image-to-3D at its highest and its remesh, ONCE), which WAIT for his Meshy top-up (read
109 on 4 Dec 2026, about 90 of it Darren's: the tracker's §8). Keys for the things: keys.json (WORDS's keys.py merges it;
a key is written into build.py only once its file is in assets/).

## CP4.1 · The amulet's research: docs/research/V30.0-YIN.md

The kind: **Phrai Krasip (พรายกระซิบ), "the whispering phrai"**, in a practitioner's form: a small carved cow-bone ghost
face, its back painted with yant marks, half-drowned in amber oil inside a sealed clear acrylic case with a steel jump ring,
on a dark cord. Chosen because every common Yin kind is already in the game (the note's §1: the locket, kuman thong, the
Phong Phrai Kuman of the player's own LP Tim Khun Paen, the oil phial, Mae Hong Phrai, Nang Tani, Phra Ngang, Wua Thanu,
Rak Yom, Hun Phayon, Phra Ngan); it is a phrai (a Pee, as Grandmaster Pho's teaching needs), believed kept to warn its
keeper and to help in TRADE (Thai press, Komchadluek 2022: "เมตตา ค้าขาย ปกป้องคุ้มครอง ... เตือนภัย"), so a shop owner's
piece; and a carved face in oil is a thing no chapter has shown. Not red (e5c1's spell's colour), no gold leaf. An
independent reader (Claude Code, medium effort, given only the ten claims and the sources) tried to refute it: 4
SUPPORTED, 6 WEAK, none REFUTED; every point acted on in the note's §6 (the old Wat Don coin is not "cast"; the source's
gambling uses deliberately not carried; the dealer says "Master Amulet Maker", so the game says only "a master").

## CP4.2 · The amulet's reference picture (looked at full size, 4 Dec 2026)

refs/amulet.png (record copy refs/amulet-1024.jpg): GPT Image 2.6 "sunburst" through ElevenLabs, 1280 x 720, ONE
generation, 339 credits (two references raise the price from 191), flow Kpx0w6zeS3ggv8JwtV1t, generation
wQI8raIzjNhmDUlp0zhv. Its references: the dealer's front and side photographs of the cow-bone piece (Beads of Paradise
-31, DSCF8489copy.jpg and DSCF8491copy.jpg, attached by URL; sha1 in the research note). The prompt is in PROMPTS.md.

Checked against the photographs: the shield-shaped clear case with its stepped top points and steel jump ring, the oil
filling its lower half with a flat line across, the pale cream-and-honey bone plaque, the row of drilled dots along its
top, the round head with the small diamond on the brow, the skull face low on it: all as the real one. **Faults seen**:
its skull face is crisper and more complete than the real one's worn grin; a few faint scratch-like marks under the head
(unreadable, a few millimetres on the model); its outline a little more regular than a real piece of bone; the case reads
a touch deep. None is a reason to make another (one generation of each thing).

**Meshy, waiting for the top-up** (jobs-later.json `amulet`; TABLE.txt): image-to-3D at its highest (meshy.py: `latest`,
ultra geometry, 8k PBR, should_remesh, symmetry off), 40 credits, then its remesh to 20,000 (5), sized 0.055 tall,
2048 sheets (full detail close: v14.14). **Expected fault, said now**: Meshy does not make clear acrylic or oil (e5c1's
bottle and tumbler came back opaque): the case will very likely come back opaque. The mend at no credits, as e5c1's
w51bottle (masters/v29.0/props/mend/glass.mjs): the case's faces given a material of their own named `acrylic` (mats.mjs
draws it see-through) and the oil's honey tint kept in the bone's sheet. If the cord loop comes back torn (a thin loop is
Meshy's weak point), a cord made in code takes its place.

## CP4.3 · The café's things IN CODE (no credits)

How (props/code/: lib.py, e5c1's kit copied word for word; lib2.py, the new surfaces: ceramic, brushed steel, paint,
moulded plastic, paper, honed marble, quartz, vinyl, felt, rubber, and words as real geometry; one script per thing;
make.sh the recipe of all of them; mats.mjs the see-through materials and a round thing's axis; coplanar.mjs the shared
planes and the ground; shoot.sh the photographs; nodes.mjs the nodes and their boxes): each built in real metres in
Blender 5.2.3 (/home/user/bpyenv) from bevelled boxes, turned profiles and swept tubes, every surface a procedural material
baked by Cycles into one sheet set (colour, roughness and metal, normal), then tools/prepmeshy.mjs at ratio 1 (nothing
thinned; its size asserted; the base centre on the origin; meshopt). `sh masters/v30.0/props/code/make.sh <out> <name>...`
makes any of them again from nothing. Each photographed alone at 1100 px (front, side, back, three-quarter) and opened
full size. Facing: every thing's FRONT toward glTF +z (Blender -Y), as every prop of the game.

| key | script | size (w x d x h m, base on y 0) | tris | sheet | state, and what is still wrong (each picture opened full size: shots/<key>-q.jpg) |
|---|---|---|---|---|---|
| w52counter | counter.py | 2.46 x 0.70 x 1.05 (the body 2.40; the top overhangs) | 8,228 | 2048 | MADE. Oiled oak battens on the customers' face over a black kick plinth, a pale quartz top, the staff side open shelves and a cupboard. First build: a white sliver of carcass at each front corner (the battens sat inside the carcass and stopped 2 cm short of its end): the battens moved in front and the end panels widened over the gap; then the end panels' faces shared the carcass's planes (42 pairs): moved by millimetres, FLICKER 0. Still: the quartz top reads plain white from across the room (its specks show only close) |
| w52till | till.py | 0.42 x 0.44 x 0.36 | 4,264 | 1024 | MADE. Cash drawer (grey shell, brushed steel front, key lock), a stand and a tilted touchscreen whose glass is its own material `screen` (UV 0..1) for the chapter's glow, a card terminal flat in its cradle. First build: the plastic was spattered with white blotches (lib2's scuff was a threshold: now a faint sheen) and the terminal floated over its cradle with its keys loose: rebuilt flat as one piece. Generic: no brand |
| w52table | table.py | 0.70 x 0.70 x 0.75 | 2,392 | 1024 | MADE. Honed white marble top, black cast-iron pedestal on a cross foot. First build: the marble's veins a regular net like crackle: redrawn as a few soft veins. Still: the iron is an even smooth black |
| w52bench | bench.py | 1.80 x 0.50 x 0.875 | about 6,000 | 2048 | MADE. Teak-stained plinth, a faded teal vinyl seat whose top is at 0.45 (sagging 6 mm in the middle), nine channel-stitched back cushions leaning 12 degrees, its back (-z) against the wall. First builds: the backboard shared the plinth's back plane (FLICKER), the back cushions stood forward of the backboard and floated 2 cm over the seat, and a strip of timber stuck out under the seat's front: all mended (shots/w52bench-side.jpg). Still: the vinyl's grain is fine and reads as a flat teal from across the room |
| w52shelf | shelf.py | 0.90 x 0.20 x 0.81 | about 5,000 + the jar | 2048 | MADE. Two oak boards on black brackets; three cloth books with blank spines, a tea tin, a jar of coffee beans (its glass the material `glass`), four saucers, a lidded box; a ledger, a mug of pens; the amulet's ceramic dish (its floor at x 0.26, y 0.201, z 0 of the file) and a brass cup hook for its cord (x 0.38, y 0.14, z 0.082). First build: the tin's lid and the cup hook's collar shared planes (FLICKER 27): mended. Still: the boards' grain is bold; the pens are three identical sticks |
| w52menu | menu.py | 0.62 x 0.03 x 0.80 | 11,424 | 2048 | MADE. A black felt letter board in an oak frame, white letters standing proud: MENU; KOPI, KOPI O, KOPI SIEW DAI, TEH, TEH C; LATTE, FLAT WHITE, ICED MOCHA; KAYA TOAST, SOFT BOILED EGGS, BANANA CAKE, each with a price (art drawn into the world, v14.5; WORDS may want other words: the script's LINES). First build's letters faceted on their curves: the text drawn at 12 steps a curve |
| w52clock | clock.py | 0.30 x 0.04 x 0.30 | 4,796 | 1024 | MADE. Walnut case, cream face, minute ticks, numerals 1 to 12, a brass boss; the hands are nodes of their own (`hourHand`, `minuteHand`, both drawn at 12) turning about z through (0, 0.150, 0.004) of the file: the chapter sets 10:12 to 10:57. The face sits 1.6 cm inside the rim's front |
| w52sign | sign.py | 0.26 x 0.02 x 0.20 | about 2,000 | 1024 | MADE. Black acrylic board, CLOSED on its front (+z), OPEN on its back, a cord to a clear suction hook. Letters smooth since the second build |
| w52kopi / w52cup | cup.py (FILL=1 for kopi) | 0.108 x 0.083 x 0.068 | 4,450 / 4,388 | 1024 | MADE. Thick white kopitiam cup, a green band under the rim on its outside only, a D handle running into the wall, an unglazed foot; kopi to 0.052 with a lighter rim. The body's axis on the origin (the handle toward +x, so the box is off centre), so a cup set on the saucer's origin sits in its well. First build: the band missed the body and painted the handle, faint stains showed on the outside, and the handle's ends stood clear of the wall: all mended |
| w52saucer | saucer.py | 0.173 x 0.135 x 0.024 | 4,876 | 1024 | MADE. The cup's saucer with the same band, a worn ring in its well, a steel teaspoon across it (its handle over the rim toward +x); the body's axis on the origin. First build: the spoon's bowl a small round dome floating 7 mm up: made a longer oval resting on the glaze |
| w52glass | glass.py | 0.074 x 0.074 x 0.105 | 3,072 | none | MADE. A heavy tumbler, water to 0.072; both see-through materials (`glass`, `water`; mats.mjs), never baked. First build's water read as milk (alpha 0.28): 0.12 now. The game draws them with depthWrite off |
| w52napkin | napkin.py | 0.165 x 0.165 x 0.003 | 26,936 | 1024 | MADE. Four plies of white serviette folded in four, the open edges a little out of line, the folds rounded. Still: in the lab's light its embossed border and old crease do not show: it reads as a plain white sheet (it is one); the heaviest small thing (four solidified grids) |
| w52hook | hook.py | 0.16 x 0.08 x 0.084 | about 2,500 | 1024 | MADE. Oak plate, two brass screws, a cast brass double hook. First build's arms were kinked tubes: drawn along smooth curves now. Note: the jacket's own picture (below) came with a single round brass hook of its own |
| w52bin | bin.py | 0.66 x 0.89 x 1.07 (body 0.58 x 0.74) | about 5,000 | 1024 | MADE. A generic 240-litre bin of dark green plastic, ribbed, its lid with a grip, the handle and two wheels at its back (-z), dirt rising from its foot and old drips; no crest or words. First build: the foot skid shared the body's floor plane (FLICKER): mended |
| w52busstop | busstop.py | 4.30 x 1.80 x 2.80 | 3,728 | 2048 | MADE. Four grey posts, a flat roof with a blank white fascia (no operator, no stop name), a perforated back screen, a slatted steel seat with two dividers, a route panel whose two faces are the material `panel` (UV 0..1, blank). First build: sized on its width it came out 2.735 tall: now on its height; the seat's posts shared its legs' side planes: mended. Still: plain; the route panel stands at the shelter's right end facing along the pavement |

All sixteen: FLICKER 0 and their base on y 0 (coplanar.mjs). Together in one simple lit set at their own sizes:
shots/scene-q.jpg (scene.py; not the chapter's layout, which is WORLD's): every thing at a sensible size beside the others.

## CP4.2 and CP4.4 · AT MESHY (4 Dec 2026, after Chad's top-up; the coordinator's go)

Meshy read 985 before (CAST's Darren done). Image-to-3D at its highest (meshy.py `model jobs-later.json`: `latest`, ultra
geometry, 8k PBR, should_remesh; the amulet and the plants symmetry off, the plants at standard geometry as e5c1's palm),
ONE job each, none failed: 195 credits; read 790 after. Then the coordinator's later word (Chad's R13 of this chapter:
every picture opened by the coordinator before ANY Meshy spend) arrived while the remeshes ran: I stopped at once (the
jacket's remesh was already at Meshy, 90 %), told the coordinator every job and picture, and sent nothing more. None of the
five pictures was changed by code (each the PNG as GPT Image returned it; the -1024.jpg files are record copies only).

| thing | picture | image-to-3D | remesh | game file | state, and what is wrong |
|---|---|---|---|---|---|
| amulet | refs/amulet.png | 01a24111-241b-7540-b17d-4da187735ebe (40) | 20000: 01a24117-4b05-743f-b9b4-021c532fc1b7 (5) | assets/w52amulet.glb: 0.053 x 0.023 x 0.105 (the loop of cord to its top), 19,999 tris, 2048 sheets | MADE, **FAULT**: as foretold, Meshy made the CASE OPAQUE and SOLID: a bone-coloured block with stepped top points; the carved plaque does not sit inside it but stands proud OF its front face (side view: shots/w52amulet-side.jpg), and the oil is only an orange stain painted low on it. The skull came back a full, deep, crisp skull (more macabre than the real piece's worn grin). Good: the shield outline, the stepped points, the steel jump ring, the drilled dots, the diamond on the brow, the knotted cord loop whole. Options for Chad: keep it as it is (it reads as a carved bone amulet on a cord, not a cased one); mend it here at no credits (a clear acrylic case made in code laid round it, `acrylic` material, and the skull's relief softened in the sheet only: the model's triangles untouched); or another picture and job (339 ElevenLabs, 45 Meshy) with no more promise of clear plastic |
| chair | refs/chair.png | 01a24111-330d-70fd-8893-3f8d89c7beb1 (40) | 16000: 01a24119-58c2-740d-9877-8e602e7cfb74 (5) | assets/w52chair.glb: 0.46 x 0.64 x 0.85, 15,999 tris, 1024 sheets | MADE. True to its picture: steam-bent hoops, round seat with its grain, the ring under it, worn paler edges, black glides. A little redder than the picture's walnut brown (a runtime tint if wanted). FLICKER 0 |
| jacket | refs/jacket.png | 01a24111-41b5-7624-944e-883fc4cba022 (40) | 16000: 01a2411d-9f13-74e2-a044-930be8e0a00e (5, sent before the stop; its file NOT fetched) | — | made at Meshy; the remesh's file is fetched (free) and prepared on the coordinator's go. Its picture carries its own small round brass hook (not w52hook's double hook) |
| espresso (machine + grinder) | refs/espresso.png | 01a24111-2a8f-7615-b328-5741981f248c (40) | NOT SENT (waits for the go) | — | cut apart after the remesh into w52espresso and w52grinder (prop.sh: mend/labels.mjs, mend/piece.mjs) |
| plants (monstera, pothos, rubber plant) | refs/plants.png | 01a24111-3a76-702d-9c7c-1e07b2151f6b (35) | NOT SENT (waits for the go) | — | cut apart into w52monstera, w52pothos, w52rubber. The picture's monstera touches the top edge; the rubber plant's new leaf is red, as a real one's is |

To finish once the coordinator says go: `sh masters/v30.0/props/prop.sh espresso plants` (two remeshes, 10 credits) and
`sh masters/v30.0/props/prop.sh jacket` (its remesh is done at Meshy: prop.sh fetches it under the same id only if
meshy.py's remesh finds it in the ledger; else `meshy.py refetch`). Originals: masters/v30.0/src/props/ (ignored by git).

**Later the same day (stopped at the coordinator's word, Chad: no helpers):** the jacket's remesh fetched and prepared
(assets/w52jacket.glb, 0.46 x 0.19 x 0.70 with its own brass hook, 16,000 tris; looked at: clean, navy twill, zip, ribbed
cuffs). On the coordinator's go: espresso remesh 30000 01a24121-f9f3-72bf-9ccc-625daa3c99eb, plants remesh 40000
01a24124-50c0-724f-ae4c-0cac8c983f27 (5 each), both done and cut apart and prepared (assets/w52espresso.glb 0.76 x 0.75 x 0.50,
w52grinder.glb 0.26 x 0.40 x 0.60, w52monstera.glb, w52pothos.glb, w52rubber.glb) but NOT YET LOOKED AT: HALF-DONE, not
saved (their photographs in the scratch folder /tmp/claude-0/things/meshy/). The espresso piece's depth 0.75 is suspect
(a stray part may have joined it). The amulet photographed close in a café's warm light on a phone's frame
(code/closeshot.mjs: shots/w52amulet-close-0.jpg at 0.32 m, w52amulet-insert-0.jpg and -180.jpg at 0.14 m): in that
light the solid case reads as amber resin round the carving; its back carries a faint invented leaf pattern (no letters).
Meshy read 671 at the stop. Every job id: this file and masters/v30.0/src/jobs.json.

## The five Meshy things THINGS left unsaved at R14 (looked at by me, 4 Dec 2026; not yet wired or placed)
- w52espresso (and w52grinder cut from the same job): drawn here as BLACK glossy metal where the picture is brushed
  stainless steel (the generator's paint read as mirror metal with nothing to reflect: prepmeshy's PAINT pass owed, as
  CLAUDE.md "A generated body's paint comes fully metal"); its 0.75 m depth to be measured against a real two-group
  machine (about 0.55 to 0.6 m) before it is placed. The grinder's hopper came back opaque white where the picture's is
  smoked clear. Both kept as made until mended here.
- w52monstera: good, but a stray single leaf floats off to its right (a piece of the cut that belongs to nothing): to be
  removed before it is placed.
- w52pothos, w52rubber: good as made (the pothos's leaves a little smooth and bright).
