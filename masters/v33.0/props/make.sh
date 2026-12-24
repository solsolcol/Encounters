#!/bin/sh
# v33.0 · THE THINGS OF EPISODE 5 CHAPTER 5: every file this chapter's world is drawn from that was MADE here, and how.
# Run from the repo's root. Each step can be run again: it writes its file whole.
set -e
# ---- THE ROOMS' THINGS (18 Dec 2026; the tracker's CP4.2): a reference picture each (props/PROMPTS.txt; src/props/refs on
# the working machine, never committed), Meshy's image-to-3D at its best settings, each at the triangles it needs
# (props/jobs-room.json; 40 credits each), sized here to real metres, the lowest point on the floor, nothing simplified.
#   python3 -I masters/v33.0/people/meshy.py model masters/v33.0/props/jobs-room.json
SRC=masters/v33.0/src/people
node tools/prepmeshy.mjs $SRC/original-f55bed.glb assets/w55bed.glb 2.1 l 1 0 2048          # 2.10 long, 1.76 wide, 1.37 to the headboard's top
node tools/prepmeshy.mjs $SRC/original-f55chair.glb assets/w55chair.glb 0.84 h 1 0 2048     # 0.84 tall, 0.71 wide, 0.76 deep
node tools/prepmeshy.mjs $SRC/original-f55case.glb assets/w55case.glb 0.58 h 1 0 1024       # 0.58 on its wheels, 0.39 wide, 0.25 deep
node tools/prepmeshy.mjs $SRC/original-f55pack.glb assets/w55bag.glb 0.46 h 1 0 1024        # 0.46 tall, 0.33 wide, 0.31 deep
node tools/prepmeshy.mjs $SRC/original-f55slip.glb assets/w55slip.glb 0.30 l 1 0 1024       # the pair 0.30 long
node tools/prepmeshy.mjs $SRC/original-f55mbag.glb assets/w55mbag.glb 0.22 w 1 0 1024       # 0.22 long, 0.12 tall
# (the kettle's steel band came back a mirror with nothing to reflect: black in every picture; read as paint, a satin
#  floor and its base colour brought back toward the grey of its picture: PAINT=metal x0.2, roughness at least 0.35, d 0.25)
PAINT=0.2,0.35,0.25 node tools/prepmeshy.mjs $SRC/original-f55kettle.glb assets/w55kettle.glb 0.24 h 1 0 1024
# ---- THE CORRIDOR'S CART AND THE LOBBY'S PALM (18 Dec 2026; CP4.1, CP4.3): props/PROMPTS.txt 10 and 11, both passed full
# size; Meshy's image-to-3D (props/jobs-corridor.json: the cart 40,000, the palm 50,000; 40 credits each), photographed on
# their own from four sides (tools/shootmodel.mjs) before they were placed: the cart as its picture to the last bottle, the
# palm full from every side (no flat card).
#   python3 -I masters/v33.0/people/meshy.py model masters/v33.0/props/jobs-corridor.json
node tools/prepmeshy.mjs $SRC/original-f55cart.glb assets/w55trolley.glb 1.1 h 1 0 2048    # 1.24 long, 1.10 tall, 0.40 deep
node tools/prepmeshy.mjs $SRC/original-f55palm.glb assets/w55plant.glb 1.6 h 1 0 2048      # 1.60 tall, its fronds 0.97 across
# ---- THE STREET'S TAXI AND NOODLE CART, THE LOBBY'S SOFA (18 Dec 2026; CP4.3): props/PROMPTS.txt 14 to 16, each passed full
# size; Meshy's image-to-3D (props/jobs-street.json: the taxi 60,000, the cart and the sofa 40,000; 40 credits each),
# photographed on their own from four sides before they were placed: the taxi pink with its blank roof box (its nose to -x),
# the cart black steel with its pot, bowls, red stool, gas bottle and tied umbrella, the sofa's velvet and carved teak.
#   python3 -I masters/v33.0/people/meshy.py model masters/v33.0/props/jobs-street.json
node tools/prepmeshy.mjs $SRC/original-f55taxi.glb assets/w55taxi.glb 4.6 w 1 0 2048        # 4.60 long, 1.91 wide, 1.76 to the roof box
node tools/prepmeshy.mjs $SRC/original-f55foodcart.glb assets/w55foodcart.glb 1.85 h 1 0 2048  # 1.85 tall, 1.68 long, 0.84 deep
node tools/prepmeshy.mjs $SRC/original-f55sofa.glb assets/w55sofa.glb 2.05 w 1 0 2048       # 2.05 long, 1.09 to its crest, 0.78 deep
# THE TAXI'S GLASS (18 Dec 2026): Meshy painted its side windows and windscreen a pale grey (frosted panels at night, not
# glass): darkened where the taxi's own pictures show them (tools/probes/uvpass.mjs WHAT=body; tools/paintmend.py's
# `glass`: only the pale colourless texels under each box, to a night's dark glass with their own light and shade kept;
# props/taxi-glass.json the boxes), the sheet put back by tools/sheetio.mjs; photographed on its own after (tools/shootmodel.mjs)
#   WHAT=body node tools/probes/uvpass.mjs <dir> taxi=assets/w55taxi.glb
#   node tools/sheetio.mjs get assets/w55taxi.glb <dir>/taxi.jpg
#   WHAT=body python3 -I tools/paintmend.py <dir>/taxi.jpg <dir> taxi masters/v33.0/props/taxi-glass.json <dir>/taxi-m.jpg
#   node tools/sheetio.mjs put assets/w55taxi.glb <dir>/taxi-m.jpg assets/w55taxi.glb

