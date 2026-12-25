import json
H='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-sets/'
X={
('e2c5','the camp yard'):("Every wall one flat colour (cream, khaki, grey), the apron one grey sheet with no slab edge, orange boards for doors, dark holes for shutters, a store with empty shelves","Paint on plaster with roller grain, rain streaks under the ledges, a splash line of red earth at the foot, chipped post corners; slab joints with tar, tyre marks and an oil patch under the truck, the drain and its grating; panelled doors with kick plates and handles; blankets, mess tins and boxes on the shelves; conduit, a hose reel, notices"),
('e4c2','the shop'):("The counter's front and the cabinets' carcasses blank white, the walls blank cream, a floor of pale cloud, one grey ceiling","Laminate with edge strips, a kick plate, heel scuffs and a cable hole; wall paint with roller grain and the shade behind each frame; ceiling boards in their grid; floor tiles with joints worn grey before the counter. HIS OWN SHOP: every stock, banner, shelf and colour stays"),
('e5c1',"his own flat at dawn, the kitchen and the front door behind Grandmaster Pho"):("Grandmaster Pho sits before one flat cream wall, cupboard doors that are one sheet, a floor burnt out to white","Door gaps with their shade, handles, a tiled splashback with grout, a rail with ladles, a calendar, a socket; plaster grain in the raking first light; tile joints and a rug's edge on the floor"),
('e4c5',"the collector's shop"):("A white box: four blank walls, dark skirting, wood-look planks all alike","A dealer's upstairs room: plaster grain, a picture rail and hooks, trunking to a switch and a camera, light and shade in the corners, scuffs at chair height; planks each of its own tone, worn at the mat"),
('e4c4','the flat'):("Walls and ceiling one grey each, doors plain dark boards, large floor tiles without joints or wear","An old flat's skim coat: roller grain, hairline cracks over the doors, hand marks by the switches, oil shade over the kitchen's edge; ceiling with the lamp's ring of dust; doors with panels and a bolt; tiles with grey grout, a worn path to the kitchen"),
('e5c2','the cafe'):("The cream wall over the booth and the green panel under it are two flat fields behind every close picture of Darren; the screed one pale sheet","Lime plaster with trowel marks, a row of framed prints and a menu board, the panel's boards with gaps and a worn top rail, scuffs at shoe height; screed with trowel cloud, a hairline crack, darker where chairs drag; the shade under the bench"),
('e3c3','the amulet shop'):("White walls, white ceiling panels, white floor: a hole in the picture wherever he looks up or aside (82 % at the shelf)","Wall paint with grain, picture hooks and the shade behind the frames, a power trunk along the skirting, joss smoke's yellow over the altar; ceiling boards with stains round the air conditioner; tile joints. HIS stock and flags stay"),
('ch4','the flat at night'):("The lower wall's dark band is printed three times up every wall, so the flat reads as striped concrete; the ceiling one tone; the table a brown slab; terrazzo chips as big as fists","Painted plaster with one dado and one skirting, roller grain, a damp stain at the window head; table top with grain and rings; the terrazzo at its true size (chips 5 to 20 mm) with brass strips. Episode 1's feel is his reference: judged against itself only"),
('e3c5','his flat'):("Wall right of the window blank (53 %), side walls flat blue","Plaster grain, curtain shade, a socket and a cable to the lamp, a mark where a poster was; skirting with dust"),
('e4c3','the hall'):("The brown wall and the grey ceiling between his real things","His photographs rule here: the wall's own plaster and the ceiling's boards from them, nothing else"),
('e2c2','the cookhouse'):("White and green walls, a flat ceiling, pink table tops of one colour, floor tiles without joints or spills","Gloss paint to shoulder height with chips and hand marks, a ceiling of boards with fan hooks and grease; laminate tops with speckle, edge strip and ring marks; quarry tiles with grout, a wet patch by the tray racks, a floor trap"),
('ch5','the flat by day'):("As chapter 4's, in daylight: the stripes plainer still; teapot without spout or handle, cups of eight sides","As chapter 4; the teapot and cups round, with a spout, a handle and a glaze"),
('e2c4','the range'):("One flat brown bank, one sheet of sand, the sky one tone","Laterite with grass at its foot, sleepers with bolts and gaps, brass cases and boot marks at each bay, worn mats, a red flag's pole; the far bank darker"),
('e5c1',"his own flat by night"):("The wall by the sofa (29 to 50 %), balcony floor","Plaster grain in the city's light, socket, curtain shade, tile joints"),
('e4c1',"the ajahn's room"):("The green wall over and under its line (it has cracks and a dado already), the bench front","Smoke's dark over the altar, flaking at the foot where the damp rises, hand-worn line, nail holes; the bench front's boards with gaps"),
('e2c1','the bunk'):("The bunk's wall band printed twice, the ceiling flat, cupboard doors one sheet","One gloss dado with chips and boot marks, a ceiling of boards with a stain; louvred lockers with numbers and padlocks; floor tiles with polish swirls"),
('e5c3','room 304'):("Walls one tan sheet (69 % beside the door), ceiling one grey, the door's boards bricks of wood","A cheap hotel's wall: painted woodchip with a damp stain under the air conditioner, a rubbed patch over each bed head, a fire plan and a rate card behind the door, a key-card box; the door a flush door with a peephole, a chain and a number; tile joints darker by the bathroom"),
('e5c3','the lobby'):("The receptionist and Desmond speak before one khaki wall with nothing on it (65 %, the longest pictures of the chapter); lift front of blotched grey","A key board, a clock or two, a rate board, a calendar, a licence in a frame, plaster grain and a shade line under the ceiling; brushed steel with a frame, a call plate and hand marks"),
('e5c4',"his own flat and balcony, the next morning"):("The same flat as e5c1's (its walls copied), in full sun: two blank white walls and a plain door while they come to him (52 %), a pale floor sheet, the balcony's slab. His R53, of this very room: 'why is it so empty'","A man's flat of today: roller grain and the shade where walls, ceiling and floor meet; switches and the door's intercom beside it, sockets, a print over the sofa, the wall unit; the door with its frame, handle and hinges; floor tiles of 60 cm with their grout; curtains drawn aside at the glass; the balcony's drain and drip marks"),
('e3c4','the yin shop'):("Walls over the panelling flat ochre","Damp and soot, a lighter patch where a frame hung, trunking to the tubes"),
('e3c5','the amulet counter'):("Beige wall, white side wall, floor sheet","As e3c3's shop (the same shop)"),
('e4c5',"the devotee's flat"):("Ochre and grey walls behind every speaker (30 to 48 %)","Plaster grain, a cornice line, picture lamps' shade, sockets, scuffs behind the chairs; parquet joints"),
('e3c1',"the ajarn's room"):("Wall streaks all alike, dark board under it","One stain where it belongs, smoke over the masks, board joints and nails"),
('e3c3',"the medium's temple"):("Upper walls and the grey drum stands","Soot under the ceiling, joss-stick burns on the ledge, tile grout, posters' corners"),
('e3c1','the temple yard'):("The compound wall and the paving far off","Rain streaks under the coping, moss at the foot, leaf litter in the joints"),
('ch2','his bedroom'):("As chapter 4's: the wall band printed twice; the door one pink sheet; terrazzo too large","As chapter 4; the door with panels, a handle and a hook"),
('e4c5','the walkway'):("One long wall of flat pink (45 %) beside them all the way; a grey soffit","Textured paint with rain marks from the sill, unit numbers, letter flaps, a riser door, conduit and lamps with dust; scupper drains and joints in the floor"),
('e3c2','the hall'):("Little: columns and mats are dressed already","Leave; the floor's boards a little apart in tone"),
('e5c3','the corridors'):("Upper wall flat grey, skirting board one brown, ceiling panels alike; the right half of the door film is that wall","Grain, a scuffed dado with a loose strip, door numbers' shade, a fire hose box, a stained ceiling board, the failing tube's light alive on the wall"),
('ch3','under the tent'):("The car park's ground: grey slabs of colour","Tarmac with its stones, patches, oil by the lots, tyre marks, a drain cover, joss ash and red paper"),
('e5c2',"Pho's room"):("White cabinet with blank panels, planks all of one pattern","Panel mouldings and a drawer gap; planks of different tone and length, a knot here and there"),
('e5c4','the road at night'):("Little (8 %)","CITY's: verge, kerb and far side"),
('e5c3','the lift and its front'):("Lift doors and cabin walls of cloudy grey, no plate","Brushed lines one way, a plate with buttons, a certificate frame, scratches at trolley height, a rubber sill"),
('e5c1',"the lady's room in the evening"):("Cream wall behind the sofa","Plaster grain, the candle's pool, a dado's shade"),
('e2c2','the bunk by night'):("As e2c1's","As e2c1's"),
('e5c4','the hawker centre'):("Little (8 %)","Leave"),
('e5c2','the back lane'):("Dark flat walls, a sheet for a bin's lid","Brick under old paint, downpipes with brackets, vents with grease, wet joints, posters' remains, a bin with ribs, wheels and a dent"),
('e3c4','the antique shop'):("Little (14 %)","Leave; soot under the beams"),
('e3c4',"Han's shop"):("White walls, one white floor","As e3c3's shop"),
('e5c2','his home (the call)'):("One beige wall round his face (62 %)","Plaster grain, a door frame's edge, a light switch, the lamp's fall"),
('e4c3','the ground'):("Little","His photographs rule; leave"),
('ch1','void deck'):("Ceiling and pillars in one tone, floor dark","Paint bands on the pillars with chips, notices, a drain channel, stained soffit. Episode 1: judged against itself"),
('e4c1','the car'):("Little","Leave"),
('e4c5','the lift lobby'):("Dark slab walls, a card with a 3","A steel lift frame, call plate, tiles with grout, a notice board"),
('ch1','grass and the block by night'):("Grass one green field","Blade clumps, worn path, lamp's fall"),
('e3c2',"the hall's side wall"):("A large bare cream corner where he takes the book (52 %)","Lacquer line, a donor's board, a lamp bracket, smoke's shade"),
('e3c1','the stall'):("Brown counter board, wall behind","Plank joints, price cards, a cloth's fold"),
('e3c2','the temple by night'):("Compound wall and lawn","Coping streaks, grass edges"),
('e3c4','his desk'):("Two grey walls","As e3c5's flat"),
('ch4','the memory rooms'):("Black on purpose","Leave"),
('e3c4','the shophouse street'):("Little","CITY's"),
('e3c1','the door to him'):("ONE CREAM SHEET FILLS THE PICTURE (74 %) as he is asked to open a door: the worst single picture of episode 3","A teak door with panels, studs, a ring handle, a lintel cloth, worn at the hand"),
('e2c1','the ferry'):("White steel without a seam","Weld lines, rivets, rust at the bolts, worn bench edges, salt streaks"),
('e5c3','the hotel from the road'):("Rich already (13 %)","Leave: it is what the inside should match"),
('ch3','the open car park'):("Grey sheet to the horizon","As under the tent; lot numbers, kerbs, a covered walkway"),
('ch1','stair landing (opening)'):("Flat grey-green walls and floor with thin lines, blocks for shelves","Painted dado, tiles with grout, a letter box row, a riser cupboard"),
('e2c3','the truck'):("Canvas one tone","Seams, eyelets, rope ends, a wet patch"),
('e4c5','the fight hall'):("Meant dark; walls and floor plain","Tiles with grout, sports-court lines worn; leave what the fight's lights need"),
('ch2','the passage outside it'):("Dark wall with one frame; doors white sheets","As the bedroom"),
('e2c3','the forest by night'):("Little (2 %)","CITY's"),
('ch1','playground path (opening)'):("White path sheet, plain facades","Concrete with joints, chewing-gum spots, kerb; window frames' depth"),
('e4c1','his yard'):("Little (7 %)","Leave"),
('ch5','the store room'):("White blank boxes for shelves and a fridge in a bare corner (60 %)","A fridge with a door line, handle and magnets; shelves with tins; the wall as the flat's"),
('e3c4',"the monk's room"):("Walls of soft cloud","Wood joints, a donor's plate"),
('e5c2','the street'):("Dark shutters, pavement","CITY's"),
('e3c2',"his mother's flat at night (the opening)"):("A judge who did not know (25 Dec 2026): \"bare. Big plain brown walls with dark bands, nothing on them, no furniture except the altar; it does not look like a mother's lived-in home\"; no shadow where the altar cabinet meets the floor; two oranges, perfect balls sunk in each other; the candle a tube with a yellow ball; the telephone a flat black card; not one light on in the block opposite. (Its floor is mended, on the tip)","As chapter 4's walls; and what a mother's flat has: a sofa's arm and a side table with a cloth, family frames and a calendar on the wall, a clock, a curtain, a shoe rack at the door, a fan; the cabinet's foot shade; oranges with a dimple, a stalk and their own places in the bowl; a candle that has burnt, a wick and a flame's own shape; a telephone with an edge, a lens and a lit glass; a few warm windows across, a television's blue. (docs/V35.0-E3C2.md, section 5)"),
('e3c5','the temple trees'):("Little","Leave"),
('e2c1','the shower block'):("Tiles too clean, grout too even","Rust under the pipes, soap scum at the drain, a cracked tile, wet shine"),
('e3c3','the five-foot way'):("Little","CITY's"),
('e4c1','the shop'):("White room, white cabinets, one flat ceiling (MAIN's own picture); the same shop as e4c2","As e4c2's shop: one set of sheets for both"),
('e2c1','the parade square'):("Facade of one cream, tarmac with thin lines","As e2c5's walls and ground"),
('e2c3','the track at dusk'):("Ground picture stretched soft underfoot","CITY's: a second, finer sheet near the lens")}
R=json.load(open(H+'places.json')); miss=[r[1:3] for r in R if (r[1],r[2]) not in X]; assert not miss,miss
o=['''# v35.0 · THE SETS: how plain each place of the older chapters is, and what the real one has

Made 25 Dec 2026 by H-SETS (MAIN's ask, 07:25 UTC) from the films and play stills of all 24 as they stood live on 24 Dec (build 199, docs/V35.0-BEFORE.md), a desktop's frame. **How it is measured:** every film a picture a second and every still of play (six seconds each), each chapter's fifteen longest views taken place by place; PLAIN is the share of the picture that is lit and has nothing in it (blocks of 16 points of 1,280 across whose own detail is under 0.9 of 255 levels: no grain, no joint, no mark); WEIGHT is that share times the seconds it is looked at, and the table is sorted by it. For measure, the finale's own films by the same rule: her knock and the corridor 2 % (at worst 20 %)@@FIN@@. A sky counts as plain, so do the bars of a film; a place he walks in is looked at far longer than these stills say. Made again by `views.py` and `places.py` (scratch `ag/h-sets`; the sheets of views too).

**The law** (his R238 to R242): added, improved, never taken away; his stock, dressing and colours (each chapter's plan, section 0) stay; made in code, one small sheet a kind of wall laid at its true size; no new light; under 1 ms a picture at a mid phone's speed; judged before and after, phone and desktop, by somebody who does not know which is new.

**The order:** e5c4, e5c3, e5c2 (as the chapters are lifted), then the plainest: e2c5, e4c1 with e4c2 (one shop), e4c5's shop, e4c4's flat. ONE PLACE IN TWO CHAPTERS: his own flat is e5c1's (dawn and night) and e5c4's (the next morning), the same walls: counted together it is the plainest place of all (weight 153), so it is made once and laid in both.

| | chapter | place | seen | plain | at worst | weight | what is plain | what the real one has (to be added) | state |
|---|---|---|---|---|---|---|---|---|---|''']
for i,r in enumerate(R):
    a,b=X[(r[1],r[2])]; o.append('| %d | %s | %s | %d s | %d %% | %d %% | %d | %s | %s | |'%(i+1,r[1],r[2],r[3],round(r[4]),r[5],round(r[0]),a,b))
import sys; FIN=sys.argv[1] if len(sys.argv)>1 else ''; open('/home/user/Encounters/docs/V35.0-SETS.md','w',encoding='utf-8').write(('\n'.join(o)+'\n').replace('@@FIN@@',FIN)); print(len(R),'places written')
