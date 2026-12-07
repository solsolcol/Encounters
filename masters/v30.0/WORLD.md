# v30.0 · episode 5 chapter 2 · THE PLACES (WORLD, M5): every number PLAY and FILMS take from them

The source is `masters/v30.0/parts/b_world.js`; this file writes its numbers out. Units metres, y up. A Mixamo body at a
turn of 0 faces +z; the lens at a yaw of 0 looks -z (yaw +90° looks -x). Every constant below is a name in build()'s scope
(b_world.js), so a later part reads it directly; they are also on the stage as `stage.plan.WORLD.place.<NAME>`, and the
handles as `stage.plan.WORLD` (doors, the table, the clock, the looks and lights).

## 0 · What b_world.js changes in the skeleton's data (said here, because the places decide it)

Set at file level before build() (b_world.js's top), so the head's DATA is complete when the chapter registers:
- `DATA.spawn` = x 0.6, z -0.85, rot -1.24: up from his chair, looking at Darren on the bench (the opening film leaves
  him in his chair across the table; play begins standing beside it).
- `DATA.shrine` / `ghostHome` = Darren's table, the one still down: x 1.5, z -1.45 (the engine's pile; the decision's anchor).
- `DATA.bounds` = { minX -2.6, maxX 302, minZ -6.6, maxZ 3.1 }: the café's floor (and Thailand's x, never walked).
- `DATA.assets` += the game's own models the places stand (`WORLD_REUSE`), each in `DATA.reuseInEpisode` with its reason:
  `w4angsana` (episode 4 chapter 4's shade tree: by the bus stop and along the far pavement; never seen in episode 5),
  `e4banana` (episode 4 chapter 1's, his Thailand: Grandmaster Pho's garden through his window). None of episodes 1 to 3.
- `WK` (b_world.js's top): the keys THINGS lands the café's things under. Made in code by THINGS (props/code): w52counter,
  w52till, w52table, w52bench, w52shelf, w52menu, w52clock, w52sign, w52hook, w52bin, w52busstop, w52cup, w52kopi, w52saucer,
  w52glass. Expected from Meshy after the top-up, under the keys this part names (one line in WK to change one):
  **w52espresso, w52chair, w52plant, w52jacket**. Each stands now at its place with an invisible stand-in for its
  collision; it is drawn the moment keys.py adds its file (v4.7). Nothing is a block figure or a block of colour.

## 1 · What I took from real places (web search, 4 Dec 2026; the plan's 3 A)

- A Singapore shophouse is long and narrow (taxed by its frontage), its ground floor tall, its upper floors standing over
  the five-foot way, a covered walk the full length of the row with a pier at each party wall (roots.gov.sg, URA's
  "Understanding the Shophouse"). Cafés in shophouse units keep the old party wall's brick bare, put a glass front in black
  steel on the five-foot way, and a long banquette down one wall (The Tuckshop, Staying for Coffee, Neptune: indesignlive,
  design-anthology). So: a 5 m unit, 9.5 m of café and a store behind, the brick wall bare, the glass front, the bench.
- The row is a LATE (Art Deco) row, not the pastel row of chapter 1: flat plastered faces in greys, creams and sand, a
  concrete ledge (an "eyebrow") over every window, a band of breeze blocks under a stepped parapet; the five-foot way of
  plain RED QUARRY TILES (chapter 1's was encaustic); the shops shut behind roller shutters and folding grilles, their
  boards generic words (HARDWARE, LAUNDRY, PRINTING, TRADING, TAILOR, TRAVEL: no real name, v9.3).
- Across the road a hawker centre: open-sided, a big two-tier roof of profiled sheet with a raised clerestory on round
  columns, the stalls along its back with their shutters down, fixed round tables with their stools, fluorescent tubes
  under the roof (off at night; on toward dawn for ending A) (Wikipedia "Hawker centre", roots.gov.sg).
- Back lanes were cut behind the rows for sanitation: narrow, concrete, a drain along them, the backs of the rows grimy,
  pipes and soil stacks down them, air-conditioners' outdoor units on brackets, steel back doors (Mothership, URA).
- The bus stop: LTA's standard shelter, grey steel, a back panel, a seat; the route panel blank here (THINGS' w52busstop).

## 2 · The café (the origin)

| name | value | what |
|---|---|---|
| `CAFE_IN` | x -2.5..2.5, z -6.5..3.0, ceil 3.6 | the café's floor (`stage.keepIn` is this box: behind the counter included) |
| the walls | -x: old brick, bare; +x: lime-washed, deep green to the dado (1.12) behind the bench; the partition (z -6.62..-6.5): white tiles 0.9..1.62 behind the back bar | |
| the ceiling | the upper floor's boards, painted, joists every 0.9 m across | |
| `DOOR_FRONT` | x 1.15..2.05, 2.25 high, in the glass front (z 3.0) | `WORLD.frontDoor(k)`: 0 shut (solid), 1 open OUT onto the five-foot way (hinge x 2.05); the CLOSED sign (`things.sign`, w52sign) hangs on its glass inside, CLOSED to the street |
| `STORE` | x -2.5..2.5, z -8.0..-6.62, ceil 3.0 | the store: a rack of cartons, a mop sink; seen only in ending C's film |
| `DOOR_STORE` | x 1.1..1.95 in the partition, 2.1 high | `WORLD.storeDoor(k)`: 0 shut (solid), 1 open into the store; dark green, a round vision window |
| `DOOR_BACK` | x 1.1..2.0 in the store's back wall (z -8.0..-8.2), 2.1 high | `WORLD.backDoor(k)`: 1 open out into the lane (a film's; never solid in play) |
| `COUNTER` | x -2.45..-0.05, z -4.875..-4.225 (customers' face at -4.225), top 1.05; centre (-1.25, -4.55) | w52counter, its face to +z |
| `TILL` | (-1.95, 1.05, -4.6), turned π | w52till on the counter, its screen to the staff (-z); its screen glows (look 'till': `things.tillGlow`; its `screen` material lit as it lands) |
| `SHELF` | brackets' foot (-2.4, 1.22, -4.6), turned π/2, its back on the -x wall | the owner's shelf (w52shelf) beside the till, over the counter's end: the amulet lies in its dish / hangs on its hook (THINGS prints DISH and HOOK in the model's frame: add them to this place). From the café floor it is reached at about (-2.2, -4.0) |
| espresso | (-1.2, 1.05, -4.62), turned π | w52espresso (Meshy's), its group heads to the staff |
| cake case | (-0.45, 1.05, -4.55), 0.62 x 0.46 x 0.42 | made here: steel plinth, glass, empty, its light off |
| `BACKBAR` | x -2.5..0.1, z -6.5..-5.9, top 0.9; sink at x -1.55 | made here: white cabinets, a brushed steel top, the basin 0.18 deep, a gooseneck tap |
| `TAP` | (-1.55, 1.18, -6.33) | the tap's spout: `things.tap` (an Object3D: c_play's SPOT.tap reads it). The player stands at (-1.55, -5.35) facing -z |
| the cups' shelf | x -2.4..-1.2, y 1.82, z -6.37 | six cups upside down (w52cup), five glasses (w52glass) |
| menu | (-0.55, 1.72 its base, -6.48) | w52menu on the partition over the back bar's end |
| `FRIDGE` | x 0.22..0.92, z -6.5..-5.82, 1.95 high | made here: an upright stainless chiller, a small blue light |
| hook, jacket | hook (2.25, 1.62, -6.455); jacket (2.25, 0.95, -6.48) | w52hook on the partition by the store's door; w52jacket (Meshy's) hung on it |
| `BENCH` | x 1.95..2.5 (the +x wall), z -2.35..-0.55, seat 0.45, centre z -1.45; **head z -2.15** (his head lying), foot -0.75 | w52bench, its back on the wall (turned -π/2) |
| `TABLE` | (1.5, -1.45), top 0.75, half-width 0.35 | Darren's table, the one still down (w52table) with two cups of kopi on saucers: `things.cupDarren` (local +0.2, +0.08: his, toward the bench) and `things.cupHis` (local -0.18, -0.1), each a group in the table's group (they move with it) |
| `TABLE.away` | (1.15, 0.45) | where the first order slides it: **`WORLD.tableAt(k)`** (0 before the bench, 1 slid clear toward the window; its cups, its pool and its collision with it). c_play's own `tableAt` moves it 0.9 along -x, onto his chair: use `WORLD.tableAt` |
| `HIS_CHAIR` | (0.88, -1.45), turned π/2 (faces +x, Darren), seat ~0.46 | his chair across the table (w52chair) |
| the other tables | window (-1.5, 2.25) chairs down; t3 (0.35, 2.25) chairs up; t4 (-1.8, 0.35) up; t5 (-1.8, -1.35) up; t6 (0.05, -0.15) its chair at (0.05, -0.8) | w52table; chairs up are w52chair turned over on the top, measured as they land |
| `WINDOW_SEAT` | (-1.5, 1.6), turned 0 (faces +z, the glass), seat ~0.46 | ending A: he sits at the window table looking across at the hawker centre |
| `CLOCK` | its base (2.48, 1.6, -2.3) on the +x wall over the bench's head end, its face's centre 1.75; turned -π/2 (face to -x) | w52clock; **`WORLD.clock('10:14')`** turns its hands (kept and laid on when the model lands) |
| the pendants | over the counter at x -2.0, -1.25, -0.5 (z -4.55), shades' rim 2.05: ON; over Darren's table at 2.1: ON; over the window, t3, t4, t5: off | black enamel domes, made here |
| plants | (-2.22, 2.72) by the glass; (2.3, -2.7) past the bench's head | w52plant (Meshy's) |