# (R109, 22 Dec 2026: "the pause and stutter is still there") THE UNSEEN SHEETS SLIMMED: the props' bumps and roughness came at 2048 like their paint and cost a phone's graphics
# memory 43 MB a prop (the chapter 830 MB in all: pictures thrown out and sent again in the middle of the opening). The paint kept where it is seen close; the shapes untouched, byte for byte.
# (23 Dec 2026: made again from the same full files by tools/texfit.mjs, which averages a paint in linear light and a bump as a direction: against the full files, seen as near as the lens comes,
# the old tool (texslim.py) changed 1 to 43 pixels in 100 by more than 6 levels of 255, this one 0 to 19 (tools/probes/texsame.mjs); the palm's bumps at 1024 again: they were what was seen)
fit() { k=$1; shift; node tools/texfit.mjs ${FULL:-assets}/$k.glb /tmp/$k.fit.glb "$@" && mv /tmp/$k.fit.glb assets/$k.glb; }      # (FULL: a folder with the files as the lines above leave them)
for k in w55trolley w55taxi w55sofa w55chair w55bed; do fit $k c=2048 n=1024 mr=512; done
fit w55plant c=1024 n=1024 mr=256; fit w55foodcart c=1024 n=1024 mr=512
for k in w55slip w55mbag w55kettle w55case w55bag; do fit $k c=1024 n=512 mr=256; done
# (24 Dec 2026, R234) the same backpack WORN, assets/w55worn.glb: its own straps laid over his coat and bound to his bones, a recipe of its own: sh masters/v33.0/props/worn/make.sh <a scratch folder>. Made again whenever his body (p55zavh, p55zav) or w55bag changes shape

# ---- THE STREET FILLED, ITS FIRST WAVE (23 Dec 2026, R153: "The streets is still too empty looking"): props/PROMPTS.txt 18, the seven pictures to Meshy's image-to-3D
# (props/jobs-street2.json, jobs-street3.json), then Meshy's own lighter remesh, kept in $SRC as remeshed-f55<name>-<triangles>.glb (never the original thinned here).
# Each file holds two levels: NEAR, the remesh cut by the share below with its sheets at 1024 (tools/prepmeshy.mjs, ERR the cut's error bound), and FAR, a sloppy cut of the
# same vertices for while the thing is small on screen (tools/lodpair.mjs), so the far level costs one index list. Columns: the remesh, its triangles, the height in metres,
# the share kept, the asset, the far level's triangles.
W=${W:-/tmp/w55street}; mkdir -p $W
for a in "tuktuk 20000 1.85 0.5 w55tuk 1400" "bus 12000 3.2 0.67 w55bus 1600" "grill 16000 2.55 0.5 w55grill 1300" "fruit 16000 2.45 0.5 w55fruit 1300" \
         "cables 16000 4.0 0.56 w55wires 1500" "rubbish 8000 1.0 0.5 w55trash 700" "stand 14000 2.6 0.5 w55mstand 1200"; do
  set -- $a
  ERR=0.012 node tools/prepmeshy.mjs $SRC/remeshed-f55$1-$2.glb $W/near-$5.glb $3 h $4 0 1024
  node tools/lodpair.mjs $W/near-$5.glb assets/$5.glb $6 $5
done
# (R157, 23 Dec 2026: "do not cause sudden stutter, pauses or performance drops") THE SHEETS OF WHAT IS NEVER SEEN CLOSE, made the size they are seen at: every film stepped and each model's largest look
# measured on a phone and a big screen (tools/probes/texseen.mjs), then each file against its full one there (texsame.mjs: the same picture). 100 MB of a phone's graphics memory.
for k in w55shrine w55trash; do fit $k c=512 n=512 mr=512; done; for k in w55tuk w55mstand; do fit $k c=1024 n=512 mr=512; done
node tools/texfit.mjs assets/w52bin.glb assets/w55bin.glb c=512 n=512 mr=512; node tools/texfit.mjs assets/w52busstop.glb assets/w55busstop.glb c=1024 n=512 mr=512      # (episode 5 chapter 2's own, this street's copies)
# (the smallest set of sheets that still draws the same picture, each tried by texsame.mjs: the bus and the grill cart pass at none and keep theirs whole)
fit w55wires c=1024 n=1024 mr=256; fit w55fruit c=1024 n=1024 mr=512
# THE BREAKFAST TABLE'S THINGS are older chapters' own (three sheets of 1,024 each, 16 MB a saucer): this table's copies (their originals never touched)
own() { a=$1; b=$2; shift 2; node tools/texfit.mjs assets/$a.glb assets/$b.glb "$@"; }
own w52chair w55bistro c=1024 n=1024 mr=512; own w52napkin w55napkin c=512 n=512 mr=256; own e4phone w55handset c=1024 n=1024 mr=256
for q in "w51plate w55dish" "w52saucer w55saucer" "w52kopi w55kopi"; do own $q c=1024 n=512 mr=256; done
# THE TRAFFIC'S BODIES SEEN FROM THE ROOMS (R153, R137): the game's own far sedan and SUV (30,000 triangles each) cut to 898 and 893, their paint as vertex colours, no sheet
node tools/farbody.cjs assets/e4sedanfar.glb assets/w55carup.glb 900 0.08 --smooth
node tools/farbody.cjs assets/e4suvfar.glb assets/w55suvup.glb 900 0.08 --smooth
