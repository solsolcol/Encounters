#!/bin/sh
# v33.0 · THE NIGHT CLERK (the plan's 7; the tracker's CP3.4): a body the game already has, its clothes painted the hotel's
# uniform, every other byte of it as it was. e4devg, the young man the player has met twice as a face in a crowd (the Wai
# Kru, episode 4 chapter 3; the coffee shop's drinks stall, episode 5 chapter 2, 12 m and more from any lens), in his
# NEAR body (25,059 triangles, his paint at 1,024: the desk's shot is 1.75 m from him; his lighter file's 512 would be
# soft there): his white polo dark navy with a muted gold collar and cuffs, his white trousers charcoal, each fold, crease
# and shadow the generator painted kept (tools/recloth.py takes each new colour at the old texel's own brightness).
#   sh masters/v33.0/people/clerk.sh        writes assets/p55clerk.glb (via masters/v33.0/src/people/clerk/, git-ignored)
# THE CLOTH'S PLACE ON THE SHEET is found by the triangles, not the colour (tools/uvmask.mjs): everything but the hands,
# split at the polo's hem by its share of his height (0.491: 0.845 m of 1.72; the hem rides the hips' bone, the trouser
# hems the feet's, so bones cannot split them) and above it to his chin (0.865: his eyes' whites and teeth are above it).
# Inside, only white texels change (saturation under 0.22 wholly, none past 0.28: the generator painted the polo's edge
# texels a pale skin tone, 0.16 to 0.20), strong orange (saturation over 0.7: the chin's saturated skin in shadow is 0.5),
# the white-orange seam texels by how orange each was, and slivers of other paint along the cloth's edge (thin=2).
# Read full size (tools/probes/uvpass.mjs WHAT=body, the paint unlit, all seven views; the collar enlarged front and back):
# a few specks of one or two texels left at the collar's underside, far under a pixel at the desk.
set -e
cd "$(dirname "$0")/../../.."
D=masters/v33.0/src/people/clerk; mkdir -p $D
node tools/sheetio.mjs get assets/e4devg.glb $D/sheet.webp
node tools/uvmask.mjs assets/e4devg.glb $D/mask.pgm GROW=3 '!Hand@0.491,0.865' '!Hand@-1,0.491'
python3 -I tools/recloth.py $D/sheet.webp $D/mask.pgm $D/uniform.webp \
  --group 1 blend=#1f2a44,#a8843c white=#1f2a44 orange=#a8843c thin=2 --group 2 white=#2a2a2e thin=2
node tools/sheetio.mjs put assets/e4devg.glb $D/uniform.webp $D/p55clerk-new.glb
mv $D/p55clerk-new.glb assets/p55clerk.glb
ls -la assets/p55clerk.glb
