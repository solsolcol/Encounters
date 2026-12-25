# CITY · EPISODE 5 CHAPTER 4'S ROAD AT NIGHT · how to go on (25 Dec 2026, 08:15 UTC; for somebody who knows nothing of it)

## What this is
The older chapters are lifted to the finale's level (docs/V35.0-ALL-CHAPTERS-PLAN.md: its section 0 is Chad's words, section 7 the lanes). This lane is CITY: STREETS, SKIES, WHAT STANDS FAR OFF, and the outdoor SETS that
stand near. Order: e5c4's road, e5c2's streets, e5c1, e4c5, e3c4, e2c4; then outdoor sets, the plainest first (e2c5's camp, ch1 to ch5, e2c1 to e2c4).
THE LAW: nothing is removed (R241, R242); it must clearly beat what stands, on a phone AND a desktop, before a judge who does not know which is new (R240), a tie keeps the old; his picks in docs/V35.0-SURVEY-E5-E4.md 1.3 are not touched (NO MORE SHRUBS: R107);
trees only real models, refined, never built in code; no light is added to the scene (v9.4); nothing new first drawn on screen; at most 2 ms a picture dearer at a mid phone's speed. Only the main session merges.

## The piece in hand: `e5c4-road.diff` (this folder; laid on 0b037a20; its chapter's sha1 406582e51da4; it assembles, its syntax is right; NOT BUILT, NOT CHECKED, NOT JUDGED)
A new part, masters/v32.0/parts/b_worldz_light.js, and hooks in b_world.js (lampK: `Lp.lit`) and b_xroad.js. The chapter file is GENERATED: `python3 -I masters/v32.0/assemble.py`.
| what | where | state |
|---|---|---|
| `lampLit(m, { k, dark })`: what the eight lamps throw on a thing, worked out at its corners, each lamp by its own dimming (the dead one dark, the stuttering one stutters) | grass tufts, rails, fence, hedge, bank, bushes, lamp posts | SEEN in the first cut: a clear gain |
| `leafy(m)`: the same trees, their green shards cut into small leaves by one painted sheet laid flat on every shard in the world's metres, light coming through; bark told from leaf by the paint's own green | every road tree in its three bodies, and THE TREE | SEEN: a clear gain; the sheet was too closed (0.88 covered, shards' edges showed from 12 m), now opened to about 0.6: NOT SEEN YET |
| `halo54`, `beam54`: a lamp's glow without an edge, a soft cone of light under it | LAMPS in b_xroad.js | the first cut showed far cards as pale boards (haze laid on an additive card's black ground): the light stands in the card's alpha now, the cone softer: NOT SEEN YET |
| `sheen54(mRoad)`: each lamp's long streak in the asphalt | the carriageway | NOT SEEN YET |
| `forest54`: the wall of forest up the bank (wallA) keeps its own faint picture and takes his torch and the lamps on leaves | b_xroad.js | NOT SEEN YET. Watch for its old fault: "a pattern of pale dots behind every trunk" |
| `leafEdge54`: leaves and slits of sky along every far crown line; `wShoots54`: shoots along the hedge's top and the bank's edge; far-body trees every 14.5 m before the far wall from s 124 on (it was drawn out into smooth humps with stepped sides) | b_xroad.js | seen from two places only |
NUMBERS TO TURN: `LAMPU.uLmc` (the lamps' colour and strength), `LEAFU.uLfS` (near scale, far scale, from, to in metres), `LEAFU.uLfG` (darkest, spread, lean, share of light through a leaf), k and dark at each `lampLit`, `o0` in beam54, uShk in sheen54.

## The exact next commands
```
cd <the repository>; git apply --3way <this folder>/e5c4-road.diff; python3 -I masters/v32.0/assemble.py; npm run build
V="f50:50:0:0:2,f75:75:0:0:2,f135:135:0:0:2,f200:200:0:0:2,f250:250:0:0:2,b45:45:0:180:2,b105:105:0:180:2,b165:165:0:180:2,b225:225:0:180:2,l60:60:0:-70:0,r90:90:1.5:45:2,h18:21:-3.4:-150:-14,h127:129:-3.4:-160:-14,h268:265:-3.4:-20:-14"
VIEWS="$V" OUT=/tmp/road-new ENC_DIST=dist sh tools/bslot.sh node tools/probes/e5c4road.mjs        (DESK=1 a desktop's; the same with a build without the patch, into /tmp/road-old)
python3 -I tools/farm/farm.py film e5c4 --patch <this folder>/e5c4-road.diff --by CITY             (all its films before and after, GitHub's machines: pairs/, and judge/ for a blind judge, judge-key.json not for him)
python3 -I tools/farm/farm.py check --patch <this folder>/e5c4-road.diff --by CITY                 (motion, every chapter, text, nothing gone)
python3 -I tools/farm/farm.py ask "frames" 'CH=e5c4 bash tools/farm/frames.sh time 4' --with <this folder>/e5c4-road.diff --by CITY      (what a picture costs at a mid phone's speed; the same without --with is the before)
python3 -I tools/farm/farm.py ask "first drawn" 'CH=e5c4 PHONE=1 COUNT=1 PRECAP=400000 CAP=900 OUT=$FARM_OUT node tools/probes/glstate.mjs && cat $FARM_OUT/summary.txt' --with <this folder>/e5c4-road.diff --by CITY      (must be 0; look first whether glstate.mjs takes CH)
```
A rented machine's quicker way, code run inside the chapter before a picture: lab/look54.mjs with lab/v1.json or v2.json (its head says how; CHFILE=<the assembled chapter>).

## Left, in this order
1. SEE THE SECOND CUT with the views above, each full size: pale boards gone? shards' edges gone from 12 m on? the streak right and not wet? the forest lit by the torch without dots? tufts not orange?
2. The violet holes in the ground at both ends of the drain (18, 127, 138, 268 m: views h18, h127, h268): the trench's end lets the scene's background through; close it with a face, nothing else.
3. The forest's bare straight edge at 46 m and its ends like boards at 263 to 283 m; docs/OPEN-ITEMS.md C21, 8 to 11.
4. Thin mist low over the road, one soft field, never puffs with an edge (R23 of episode 5 chapter 3) - only if 1 still looks empty.
5. The balcony's town picture on a phone ends in mid sky with a straight edge (ending C 80.6 s).
6. Weigh it. Before (build 245, a phone, the larger of the engine's two drawings): s 50 looking in 826,676 triangles and 191 calls, s 75 849,503 and 160, s 100 748,686 and 133; the first cut 923,968 and 216, 934,973 and 183, 827,872 and 153 (the new far trees). Too dear: `leafy` one-sided on the far bodies, the
   second look-up of the sheet left out near, fewer trees before the far wall.
7. The hand-in: `tools/net/allow/e5c4-<n>.json` for what is meant to change, and the commit's lines: `Chapters: e5c4 (the road at night: leaves that are leaves, the lamps' light on what stands in it, the far trees)`, `Films: intro, fence, turn, endA, endB, endC, endD`, `Gone, meant: nothing`.

## Learned, so nobody learns it again
- What was seen on build 245, worst first: crowns of flat shards 22 to 36 cm across (measured on the files at 12 m height); nothing but the ground lit by a lamp (tufts black in the pool, posts silver as by day); the glow a disc with an edge; far trees smooth humps; the bank a ruled line and a black void; the hedge a black
  board; the carriageway black. RIGHT AS THEY ARE: the sky, the footway, the pools, the bus stop, the hawker centre, THE TREE's trunk.
- The trees' trunk and leaves are ONE skin (82 to 90 of 100 faces in one piece), so they cannot be parted by shape; bark's green share of its paint is about 0.1, a leaf's 0.4 and more. The far bodies carry colour a corner, no picture and no normals (the hooks allow for that).
- The lamps stand at s 24, 56, 88, 118, 154, 190, 226, 262 (the sixth dead, the seventh stutters), heads at roadPos(s, 3.4), 6.76 m up.
- A part's name must sort after b_world.js (b_wlight.js came before it and used the road before it was made); a helper called `leaf` clashes with a copied one, and the assembler refuses it.
- An additive card needs its light in its ALPHA, or the haze makes it a pale board far off.

## No text here
pic/*.jpg, a*.jpg, b*.jpg, c1.jpg: pictures, made again by the commands above. Every model and sound is in the repository. The rented machines held only copies.
