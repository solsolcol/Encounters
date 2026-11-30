# v29.0 · the things of episode 5 chapter 1: the record

The plan's §7 in two lists: the things REUSED (each a model the game already has, declared: v17.4) and the things made
NEW, in the plan's order (a checked GPT Image picture on white, then Meshy at its highest and its remesh, once each). All
Meshy ids are also in masters/v29.0/src/props/jobs.json (the ledger; ignored by git, never hand-edited). The pictures'
ids are in refs.tsv; the prompts in PROMPTS.py. Keys for the new things: keys.json (the coordinator writes them into
keys.py and build.py).

## CP4.1 · The REUSED things (plan §7), each matched to a model the game has

Where the player met it before is the chapter and the place. A reused thing keeps its own key (no new key is made); the
chapter declares it in `reuse` (another episode's) or `reuseInEpisode` (none: episode 5 has no earlier chapter, so every
one of these is `reuse`).

| thing (plan §7) | key | file | where the player met it | fit, and what to mind |
|---|---|---|---|---|
| the holy-water bowl | `w4bigbowl` | assets/w4bigbowl.glb (0.32 m, embossed silver, lotus band, a pedestal foot; jasmine and marigold petals in its water) | episode 4 chapter 4: Grandmaster Pho's own larger bowl on the floor by Amma's chair, where he dips again; episode 4 chapter 5's rite (declared there) | Pho's own bowl, so it is the right thing in his hands. The plan's §8.1 calls it "brass": it is SILVER (a runtime warm tint makes it read as brass, his file untouched), or the plan's word changes. Its petals float in it: the minigame's look-down at the water (§8.2) sees them. The smaller `w4waterbowl` (0.15 m, silver, the player's own in chapter 4, 2048 sheet) is the alternative if a bowl he holds in two hands should be smaller: 0.32 m is big for a bowl held before him |
| the candles | `w3candlesmall` | assets/w3candlesmall.glb (0.24 m: a small plain pink wax candle in a tiny brass holder) | episode 4 chapter 3: the Wai Kru's offering tables | the only small candle the game has. Its sheet is 256 px and 1,500 triangles: seen in the INSERT from above (§9.2, lens 36/30) it will be soft. Two on the cloth; the flame is the chapter's own sprite. A white candle would read better at a home rite: one word to make one new (45 credits) |
| the lighter | NONE | — | episode 3 chapter 5's disposable lighter is BUILT IN CODE (e3c5.js makeLighter: boxes and a cylinder), not a model | no fitting model. By v25.2 a code-built prop is not drawn where a real model can be made: a new thing (45 credits), the coordinator's call (not on plan §7's NEW list) |
| the incense | NONE as a model | — | episode 3 chapter 5's three joss sticks are BUILT IN CODE (e3c5.js makeSticks); episode 3 chapter 1's urn is a piece of `thaikit` (Chad's temple pack: `thai('incense')`), a temple urn, not sticks for a coffee table | no fitting model: a new thing (sticks in a small holder, 45 credits), the coordinator's call |
| Grandmaster Pho's fan | `w3fan` | assets/w3fan.glb (the peacock-feather fan) | episode 4 chapter 3 (his photographs 2 and 8) and episode 4 chapter 5's rite (declared there) | his own fan; dipped in the bowl and flicked (§8.2). Note Chad's R88 took it out of his hand in chapter 5's last film: a choice of that film, not a ban |
| Grandmaster Pho's cloth bag | NONE | — | he has not carried one on screen before. The only shoulder bag of cloth is `e4yaam`, Lersi Chin's striped Thai bag (episode 4 chapter 2): it is HIS, and putting it on Grandmaster Pho would read as Lersi Chin's | no fitting model: a new thing (a plain white or off-white cotton shoulder bag, 45 credits), the coordinator's call |
| the spool of white thread | `w5threadreel` (chapter 5's) | assets/w5threadreel.glb (0.09 m, 12,231 triangles) | episode 4 chapter 5: the rite of case three | its fault (the loose end hangs down and the ball floats 1.5 cm: v28.0 RECORD) is mended as THIS chapter's own new file, `w51threadreel`, at no credits (below, CP4.4); the old file is untouched |
| the small white plate | NONE | — | the game's plates are part of other models (`foodwarmer`, Chad's buffet set; `w4altartray`'s camphor plate, brass) | no fitting model: a new thing (45 credits), the coordinator's call |
| the cushions | `w5cushion` | assets/w5cushion.glb (0.50 m maroon floor cushion, 512 sheet) | episode 4 chapter 5: the receiving room's floor cushions | Pho's cushion and the floor cushions; brighter red than maroon (its v28.0 note). `w3hpillow` (the maroon Thai triangle pillow, episode 4 chapter 3's hall) is the other at hand |
| the plants | `w4corrpots` (money plant, aloe, pandan in three pots), `w3dracaena` (a dracaena in a brown glazed jar), `w4bougain` | assets/w4corrpots.glb, w3dracaena.glb, w4bougain.glb | episode 4 chapter 4's corridor (a neighbour's pots, a bougainvillea); episode 4 chapter 3's ground | the landing's plant: `w4corrpots` or `w3dracaena`; the bookshelf's own small plants are in the new bookshelf's model. Not `w4tulsi` (a Hindu household's holy basil, Amma's) |
| the water jug | NONE | — | no jug in the game | no fitting model: a new thing (45 credits), the coordinator's call; it is ORDER 1 of the room (§8.1, a press on the jug), so it is seen close |
| glasses and cups | `w3glass` only | assets/w3glass.glb (a glass of red soda with a straw, 0.15 m, 256 sheet) | episode 4 chapter 3, by the hermit's sofa | does NOT fit a glass of water on his altar or bedside (it is red soda with a straw). The kopi cups are in the new breakfast's model. Episode 3 chapter 4's teacups were built in code. A plain glass of water: a new thing, the coordinator's call |
| a Buddha image for his altar | `e4buddha` | assets/e4buddha.glb (Chad's own seated Buddha, "Yoga - Buddha" by T.Koeniger, Sketchfab CC-BY-4.0, 0.32 m; its credit row stands) | episode 4 chapter 1 | the plan's "a small Buddha image the game already has". `e4bucha` (the seated bronze in the earth-touching pose, 0.30 m, episode 4 chapter 2's shop altar) is the other; `buddhahd` (Phra Buddha Chinnarat, episode 3) is far too grand for a flat. Default `e4buddha`: Chad's own (v24.18: his models first) |
| a frame for his teacher's photograph | `w4framesmall` | assets/w4framesmall.glb (a thin silver standing frame, its picture area white) | episode 4 chapter 4: Amma's flat | stands on the altar; the chapter lays the photograph over its white. `w5frame` (a 0.68 m wall frame, chapter 5's walls) for a hung one |
| a bedside lamp | `w5tablelamp` | assets/w5tablelamp.glb (0.55 m) | episode 4 chapter 5: Mr Koh's living room | fits; 0.55 m is a tall bedside lamp (a scale where placed) |
| a bedside clock | NONE | — | the game's clocks are wall clocks (`w4clock`, `w5wallclock`, `w3hclock`) | no fitting model; §9.4's INSERT reads 11:58 and 3:00 on it, so it is seen close: a new thing (a small digital clock, its face the chapter's own painted numbers, 45 credits), the coordinator's call |
| the air-conditioner | NONE indoors | — | `w3aircon` is an OUTDOOR compressor on brackets (episode 4 chapter 3's stilt house); episode 3 chapter 5's bedroom unit was built in code | no fitting model for the wall unit over his bed (its blue light, §9.4): a new thing, the coordinator's call. `w3aircon` fits the balcony's ledge if one is wanted there |
| the fridge | `w4fridge` | assets/w4fridge.glb (a two-door white fridge, freezer on top, fruit magnets) | episode 4 chapter 4: Amma's kitchen | a 2000s HDB fridge with magnets in a new condominium's kitchen: it reads older than his flat. Fits Grace's kitchenette better than his |
| the kettle | NONE | — | `u5kettle` is a SOUND (chapter 5's) | no fitting model: a new thing, the coordinator's call |
| the balcony chairs | `w3pchair` | assets/w3pchair.glb (a plastic chair; white, the blue a tint) | episode 4 chapter 3's ground | a plastic chair on a condominium balcony: plain but true; there is no other outdoor chair |
| the laundry rack | `w4clothesrack` | assets/w4clothesrack.glb (a folding clothes rack with a shirt, a towel, a sarong) | episode 4 chapter 4's corridor (a neighbour's) | fits his balcony (the sarong reads as someone else's; a tint or keep) |
| his phone | `e4phone` | assets/e4phone.glb | episode 4 chapter 2: HIS phone (v25.5's remade one) | his own phone, the same man: fits. Her phone is made new (below) |

**Named, with no fitting model** (the coordinator's call; each 45 Meshy credits and one picture if made): the lighter,
the incense sticks, Grandmaster Pho's cloth bag, the small white plate, the water jug, a glass of water, the bedside
clock, the indoor air-conditioner, the kettle (and, from §5.4, the altar's vase of jasmine). The jug, the lighter and
the plate are pressed or seen close in play and the films (§8.1, §9.2).

## CP4.2 to CP4.4 · The NEW things (27 Nov 2026)

Each: its picture (refs.tsv; GPT Image 2.6 "sunburst" through ElevenLabs, 1280 x 720, one generation, 191 credits, looked
at full size: refs/<name>-1024.jpg is the record copy), Meshy image-to-3D at its highest (jobs-p1.json to jobs-p4.json:
meshy-latest, ultra geometry, 8k PBR, should_remesh; 40 credits each; the original in masters/v29.0/src/props/), then
`sh masters/v29.0/props/drive.sh <names>` (the room and the credits read before each), which runs prop.sh: Meshy's
remesh to TABLE.txt's count (5 credits), tools/prepmeshy.mjs (real metres on TABLE.txt's dimension, the base centre on
the origin, every triangle kept), photographed alone at 1100 px (front, side, back, three-quarter), each opened full size.
All eighteen pictures were made and all eighteen image-to-3D jobs ran ONCE; none failed; none was made twice.

| thing | key | image-to-3D job | remesh job | size m | tris | sheet | state, and what is wrong |
|---|---|---|---|---|---|---|---|
| keepsake | w51keepsake | 01a21b42-f6fc-76f7-bcf5-dde4ed975102 | 01a21b48-e447-74ea-acb7-5f7cf1ce6221 (12000) | 0.070* wide | 12,450 | 2048 | MADE. A folded cloth packet tied twice with a knotted cord, its ends frayed: reads as the thing. Its cloth came back a saturated red with pale worn folds where the picture was a faded rust-pink (shots/keepsake-q.jpg); a runtime darkening of its colour mends it at no credits |
| shoulderbag | w51bag | 01a21b42-fd2a-7379-9a62-27db0a1319e0 | 01a21b4d-d655-73c2-bb79-98f4a865cf61 (20000) | 0.360* wide | 20,421 | 2048 | MADE. Taupe-brown leather tote, zip open, the mouth showing its dark lining (the packet can be laid in it). The straps' edges and the zip's line are speckled and a little ragged close up (shots/shoulderbag-q.jpg); browner than the picture's taupe-grey |
| bottle | w51bottle | 01a21b43-0359-75bc-813b-fcdfb4f4e112 | 01a21b52-9270-743b-97cc-bbd26b43c4ac (8000) | 0.100* tall | 8,338 | 2048 | MADE, **FAULT**: the glass came back OPAQUE, a glossy grey-white like a ceramic jar (no water seen in it), with a few lines of invented faint print near its foot, and the cork's colour runs down over the neck (shots/bottle-q.jpg). As v28.0's Rak Yom found, Meshy does not make clear glass. Mend here at no credits: the body's material drawn as glass at runtime (transparent, a low opacity, the water a separate inner shape made in code is NOT allowed by v25.2, so the mend is the material alone; the print stays faint at 10 cm). Another job: 45 credits and very likely opaque again |
| threadreel (mend) | w51threadreel | (chapter 5's w5threadreel, no job) | — | 0.100 x 0.084 x 0.080 | 12,231 | 1024 | MADE at no credits (mend/threadmend.mjs): the 278 points of the strand that hung under the ball are laid out along the ground away from it, and the whole set down on its lowest point; the ball now sits 1.6 mm over the strand on the ground (shots/threadreel51-front.jpg, -side.jpg). The old file `w5threadreel` is untouched (measured by mend/measure.mjs before: the ball's foot 7.5 mm up, on the strand's tip) |

**(DONE since: all fifteen prepared by THINGS-2, below.) NOT YET PREPARED (STOPPED FOR ROOM, 27 Nov 2026 04:50).** `df -h /` fell to 366 to 419 MB free during the bottle's prep
(the rule: under 700 MB, stop and report). The cause is not these things alone: my eighteen originals are 1.1 GB, the
cast's sources 0.4 GB, and the scratchpad holds 7.1 GB, 1.2 GB of it ENGINE's build snapshot (scratchpad/e5c1/snap-engine)
and other helpers' and older work (b56 is Chad's and stays). Nothing was cleared by me. The fifteen below have their
image-to-3D done and their ORIGINAL downloaded (the source is safe; Meshy keeps each task three days, to about 30 Nov):
each needs only its remesh (5 credits) and prep. To finish once there is room (about 100 MB free at a time is used per
thing, then released):
`sh masters/v29.0/props/drive.sh coffeetable gracesofa rattanchair bookshelf laptop takeaway hissofa histable hischair hisbed altarcab breakfast pills keycard gracephone`

| thing | key (to be) | image-to-3D job | original |
|---|---|---|---|
| coffeetable | w51ctable | 01a21b43-0959-72ad-ab54-3a4efc19e1d4 | 68 MB |
| gracesofa | w51gsofa | 01a21b44-73ac-70f1-9061-ac9fc8a8a2f3 | 87 MB |
| rattanchair | w51rattan | 01a21b44-7a07-74cc-b862-2ea7cf0e74c9 | 137 MB |
| bookshelf | w51shelf | 01a21b44-8083-7717-9182-5b0edae69d24 | 76 MB |
| laptop | w51laptop | 01a21b44-8620-75e0-a432-cc04d11f9fb0 | 21 MB |
| takeaway | w51takeaway | 01a21b45-d9d9-755c-a4ee-72b9deebfa15 | 38 MB |
| hissofa | w51sofa | 01a21b45-df46-704b-b349-5b33020751e6 | 84 MB |
| histable | w51dintable | 01a21b45-e4d0-70ed-b2d4-6091311869c5 | 51 MB |
| hischair | w51dinchair | 01a21b45-e9a4-71ab-8c88-99c6bd8c3cf2 | 85 MB |
| hisbed | w51bed | 01a21b47-1060-74b8-9409-74228a6fdcc9 | 55 MB |
| altarcab | w51altarcab | 01a21b47-15e6-73bf-a07a-3c2ec4a5c2ce | 50 MB |
| breakfast | w51breakfast | 01a21b47-1b19-747e-a120-f4b27549e5a0 | 53 MB |
| pills | w51pills | 01a21b47-2072-74cf-b68e-e6feb140ffc4 | 54 MB |
| keycard | w51keycard | 01a21b47-2910-778b-a01e-476ccc9ccf97 | 48 MB |
| gracephone | w51phone | 01a21b47-2e7e-703a-9406-bbf3d4f3e7f6 | 46 MB |

## CP4.4 to CP4.6 · THINGS-2 (27 Nov 2026, later): the fifteen finished, two mends, the ritual set, the six of R6

**The fifteen waiting remeshes, ONCE each** (`drive.sh`, then from the laptop on `drive2.sh` in the coordinator's order of
need while Meshy was shared with Grace's and Marcus's new bodies; the tail started ahead with `meshy.py remeshstart` so the
jobs ran at Meshy together). None failed; none made twice. Each photographed alone at 1100 px and opened full size.

| thing | key | remesh job | state, and what is wrong |
|---|---|---|---|
| coffeetable | w51ctable | 01a21b72-48e6-774f-b3c7-6c7270d8e739 | MADE. Reads as the teak table with its shelf; more orange than the picture's dark honey |
| gracesofa | w51gsofa | 01a21b76-d5ca-74b2-8375-3dcab6d535f2 | MADE. Dusty-blue two-seater, clean |
| rattanchair | w51rattan | 01a21b7b-ac65-7613-98b4-0c35a38ba4dc | MADE. Clean, its cream cushion whole |
| bookshelf | w51shelf | 01a21b80-f034-73fb-b94a-1c0904b7364e | MADE. Books, pothos, succulent, box; the side boards' edges a little wavy |
| laptop | w51laptop | 01a21b85-a8b1-7004-a494-6e0d76c11744 | **FAULT**: its edges are torn (loose shards between lid and base, side view), and its silver came back a dark blotched blue-grey. Seen across Grace's room only. Another: 45 credits |
| takeaway | w51takeaway | 01a21b9b-b0f3-77cf-97a1-3963ae1cb5da | MADE. Two boxes, chopsticks in their sleeve; the knotted bag reads as white cloth |
| hissofa | w51sofa | 01a21b9b-b275-71b5-a976-a36d32220ea2 | MADE. Charcoal three-seater, clean |
| histable | w51dintable | 01a21b9b-b3fe-71fa-a1d8-ef4a1b40971a | MADE. Oak top, black legs, clean |
| hischair | w51dinchair | 01a21b9b-b5c1-75d2-8de5-27499596aa8d | MADE. Clean |
| hisbed | w51bed | 01a21b9b-b7bf-7067-8c5f-f533231792a8 | MADE. Clean, the duvet turned back |
| altarcab | w51altarcab | 01a21b8f-093c-765a-8bff-6510280851f7 | **FAULT**: the top edge of its back panel is torn into floating slivers, a dark smear painted on the back panel, the right side's foot ragged; the wood came red mahogany. Seen close (his altar): what stands on it covers part of the back panel. Another: 45 credits |
| breakfast | w51breakfast | 01a21b9a-0cc7-77c0-a109-c9ad4e64c3f3 | MADE. Bag, two cups, wrapped toast |
| pills | w51pills | 01a21b9b-b948-7631-a2b4-43c692e5b1d9 | MADE. Ten blisters, one pushed through; the foil reads dark |
| keycard | w51keycard | 01a21b9b-ad81-7156-b9a4-67e8ac2c456d | MADE. Grey card, ring, two brass keys |
| gracephone | w51phone | 01a21b9b-af17-744b-9df2-e0ecb016ffe7 | MADE. Pink case, black screen; a few tiny invented marks on its edge (unreadable) |

**The two mends, at no credits** (Chad's defaults, shots/keepsake-q.jpg and bottle-q.jpg):
- **w51keepsake**: the CLOTH repainted a faded pale cream, the CORD kept as Meshy painted it. Its one mesh is one connected
  piece (the cord is fused to the cloth) and its sheet's 503 charts mix the two, so the cord was found by its GEOMETRY:
  each point's normal spread in a 2.5 mm ball (a thin tube's normals turn all the way round inside it; the cloth's do not:
  mend/keep-spread.py), the hot regions that hold the cord picked by their photograph (shots/keepsake51-cordmask-q.jpg),
  grown face by face and STOPPED at the concave crease where the tube meets the cloth (keep-grow.py), the crease's ring
  taken in and big flat faces given back (keep-repaint.py), each texel then owned by its face in the sheet. PROVED by the
  two parts photographed apart (shots/keepsake51-split.jpg: the cord whole, the cloth whole with only the cord's footprint
  missing) and the whole (keepsake51-mended-q.jpg). Its sheet stays 2048; the file grew 3.5 to 4.4 MB (the sheet saved at
  q 95). The prepared file before the mend: src/props/prep-keepsake.glb.
- **w51bottle**: cut at 0.835 of its height (under the lip ring: the neck carries a white strip of glass paint all the way
  up, so no lower cut is clean: mend/bottle-cut.py): above, the cork and the lip ring keep the sheet untouched; below, the
  glass gets a material of its own named `glass` (mend/glass.mjs: no colour sheet, a faint cool tint, alpha 0.28, roughness
  0.06, not metal, single-sided, its normal sheet kept), and the glass's texels in the sheet are flattened to their own
  white (the faint print painted out). shots/bottle51-glass-q.jpg. No water is seen in it (the material alone, as asked:
  no inner shape made in code). **For the game**: a see-through material writes no depth (the game's own rule for glass,
  e4c1's mGlass): the chapter sets `depthWrite = false` on every material named `glass` in w51bottle, w51jug, w51glass
  (mend/shootglass.mjs photographs them that way).

**The ritual set** (R4: one picture, one job, cut apart): picture refs/ritualset.png (gpt-image-2.6-sunburst, generation
Z36lsHxFDpuSsGQkNKZv, 191 credits), looked at: the four apart, none touching, no print. Meshy image-to-3D
01a21b7a-d653-7417-b778-8f264a7f2427 (40), remesh 40,000 01a21b7e-a9c8-73b0-94c6-2b4e20bfa4d5 (5). The model came back as
SIX connected pieces: the lighter, the jug and the plate one each, and the tumbler as three (an outer shell 7,059
triangles, a torn inner sheet 15,413 and a torn ring at its foot 2,964: Meshy's try at the water). Each piece cut out by
its connected components with only its own points (mend/piece.mjs), then prepmeshy'd as its own model:
| key | size | tris | sheet | state |
|---|---|---|---|---|
| w51lighter | 0.081 h | 4,722 | 2048 | MADE. Red body; the hood came BLACK where the picture's is steel, with faint invented marks on it |
| w51jug | 0.20 h | 8,286 | 2048 | MADE, drawn as clear glass (mend/glass.mjs); one shell, so no water inside (shots/jug51-glass-q.jpg) |
| w51plate | 0.16 across | 2,406 | 1024 | MADE, MENDED at no credits: Meshy made it an oval (0.162 x 0.134) tipped 9.2 degrees; levelled on its own plane and made round (mend/plate.mjs; the plain white sheet cannot show the stretch). shots/plate51-levelled.jpg; one side of its rim sits a little higher |
| w51glass | 0.095 h | 7,059 | 1024 | **FAULT**: the outer shell alone (the torn inner pieces left out), drawn as clear glass; its own inner wall is torn, and through the glass that shows as grey patches with a line like a water level (shots/glass51-glass-q-FAULT.jpg). Tried at no credits and refused: its outermost skin alone, drawn from both sides and from one (mend/tumbler-outer.py; shots/glass51-outerskin-tried.jpg: worse, its faces overlap). Another: a picture of one tumbler (191 ElevenLabs) and a job (45 Meshy), likely the same; or the jug's glass alone serves at the bedside |

**The six of R6** (Chad's top-up, 27 Nov: the things the shots need that had been cut only for want of credits; keys named
by the coordinator). Each: one picture (gpt-image-2.6-sunburst through ElevenLabs, 191 credits; refs.tsv, PROMPTS.py),
looked at full size (all six true to the ask, none with print); Meshy image-to-3D (40) and its remesh (5), ONCE; prepped;
photographed at 1100 px and opened full size (shots/clock-aircon-phobag51-asmade.jpg, incense-kettle-jasmine51-asmade.jpg).
| thing | key | image-to-3D | remesh | size | tris | sheet | state |
|---|---|---|---|---|---|---|---|
| clock | w51clock | 01a21b8e-3927-712d-a969-4d3076ab65ef | 01a21b9b-bad1-7636-8456-50fc08ff0ea3 (8000) | 0.12 w | 7,148 | 2048 | MADE, MENDED at no credits: Meshy put the blank display on the model's BACK and invented a speaker grille, knobs and ports on its front (shots/clock51-front-side-back-asmade.jpg); turned 180 degrees so the blank black display faces +z like every other prop (mend/finish.mjs TURN, points and normals baked, the sheets untouched). The display is blank black: the chapter paints 11:58 and 3:00 on it |
| aircon | w51aircon | 01a21b8e-3e61-7052-834f-ffd4c37023c1 | 01a21b9b-bc7b-7525-a9fa-60ce921544d6 (12000) | 0.90 w | 10,909 | 1024 | MADE. White casing, its louvre and status window; clean |
| phobag | w51phobag | 01a21b8e-43c5-77e1-83ae-3bd07bc072f5 | 01a21b9b-be1a-77f0-bd8c-e83ff549b61a (16000) | 0.32 w | 16,592 | 2048 | MADE. Off-white cotton, flap, one strap standing up as a loop (for a shoulder the chapter hangs it, or a pose); clean |
| incense | w51incense | 01a21b8e-4a70-7760-8b55-9c9a6e7874a4 | 01a21b9b-bfac-7576-9ba9-26398726a58a (12000) | 0.24 h | 11,817 | 2048 | MADE, MENDED at no credits: Meshy stood FOUR sticks in a diamond where the picture has three; above the ash the four are separate, and the one at +z was taken out (mend/incense3.py), three left in a row. Its ash came white where the picture's is pale grey (shots/incense-clock-kettle51-mended.jpg) |
| kettle | w51kettle | 01a21b8e-4f5a-755b-8441-8e2816a2649b | 01a21b9b-c192-7035-9b9b-6e7511d52463 (12000) | 0.24 h | 11,947 | 1024 | MADE, MENDED at no credits: its steel came fully metal and drew near black (as v25.5's cars); the material's metal factor set to 0.8 (0.3 read as white paint, 0.6 near it: shots/kettle51-metal-06-08.jpg, 0.8 the right of the two), the sheets untouched. Its body carries a few invented scratches |
| jasmine | w51jasmine | 01a21b8e-54f8-702f-aa96-f3a20440a5e7 | 01a21b9b-c3ca-70ea-a032-82ad47f27d6a (20000) | 0.22 h | 20,718 | 2048 | MADE. White vase, white flowers, green leaves; clean |

**Reused, declared (R6)**: his own bag by the door, where the spool of white thread comes from at 3 AM ("Get the white
thread from your bag", already voiced) is `e4bag` (assets/e4bag.glb), his grey canvas messenger bag from episode 4
chapter 2 (where the player met it): the same man's bag, so it fits; no model made.

**Credits, THINGS-2 (27 Nov):** Meshy: the fifteen remeshes 75; the ritual set 45 (40 + 5); the six 270 (6 x 45);
390 in all, none failed, none twice; balance read 695 at the end (others spent beside). ElevenLabs: seven pictures, 7 x
191 = 1,337; balance read 30,406 left at the end.

## What it cost (27 Nov 2026)
| service | spent | balance |
|---|---|---|
| ElevenLabs (pictures) | 18 x 191 = 3,438 | (about 72,300 before) |
| Meshy | 18 x 40 (image-to-3D) + 3 x 5 (remesh) = 735 | 1,077 at the start, 193 after (the cast's spend beside it: about 149) |
The fifteen remeshes still owed: 75 credits. At 193 with the cast near its 150, the reserve (60 + what the cast has not
spent) leaves room for all fifteen.

## CP4.7 · THINGS-3 (R13, 27 Nov 2026): the altar cabinet and the eight reused things made NEW; three more for the films

Chad's R13: the altar cabinet (w51altarcab's torn back panel, smear and red wood) and the eight things the chapter reused
from earlier chapters made new for this chapter, "If the objects are simple enough, generate with code instead of
generating on meshy". So: every thing that is a few clean shapes was made IN CODE (Blender 5.2.3 as a Python module,
/home/user/bpyenv; never used to judge a picture), and only the plants (v24.20: no code-made plant) went to Meshy his way.
The coordinator added three small things the films need (the wrapped packet, the paper bag, the key dish): in code too.

HOW THE THINGS IN CODE ARE MADE (props/code/: lib.py the kit, one script per thing, make.sh the recipe of all of them):
each built in real metres from bevelled boxes, turned profiles, swept tubes and (the cushion's puff, the rack's washing)
Blender's CLOTH SIMULATION; every surface a procedural material (wood grain as rings round the board's axis with fibre
noise, woven cotton, terry loops, crackle glaze, brushed plastic, kraft fibres, enamel) BAKED by Cycles into one sheet set
(colour, roughness and metal, normal) over one UV layout: one material in the game (the frame's picture apart). Then
tools/prepmeshy.mjs at ratio 1 (nothing thinned; the size asserted, the base centre on the origin, meshopt), and
props/code/coplanar.mjs (R15, "check for all kinds of clipping"): no two of its parts' faces share a plane facing the same
way (FLICKER 0 in every one; the first builds had 108 such pairs in the cabinet and 114 in the chair, all moved apart by
millimetres), and its base on y 0. Photographed alone at 1100 px (shots-t3/), each opened full size; then in its place in
the chapter (the lab: phone 390 x 844 at two pixels a point) beside the model it replaces.
`sh masters/v29.0/props/code/make.sh <out> <name>...` makes any of them again from nothing (no credits).

| old key (where it stands) | new key | how | size (w x d x h m, its base on y 0) | tris | sheet | state |
|---|---|---|---|---|---|---|
| w51altarcab (his altar) | **w51altarcab2** | code: altarcab.py | 0.90 x 0.64 x 1.055 (the top flat at 1.00 over its whole depth; a low ledge at its back to 1.055; the knobs make the front 3 cm proud, so the body's back is at z -0.32) | 6,284 | 2048 | MADE. Dark walnut, no red; two drawers, two panelled doors, brass knobs. The grain is procedural: close up it reads a little regular (even lines) where Meshy's was photographic; nothing torn, no smear |
| w3candlesmall (her cloth, his altar) | **w51candle** | code: candle.py | 0.059 x 0.059 x 0.240 (the wick's tip at 0.24 as the old one, so the chapter's flame at +0.255 sits on it) | 2,876 | 1024 | MADE. Ivory wax, its top melted with one run down the side, a charred wick, a turned brass dish and cup |
| w5cushion (Pho's, his, her two) | **w51cushion** | code: cushion.py, inflated by cloth pressure | 0.50 x 0.50 x 0.119 | 6,912 | 1024 | MADE. Faded indigo cotton, thin cream stripes over the top, plain side bands, soft corners and creases from the simulation. Not red (the old one was: red is the spell's colour alone, plan 4.5) |
| w4framesmall (his teacher's photograph) | **w51frame** | code: frame.py | 0.18 x 0.113 x 0.227, PORTRAIT (the old was landscape 0.25 x 0.20) | 682 | 1024 | MADE. Teak moulding mitred at its corners, a brass slip, an easel strut. Its picture is a material of its own named `picture` (UV 0..1, u right, v up): the chapter lays the photograph on it |
| w5tablelamp (her bookshelf) | **w51lamp** | code: lamp.py | 0.34 x 0.34 x 0.55 | 9,868 | 1024 | MADE. Celadon crackle glaze on a turned walnut foot, brass collar, neck and harp, an oatmeal linen drum shade, a dark flex. Plainer than the old blue-and-white jar, which was Mr Koh's |
| w4fridge (her kitchenette) | **w51fridge** | code: fridge.py | 0.76 x 0.79 x 1.70 | 5,612 | 1024 | MADE. Off-white enamel a little yellowed, grip handles, hinge caps, a toe grille, a cream note and a beach postcard under four plain magnets (sage, navy, mustard; none red, no words) |
| w3pchair (his balcony; the coffee shop's stacks keep w3pchair) | **w51bchair** | code to a checked picture: balcchair.py (refs/balcchair.png) | 0.57 x 0.57 x 0.80 | 4,224 | 1024 | MADE. Charcoal aluminium frame, weathered grey teak slats, true to its picture |
| w4clothesrack (his balcony) | **w51rack** | code: rack.py, its washing draped by cloth simulation | 1.35 x 0.74 x 0.98 | about 30,000 | 1024 | MADE. White gull-wing rack, a sage towel and a pale blue pillowcase over its middle (the towel's drape is the simulation's; the pillowcase lies flat). A white hand towel on a wing crumpled into a ball between the rails in the simulation and was left out (27 Nov) |
| w4corrpots (her landing) | **w51snake** | Meshy his way | 0.36 x 0.37 x 0.60 (place it at its own size: the old was scaled 0.6) | 20,571 | 2048 | MADE. A snake plant in a weathered terracotta pot; clean |
| w3dracaena (her front room's corner) | **w51fig** | Meshy his way | 0.61 x 0.65 x 1.50 | 31,159 | 1024 | MADE. A fiddle-leaf fig in a cream ceramic pot; clean |
| w3dracaena (his balcony) | **w51palm** | Meshy his way | 0.98 x 0.84 x 1.20 | 36,743 | 1024 | MADE. An areca palm in a square charcoal planter; its leaflets a little clumped; clean. A second plant so her flat and his do not share one |
| (new, 9.3) | **w51wrapped** | code: wrapped.py | 0.086 x 0.075 x 0.032 (long side on x) | 24,400 | 1024 | MADE. White cotton folded as an envelope, its last flap on top, bound twice each way with white thread laid on its surface (a ray to the cloth for every point), a knot and two ends |
| (new, 9.9) | **w51paperbag** | code: paperbag.py | 0.16 x 0.12 x 0.238 (the grip: the folded roll along x at its top, y 0.22 to 0.238) | 11,712 | 1024 | MADE. Kraft paper, crumpled, its gussets creased, its mouth folded down twice into a crinkled roll, a faint grease bloom low on one face. Softer than real paper close up (few crisp creases) |
| (new, 9.4) | **w51keydish** | code: keydish.py | 0.16 x 0.16 x 0.045 (inside floor at 0.012) | 3,264 | 1024 | MADE. Speckled grey-blue stoneware, a paler rim, a bare buff foot |

The plants: GPT Image 2.6 sunburst through ElevenLabs (one each, looked at full size: refs/fiddlefig, snakeplant, arecapalm;
the chair's picture refs/balcchair was made for Meshy and then served as the code's reference instead, since a chair of
square tubes and slats is simple enough for code: R13), then Meshy image-to-3D at its highest ONCE each (the palm at
Meshy's standard geometry and no symmetry, as v28.0's tree taught: ultra geometry gave bare twigs), and its remesh once:
| thing | key | image-to-3D | remesh |
|---|---|---|---|
| fiddlefig | w51fig | 01a21dee-c7ed-737a-8828-0e41266503ad (40) | 01a21dfd-2dca-74c3-997b-b51bc45be8b4 (30000, 5) |
| snakeplant | w51snake | 01a21dee-cc05-74bb-90ea-9e34150a6113 (40) | 01a21e0a-b81f-73c6-8148-8bab77b65aec (20000, 5) |
| arecapalm | w51palm | 01a21dee-d015-7269-a6a2-484e4edfc435 (35) | 01a21e1c-d12d-727b-b30b-e3a61cdbc618 (40000, 5) |
Pictures' generation ids in refs.tsv (fiddlefig bBM9kXDq9DR8Lw3bVa7X, snakeplant HAomEVI1FzWDhkqpeKAw, arecapalm
YLu7KBaHluds9YvwnnbM, balcchair 6C1OaAsS1xAUsJjMehVL).

**Credits, THINGS-3:** Meshy 130 (642 before, 512 after, read). ElevenLabs 4 pictures x 191 = 764 (its balance could not be
read: the connector's usage call asks for permissions it lacks; the last reading was THINGS-2's 30,406, so about 29,600).
Nothing failed, nothing was made twice.

**In place, beside what each replaces** (tools/probes/e5c1lab.mjs, a phone 390 x 844 at two pixels a point, the same views
on a snapshot of the 27 Nov build and on a copy of it with each old key's file swapped for the new one: shots/
t3-inplace-<thing>-old-new.jpg, old on the left; each thing alone at 1100 px: shots/t3-<key>-q.jpg):
- **altar** (his flat at three): the old cabinet's top surface stood ~0.25 m BELOW the 1.00 m the chapter sets things at, so the
  Buddha, the frame, the candle, the glass, the bottle and the jasmine floated on its torn back panel; on the new one every
  thing rests on its flat top. KEPT (more real). The frame's picture is plain white until the chapter lays the photograph.
- **cushions** (her floor, stacked): KEPT, as real; flatter and less plush than the old red velvet (no piping), its stripes read
  as cloth; not red.
- **lamp** (her bookshelf, lit): KEPT, as real; its jar's outline shows faint flats on its curve (a turned profile of few points).
- **fridge** (her kitchenette): KEPT, as real; plainer than the old one's fruit magnets.
- **fig** (her front room's corner): KEPT, more real than the dracaena it replaces.
- **balcony chairs** and **rack** (his balcony at night): KEPT, as real. The palm at HX + 2.6 overlaps the new rack's right
  wing (and would the old's): PLAY moves one of them.
- the candle (her cloth): the view missed it; judged alone (shots/t3-w51candle-q.jpg) and on his altar above: KEPT.
- the snake plant (her landing): the view looked at a wall; judged alone: KEPT. The paper bag, the key dish and the wrapped
  packet are new (no old one): judged alone.
- the wrapped packet (its latest build): the walls' wrinkles a little regular, and one tiny dark speck by its front right
  corner; KEPT. The cushion and the wrapped packet are the heaviest small things (6,912 and 24,400 triangles).

**What the key swap in the places needs (PLAY, b_world.js):** w51altarcab -> w51altarcab2 (its top flat at 1.00, so
HIS.altar.top 1.0 holds; the knobs make its front 3 cm proud, the body's back now at z -0.32: move HIS.altar.x +0.015 so its
back stays off the wall; its collision box 0.9 x 0.64); w3candlesmall -> w51candle (same height, the flame's +0.255 holds);
w5cushion -> w51cushion (0.119 tall: cushionB's y 0.121 -> 0.119; also c_yfilm2.js's f2Clone('w5cushion') is FILMS-2's);
w4framesmall -> w51frame (PORTRAIT 0.18 x 0.227, 0.113 deep; its picture is the material named `picture`, UV 0..1, for the
teacher's photograph); w5tablelamp -> w51lamp (0.34 across where the old was 0.38: it sits on the shelf as before);
w4fridge -> w51fridge (same 0.76 x 1.70; same turn); w3pchair -> w51bchair for the two balcony chairs only (the stacks keep
w3pchair); w4clothesrack -> w51rack (its tint(0xd8d8d8) can go: the steel is painted white); w3dracaena -> w51fig in her
corner and -> w51palm on his balcony (move the palm off the rack's right wing: the rack reaches HX + 2.575 and the palm's
fronds 0.49 from its centre); w4corrpots -> w51snake (drop `s: 0.6`: it is made at its size, 0.60 tall). New things for the
films: w51wrapped (on the plate, its long side along x), w51paperbag (held by its folded roll at the top), w51keydish (on
his dining table, its floor at 0.012). The new keys are in props/keys.json; keys.py and build.py are the coordinator's.
Every one: FLICKER 0 and its base on y 0 (props/code/coplanar.mjs).

**30 Nov · w51paperbag made again at Meshy his way** (the coordinator: in the dawn film, on his teacher's open palms, the one
made in code read as a plain brown block: FILMS-2's b23/endA-*-104.30.png). Picture refs/paperbag (gpt-image-2.6-sunburst,
generation YFW0PhaiMrNCH1qFlaXf, 191 ElevenLabs), looked at full size: a crumpled kraft bag, its top rolled down twice, creased
gussets, plain (one faint grease spot). Meshy image-to-3D 01a22c95-2ba4-7763-a0b6-91be6603f50d (40), remesh 12,000
01a22c9b-c47f-72c4-8bc8-309c336b736b (5), once each; prepmeshy at ratio 1: 0.16 x 0.12 x 0.234 (the code one was 0.238: the
roll's grip is now y 0.21 to 0.234), base centre on the origin, 12,397 triangles, 2048 sheets, FLICKER 0. Photographed alone
beside the code one (shots/t3-w51paperbag-code-meshy.jpg, the code one on the left): real paper, its crumples, the rolled top's
folds and the gussets where the code one was smooth. KEPT under the SAME key (never live before). Faults: the grease spot is
painted on both wide faces. Meshy read 512 before, 467 after.

**30 Nov · w51altarcab2's top right edge** (FILMS-2: "ragged where the lens passes it in the barrier and in C"). Photographed in
its place at night on a phone (390 x 844 @2) from five places round that corner (close, from his circle on the floor, from
above, from its side, standing in the room: shots/t3-altarcab2-topright-*.jpg), each opened full size: the top board's edge,
its bevel, the side panel and the back ledge with its return are clean in every one, and the measure finds no faces sharing a
plane (props/code/coplanar.mjs: FLICKER 0). Not mended: nothing ragged is in the model as these views see it. The one thing
that shows is the top's satin gloss catching the window as pale streaks seen from the side. The lens of the barrier and of C
was not reproduced: FILMS-2's own picture of it is needed to say more. PLAY has its back 5 mm off the wall (HIS.altar.x +0.015).