**Where he stands in each beat (`STATION`, b_world.js):**

| phase | `at` (his place at the phase's start) | Darren |
|---|---|---|
| `safe` | (0.6, -0.85), yaw -1.24 | sitting on the bench (2.255, -1.45), turned -π/2, y 0.45 (`DARREN_SIT`) |
| `tug` | (1.12, -2.05), yaw -1.48: by his head, kneel here (his eye about 1.1). From here a phone's frame holds his forehead (2.2, 0.62, -2.15) and the clock (2.48, 1.75, -2.3) together at pitch about 0 | lying on his side on the bench, centre (2.225, -1.45), y 0.45, his head at z -2.15 |
| `sit` | (0.6, -0.85), yaw -1.24 | sitting |
| `ask` | his chair (0.86, -1.45), yaw -π/2 | sitting |
| `open` | as `safe` | sitting |
| `thai` | (never walked) | Grandmaster Pho on his cushion (300, -0.8), turned 0 (faces +z), y 0.12 |

`ARRIVALS` (the walk test floods from each): the spawn, the tug of war's place, the tap (-1.55, -5.35), the window table
(-1.0, 1.3). `stage.keepIn` = `CAFE_IN` (named 'the café (behind the counter included)'); `stage.grounds` = [] (one ground).

## 3 · Outside (the café's pocket)

| name | value | what |
|---|---|---|
| ground heights | café and store 0; five-foot way `GY_WAY` -0.02; drain grating and kerb tops `GY_KERB` -0.30; road `GY_ROAD` -0.45; back lane `GY_LANE` -0.10; far pavement, bus stop -0.30; hawker floor -0.15 | `flatGround(x, z)` (stage.groundAt) answers each: a film gives its people and its lens their height from it |
| `STREET` | five-foot way z 3.06..5.0 (red quarry tiles, under the soffit at 3.5); drain z 5.0..5.45; kerb to 5.6; road z 5.6..12.4 (two lanes, a broken centre line, double yellow lines both sides); far pavement z 12.4..16.5 | the row x -39..23.4 of 5.2 m units (the café's x -2.6..2.6); upper floors to 7.1 and 10.5, parapet to 11.3 (its middle 11.8), the roof's ridge 13.7 |
| the row's shops | roller shutters or folding grilles over dark glass; boards on the façade at y 3.62..4.28 | the café's own board (z 5.26): COFFEE & BAKES and a cup, white on black |
| side street | x 23.4..31, road from z -16 to the main road | the row's gable at x 23.5 (its windows real) |
| `HAWKER` | x -21..21, z 16.5..33.5, floor -0.15, eaves 5.2, clerestory to 8.6 (+0.9) | columns 6.8 x 5.5; stalls along z 30.3..33.5 (shutters down, boards blank); 66 fixed tables with four stools; tubes under the roof: `WORLD.light('hawker', k)` (0 off at night, 1 on: the look FIRST turns them on) |
| the row opposite | x -62..-25 and 25..62, its face at z 16.5, 11.4 high | shops shut, windows real |
| far blocks | a twelve-storey slab x -42..42 at z 48..60 (behind the hawker centre); another x 36..72, z -42..-30 (past the bus stop) | corridors' bands, a few windows lit |
| street lamps | far pavement at x -30, -4, 22, 48 (z 13.0, their heads over the road at z 10.9); a sodium lamp at the junction (30.6, 5.2); one by the bus stop (41.5, 5.25) | made here: grey pole, curved arm, LED head; their pools on the road |
| trees | angsanas (w4angsana) at (33.5, -4.5), (45.5, -6.0) on the grass by the stop; (-32, 14), (31, 14), (56, 14) on the far pavement | |
| `BUS` | the shelter's centre (38.0, -0.30, 4.55), open to the road (+z); its seat about 0.42 over the pavement | w52busstop (THINGS); the pavement x 31..71, z 0..5.6, the grass behind |
| `LANE` | x -39..23.4, z -12.2..-8.2, floor -0.10; the drain's grating along z -11.9..-11.55 | both rows' backs: steel doors, barred windows, pipes, air-conditioners, meter boxes |
| `LANE.lamp` | (1.55, 2.55, -8.32) | ONE caged lamp over the café's back door (look 'lane'): its pool on the lane round the bin |
| bin | (0.35, -0.10, -8.65), turned π (its lid to the lane, its wheels to the wall) | w52bin under the lamp (ending C) |

## 4 · Thailand (x 300 + these numbers)

| name | value | what |
|---|---|---|
| `THAIRM` | x 298.2..301.8, z -1.8..1.8, ceil 2.6 | teak boards on the walls and floor, a teak ceiling on two beams |
| `CUSHION` | (300, -0.8), top 0.12 | his cushion (deep red, a gold band) on a reed mat 1.5 x 1.3 (c_cast's CUSHION_TOP 0.12 is this top) |
| `THAI.altar` | centre (300.62, -1.55) against the -z wall; tiers 0.62 and 0.98 | white lacquer, gold edging, a white cloth; two brass candlesticks lit at x ±0.3 (look 'thai'), a brass bowl, a small vase of white flowers on the top tier. NO figure (none guessed) |
| `THAI.window` | x 299.22..299.84, y 1.0..2.05 in the -z wall | behind his head to his right (the phone's left): teak bars, shutters folded open outside, the dark garden (banana plants, a fence at z -9, the night) |
| `THAI.lamp` | (299.28, 0.86, -0.62) | one warm lamp (brass, a paper shade) on a low teak table at his right hand: its glow and its warmth on the floor, the -x wall, the ceiling, the wall behind him |
| a triangle cushion | (299.65, -1.55) against the wall | |
| a low cabinet | +x wall, z 0..1.2 | |

The phone's eye: (300, 0.95, 0.4) looking at (300, 0.92, -0.8): on a phone the frame at the wall holds x 299.57..300.43:
the window's right half beside his head, the altar's left edge and a candle at the frame's right.

## 5 · The films' places (`FILMPLACE`: an eye and the point it looks at)

| name | eye | at | for |
|---|---|---|---|
| `outside` | (0.4, 1.15, 9.2) on the road | (1.2, 1.3, 3.0) | the opening: the café's last lights from across the road |
| `door` | (1.6, 1.53, 6.0) | (1.6, 1.45, 3.0) | the opening: the sign turned to CLOSED (`frontDoor`, the sign on the door's pivot) |
| `inside` | his chair (0.88, 1.2, -1.45) | Darren (2.25, 1.0, -1.45) | the opening's talk |
| `cups` | (1.05, 1.05, -1.2) | (1.7, 0.78, -1.37) | the cup rattling on its saucer |
| `floor` | (-0.45, 0.92, -3.95): on the floor, his back to the counter | (2.2, 0.55, -1.45) | the call |
| `tug` | (1.12, 1.1, -2.05) | (2.2, 0.62, -2.15) | kneeling by his head |
| `phone` | (300, 0.95, 0.4) | (300, 0.92, -0.8) | Thailand on the call |
| `tap` | (-1.55, 1.62, -5.35) | (-1.55, 1.0, -6.33) | the water |
| `till` | (-1.1, 1.62, -3.2) | (-2.4, 1.4, -4.6) | the till and the shelf beside it |
| `window` | (-1.5, 1.2, 1.6) | (-0.6, 1.6, 20) | ending A: first light over the hawker centre |
| `lane` | (2.9, 1.5, -10.9) | (0.4, 0.6, -8.65) | ending C: the bin under the one lamp |
| `backdoor` | (1.55, 1.6, -7.2) in the store | (0.6, 0.5, -9.0) | ending C: out of the back door |
| `bus` | (37.2, 1.32, 4.75) | (8, 1.0, 4.5) | ending D: at the stop, back down the road |
| `busOut` | (43, 1.05, 9.6) | (38, 1.0, 4.55) | ending D: the stop from across the road |
| `glass` | (-0.4, 1.58, 4.3) on the five-foot way | (-1.9, 0.35, -3.9) | ending D: back through the glass, Darren on the floor by the till |

## 6 · The looks (a_head.js's PRESETS) and the lights

The world follows the sky: when the scene's background is a preset's `bg`, its painted light is that look's. `WORLD.look(name)`
forces it; `WORLD.light(what, k)` sets one light (null gives it back):

| look | counter | seat | till | street | sodium | hawker | lane | thai |
|---|---|---|---|---|---|---|---|---|
| CAFE, STREET, LANE | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 |
| THAI | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| FIRST | 1 | 0.6 | 1 | 0.35 | 0.3 | 1 | 0.6 | 0 |

`counter` the three pendants over it, their pools, the fridge's light, the café's warmth on the five-foot way; `seat` the
pendant over Darren's table (its pool rides the table), its light on the bench and the wall; `street` the LED lamps and
their light through the glass on the café floor; `sodium` the junction's lamp; `hawker` the tubes; `lane` the lane's lamp;
`thai` his lamp and the altar's candles. Each place is drawn only while the lens can see it (the world's tick): Thailand
only from its pocket, the back lane only from the store, the lane or the side street.

## 7 · The phone's budget, measured

(section 7 is written from tools/probes/e5c2world.mjs's GL counts: see below)

Build 16 on a phone (390 x 844 at two pixels a point, the live snapshot; triangles and draws in the frame): through the door
504,000 and 132; through the glass 502,000 and 118; from the window seat 555,000 (first light) and 569,000 (night), 130;
the coffee shop's front from the road 718,000 and 142; the taxi stand 1.03 million and 258; ending D's out 962,000 and 192,
its run 1.18 million and 295, the bus stop 1.57 million and 349 (Sims Avenue's trees and blocks; the films, not play). Each
car 30,000 (the sedan's and the SUV's lighter files), each person 8,300 (their lighter files).

## 8 · Build 14 (R49, 6 Dec 2026): a real station, a Singapore street, people outside

- THE STATION is Aljunied, EW9 on the East West Line: a real elevated station of just this kind (an island platform under a
  segmented roof, half-height screen doors since 2011). Its board under the eave toward the road reads EW9 (the line's
  green), Aljunied, 阿裕尼, அல்ஜூனிட் (Wikipedia, landtransportguru, LTA's EW9 page, read 6 Dec 2026); no operator's or
  network's mark (v9.3). The road is Sims Avenue (its white-on-green plates at the side street's corner, x 22.75 z 5.52, and
  across the road by the hawker centre, x -12.6 z 12.85); the bus stop is Aft Aljunied Stn, 81011.
- THE SIGN SHEET (assets/w52signs.webp, 2048 x 1024, masters/v30.0/props/signs/make.py): every board in Chinese or Tamil drawn
  here with this machine's fonts (a phone's canvas may have none). Its layout (b_world.js SIGNCELL): the station's board
  (0,0)-(2048,224); the hawker centre's (0,224)-(2048,368); thirty boards of 512 x 80 from y 368, four a row: the café row's
  six (0-5), the row opposite's twelve (6-17), the twelve stalls (18-29). Made-up Hokkien names over their trades; no brand
  (the coffee shop is an eating house: "Kopitiam" is a chain's name), no telephone number.
- THE HOUSING BLOCKS (slab()): each to a roof storey over its last corridor (H + 2.7), its number painted there at both ends
  of its face and on its end walls (44 behind the hawker centre, 51 past the bus stop); every corridor's lights on, a white
  strip every 3.9 m behind the parapet; its ground floor an open void deck on pillars, its tubes on.
- THE PEOPLE OUTSIDE (b_world.js XROLES, extrasAt): four bodies of episode 4, each drawn from its lighter file (8,300
  triangles, a 1024 sheet), its Walking and Idle_3 read from its near file by bone name (that body never in the scene, its
  sheets let go at once), declared in reuseInEpisode. Mr Koh (red polo) walks the far pavement at z 15.25 toward +x; Mala
  (yellow kurta) at z 14.85 toward -x; Jun (white tee, the one body in shoes) from beyond the bus stop behind its shelter,
  over the side street's mouth on the kerb's line, up onto the five-foot way at z 4.1 (0.9 m off the café's glass) and on
  past the row's end; Ravi (navy polo) waits at the bus stop (x 39.4, z 4.95, looking up the road); four stand on the
  platform behind its screen doors (z 42.6, x -9 to 9.4); at first light (the hawker centre's tubes on) Mala at the drinks
  stall and Ravi at the chicken rice. Walkers walk on the spot (the library's takes already do), carried along their way at
  the pace their planted foot gives (1.24 to 1.35 m/s), their feet on flatGround eased over a stride. THEIR CLOCK: the
  trains' in play (c_play.js mrtTick), each film's own in its frame (c_yfilm.js xtraFilm: the opening's 24.8 puts Jun before
  the café's door as its first picture comes up; ending A's 1 Mr Koh past the hawker centre in the window's shot; ending D's
  47 Jun down the row as the door opens).

## 9 · Build 15 (R52, 6 Dec 2026): the real Aljunied

His R52: "Match the real aljunied, do your research , get photos, and do it properly and accurately". Every place below is
measured from the map (OpenStreetMap), two satellite pictures, the 2021 street map and forty photographs (docs/research/
V30.0-ALJUNIED.md, "R52"; the photographs on the working machine only, `masters/v30.0/ref/aljunied/`). §3's street, the
hawker centre, the row opposite and the two housing slabs of §8 are gone: none of them stands where the real station is.
- THE FRAME: the café is No. 84 Lorong 25A Geylang, the third unit from the station's side; x runs along the row (+x south to
  Sims Avenue), +z out of the door (west-north-west across the road); the row's front line is the real one's (12.4 degrees
  east of north); the café's front centre the game's (0, 3).
- THE ROW (b_world.js UNITS, ROWB): block A, Nos. 90 to 82 (x -18.2..7.8), three storeys under a flat roof, its real face:
  a cream ledge at each floor, a band of red brick tiles (mTileA), aluminium windows (three a floor), a hood over them and
  the louvred vents above (mLouvreA), cream pilasters, the parapet, an air-conditioner on most floors; its north end cut back
  toward the station (the real tip 2 to 4 m from the station's side). Nos. 88 and 90: THE COFFEE SHOP (KOPI: its white tiles,
  its tubes on (look `kopi`), its round tables and stools inside, a drinks stall at the back, red awnings, its board
  "HOCK SENG EATING HOUSE", a made-up name). The driveway to the back lane x 7.8..15.6 (the map's service road). Block B and
  the corner block x 15.6..97: two storeys under red clay tiles, their shutters and boards, No. 62 a minimart lit all night,
  the corner unit a food court facing both roads, its side along Sims Avenue back to the back lane's mouth.
- LORONG 25A: two lanes z 5.6..12.8 (a broken centre line), the far parking bays 12.8..15.2 (white lots, the taxi bay in
  yellow), double yellow lines at both kerbs, the far kerb and footpath to z 17.0; the turning area at the north end (TURN)
  under the station's side, its big white-hatched box (the photograph from the road's end); the taxi stand (TAXI 德士站)
  at x 18; three cars parked at the far kerb and two in the car park (e4sedanfar, declared); lamps along the far footpath.
- ACROSS THE ROAD (FIELD): the open grass field, its worn dirt paths where the map has them, the footpath along the station's
  foot, Lorong 25 and its footpath at the far side, the car park toward Sims Avenue, twelve angsanas (the clump to the
  south-west, a few along the paths), the church far off (four storeys, white), Aljunied Road's band at the far plane.
- ALJUNIED STATION (STN; its own group stnG turned onto its line: a along it, c across it, + north): its island platform's
  middle line from (-49.3, -22.0) to (4.5, 120.3), its middle STN.o (-23.8, 49.7); the concourse at the ground (a plain grey
  rendered wall to 2.9 m, a band of grey louvres in framed panels to 4.25, a pale band to 4.75, the platform's dark underside
  sloping out to the walkway's box; Exit A at a 52..60 on the south side: the opening 3.6 m deep, the concourse dim inside, a
  deep cream canopy along the face over six granite steps with yellow nosings and three handrails, the lit teal "EW9
  Aljunied" board under the canopy's front, the pylon light grey with its plain teal square and its name strip); the
  platform at 7.4 m, island 10.7 m (granite, the yellow line, the half-height screen doors with their green band, the blue
  light troughs with their strips and the station's boards hung under them, "Aljunied" over 阿裕尼 or அல்ஜூனிட்,
  alternating); the tracks at c ±7.0, rails at 6.35; the outer walkways out to the grey-blue box (its face at c ±12.3, 6.4 to
  7.75 m) with a steel railing (three rails, posts) between the knees; 25 cream ribs over 24 shells, each rib the thick lip
  of a shell (its middle line a squarish arch, |cos| and |sin| to the power 0.77, from its foot 8.0 m up, 12.8 m off the
  middle, to its crown at 16.2; 1.3 m wide narrowing to 1.0, 0.8 deep, drawn smooth along its length; bowed 2.5 m toward
  the east end in plan), each rising from a knee hanging below the walkway (4.75 to 8.35 m, out to 13.35, its foot cut
  back); each shell from its edge 10.9 m up over the top (weathered white metal above, cream below lit from the platform, the
  ribs' undersides lit too), a cream tube along each edge; a plant room in the arch at each end; the bicycle park with its
  teal roof at the Lorong 25A end (three bicycles, w4bicycle, declared); each track's single viaduct out of each end, drawing
  apart (0.06 m a metre past the ends).
- BEYOND THE STATION: a dark apron of ground under the far plane everywhere (below the roads' level, so it hides nothing);
  grass on the station's north side; the school there as the map has it (Geylang Methodist School's nine blocks, two to six
  storeys: pale walls, a corridor along each floor, a few of its lights on).
- THE TRAINS: the timetable unchanged (a train every 150 s each way), laid in the station's frame, each car on its track at
  its own place (trackC, trackSlope); the westbound train on the south track, the café's side. Their sounds (trainCues) from
  where the track is in the world.
- SIMS AVENUE (SIMS, simsG): one way, four lanes going east, its middle line through the junction (110.5, 7.9) along
  (-0.3634, -0.9317); its lanes, the double yellow lines, the bus stop's zigzag, the stop line and the crossing, traffic
  lights at the corners, pavements both sides, lamps both sides, angsanas along both pavements (ten: five on the south,
  three on the north between the junction and the stop and past it, two more on the south); along its south side blocks of
  two to six storeys; on its
  north side the corner block's side, the back lane's mouth (gated), the row facing Lorong 27. THE BUS STOP 81011 (BUS: 51 m
  east of the junction, 8 m off its middle line, its open front to the road): THINGS' shelter, its pole (81011, Aft Aljunied
  Stn), bollards banded orange.
- THE PEOPLE OUTSIDE (XWAYS, XROLES): Mr Koh from Sims Avenue past the bus stop, over Lorong 25A's mouth, up the far footpath
  and along the station's foot; Mala the other way down the far footpath; Jun along the five-foot way past the glass to the
  coffee shop and on to the station's footpath (his way starts 2 m further, so the opening's timing holds); Ravi at the bus
  stop; four on the platform (the station's frame, facing the café's side); at first light (look `dawn`) two walking to the
  first train (the station's foot; the field's worn path).
- THE FILMS: the opening's road shot as it was (the café's new face behind Darren); ending A's window (his eyes lift from
  the street and turn 22 degrees right to the station, where the first train slides in on the café's side); ending D's out
  (down Lorong 25A's five-foot way toward Sims Avenue, the lens in the way's middle at z 3.85, clear of its piers from 4.56),
  stop (on Sims Avenue's pavement past the shelter, looking back to the junction), run (up the five-foot way from x 32 to 6
  at z 3.9, the station at the street's end). Block A's south end and block B's north end leave the five-foot way open onto
  the driveway (their walls over it only from the soffit up).
- THE SKY stands where the lens is (worldSkyAt), in play and in a film: left at the origin, its 150 m dome was cut by the
  far plane once the lens was 10 m off it.
- THE SIGN SHEET (make.py, SIGNCELL): the station's entrance board (0,0)-(1024,200), its platform boards (1024,0)-(1536,224)
  and (1536,0)-(2048,224); boards 0..17 the row's shops, 12 the coffee shop, 18 the food court, 19 the taxi stand, 20 the
  pylon's strip.

## 10 · Build 16 (R53, 6 Dec 2026: "The outside still feels and looks very empty")
- THE TRAFFIC (b_world.js THE TRAFFIC), a pure function of the people's clock (extrasAt calls trafficAt): Lorong 25A's loop
  (TRAF_LOOP: its long runs cut into 6 m pieces, trafDense, then Catmull-Rom, a point every 0.5 m) in from Sims Avenue's kerb
  lane (o +4.95) from t -125, left into the northbound lane at z 11.0, round the turning area under the station with a 5.5 s
  stop by the station's footpath (16.0, 18.6), back down the southbound lane at z 7.4 and left onto Sims Avenue's kerb lane
  to t 190: five cars on one 96 s clock (77 s on the way), 19 s apart, 11.5 m/s on Sims Avenue, 8.5 on Lorong 25A, 5.5 at
  the junction's turns, 4.2 in the turning area (trafLoopV); Sims Avenue ONE WAY EAST as the real one is (SIMS_LANES: o -4.95,
  -1.65 and +1.65, t -125 to 190), eight cars, a period a lane (36, 33, 40 s), spaced by phase; every way's ends out of
  sight (t -125 is past the far plane from every lens that looks west; t 190 is behind the row and behind the bus stop's
  lens). The junction's lights green. The cars: e4sedanfar and e4suvfar (30,000
  triangles each), painted per car, lamps as glow points (white 1.5 m ahead, red 0.85 m behind), the white thrown on the road
  ahead (a 2.8 x 7.5 m pool). The nose at -z (episode 4 chapter 1's own laying).
- THE TAXIS: two sedans in the stand's bay (x 15.9 and 20.7, z 14.0), blue and white, each with a lit TAXI roof sign.
- THE PEOPLE ADDED (XROLES, all standing in their own Idle_3, all from the Wai Kru's crowd, episode 4 chapter 3, declared):
  the coffee shop's two hands in their white polos with orange trim (devg at the drinks stall (-14.2, -7.6), devb among the
  tables (-11.4, -4.1)), devh at the stall's counter (-13.4, -6.55), devd at its front (-11.7, 2.3, clear of the middle pier
  at x -13.0); devf by the station's footpath (-17.6, 23.3); deve and devc at the taxi stand (the bay's middle less 1.3 and
  2.4, the far footpath 1.2 and 0.9 out); deva on the platform (the station's frame, x 15.2). Barefoot bodies, every one
  12 m and more from any lens that sees it.
- THE THINGS: two motorbikes (e4moto, darkened) and two bins on the coffee shop's forecourt west of the block's cut end;
  one bin by the driveway (9.2, 4.4).
- THE SOUND: u52car as each Lorong 25A car passes the glass (trafficCues: 20 m short of the café northbound, 6 m short of it
  pulling out southbound), panned from where it is, 0.34 (0.2 under the tug of war).

## 11 · Build 17 (R54, 7 Dec 2026: "When i say empty i mean the streets and environments itself, not the people. The environment is still not fully built up with many empty space. And not properly lit")

- THE CITY ALL ROUND (b_world.js, after BEYOND THE STATION): the map's buildings round the station (OpenStreetMap, ODbL:
  masters/v30.0/osm/aljunied.osm, its contributors' names taken out; credited in the credits panel), read by
  masters/v30.0/osm/city.py into the game's frame and laid between the chapter's @@CITY markers by its `--paste`: each
  [middle x, z, length, depth, turn, height, kind, share, seed]. 169 blocks: 90 shophouses and small buildings, 18 housing
  blocks, 17 houses, 15 factories, 13 blocks of flats, 8 offices, 8 temples. A block whose far corner is past 150 m from the
  café (the lens draws to 160 m) is PULLED IN along its line from the café to 138..152 m (farther ones a little farther, so
  each stays behind a nearer one on its line), every size times the same share, its far corner never past 155 m: from the
  café each stands where it does and looks the size it does (160 of the 169). Left out: what the chapter builds (the café's
  row and the row behind it, the church, the school's blocks, Sims Avenue's south side, the row facing Lorong 27), shelters,
  tiny ones, and any that would stand in the station, its viaducts (19 m either side, to 205 m along), the church, the
  school or Sims Avenue (13 m either side). The parallax is right only from the café: from the bus stop a pulled block on
  the south side looks up to three times its real size, which reads as a nearer, smaller building.
- Its faces: unlit pictures (MeshBasic, the night's own colours, under the fog) laid in the block's REAL metres (a pulled
  one's windows smaller by its share), each picture a whole number of storeys and bays so it repeats with no seam, each
  face's start shifted by its seed: a housing block's corridor side (each floor's slab, its corridor's ceiling lit by a lamp
  a unit, the gates and kitchen windows behind, the parapet lit from above; toward the café), its windows' side (48 % of
  its units lit), its gable ends, its void deck under its tubes (its first 3 m), the lift's room on its roof; a shophouse's
  upper floors (each bay its own paint) over its ground floor (the five-foot way's columns and lamps, its boards in plain
  colours, a third of its shutters up and lit); flats; an office's glass (12 % lit); a factory (10 %, its security lamps); a
  temple (warm walls, its door lit, red lanterns); a car park's decks; a house. Each kind one material, one mesh: the 169 blocks
  are 2,726 triangles in 13 draws (counted from the list).
- THE CITY TO THE HORIZON: a band 30 m high (3 m under the ground to 27 m up) on a cylinder 157 m round the lens, moved with
  it every frame by the world's tick (as the engine moves the sky), so it is always behind everything drawn and hides where
  the far plane cuts the ground and the blocks past it; under no fog, its haze painted: far rows all round (4 to 13 m),
  eight estates of slabs and point blocks with their corridors' and windows' lights (7 to 17 m), slim towers with a red
  light to the south-west (the city's) and the north-east. One picture 4096 x 256 once round.
- THE SKY: CAFE and STREET warmed at the horizon (0.50 to 0.58 of the dome: '#4a3e54' and '#524458' at the horizon); the haze
  thinner (CAFE 0.0048, STREET 0.0058); the night's low cloud (eleven soft warm-grey patches 17 to 39 degrees up, 135 m out
  on the same ring, look `clouds`: on at night, off at first light).
- THE FIELD: the clump's seven trees grown (s 0.94 to 1.16: 13 to 16 m across) and five more among them; four along the
  station's foot; each group its own InstancedMesh, drawn only in view. The city's faint glow on its grass (look `clouds`).
- THE LIGHT: each street lamp's pool strong under it (9 m, 0.42) and wide (24 m, 0.13), a haze glow round its head; three car
  park lamps and two more on Lorong 25 (LAMPS); five park lamps along the station's foot every 30 m (4 m posts, warm
  lanterns, 11 m pools); the five-foot way's tubes on 74 % of the row's dark units (block A's two, block B's but the
  minimart's), their light on the way's floor, the shutters and the kerb; the station's light along its south side on the
  field; the church floodlit (a wash on its face toward the field) and its cross lit between its windows' columns.
- The looks' new keys: `city` (the city's pictures, 1.35 at first light) and `clouds` (0 at first light and in Thailand).
- The phone, build 17 (390 x 844 at two pixels a point): through the door 788,000 triangles and 184 draws (the trees: each
  angsana 27,700); through the glass 423,000; the window seat 521,000 (night) and 507,000 (first light); looking up through
  the door 802,000; the taxi stand 886,000 and 302.

