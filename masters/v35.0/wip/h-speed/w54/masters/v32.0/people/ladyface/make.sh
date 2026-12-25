#!/bin/sh
# v32.0 · THE LADY IN RED'S FACE MENDED IN HER PAINT (the tracker's M4b.3; 14 Dec 2026). Run AFTER ghosts.sh whenever her
# file is made again, from the repo's root:   sh masters/v32.0/people/ladyface/make.sh
# THE FAULT (masters/v32.0/people/RECORD.md section 7): my prompt asked for "a few strands across one cheek"; the
# generator made thick raised strands PAINTED SKIN-WHITE with dark outlines down her right cheek, and on her left a
# hatched black-and-white patch beside the eye with black streaks under it. A second model is never made without his
# yes (v28.0), and his R37 says no more questions: so it is mended here, at no credits.
# THE MEND: on each side of her face the hair is brought in to one clean line (regions.json, drawn on the front view at
# 0.25 mm a pixel), and everything under each region down to 6 cm behind the nearest surface is repainted as her own
# hair: near black with fine strands running down. Only what was NOT hair already is repainted; two thin leftovers on
# her jaw are made skin from the skin round them. Her eyes, brows, nose and lips are in no region. Nothing but the
# sheet changes: every accessor of the file is proved identical (the last chapter's cmp.mjs).
#   views.py   her head from five sides, drawn from the file's own points and sheet, with the map of what each pixel shows
#   fill.py    the regions repainted on the sheet through those views
#   (exp.mjs, webp.mjs, patch.py, cmp.mjs: masters/v31.0/people/facefix, as written for Desmond's face)
set -e
L=masters/v32.0/people/ladyface; F=masters/v31.0/people/facefix; W=${W:-/tmp/ladyface}; mkdir -p $W
node $F/exp.mjs assets/p54gredlady.glb $W/m > /dev/null
python3 -I $L/views.py $W m
python3 -I $L/fill.py $W m $L/regions.json $W/sheet.png
python3 -I $L/views.py $W m $W/sheet.png
node $F/webp.mjs $W/sheet.png $W/sheet.webp
python3 -I $F/patch.py assets/p54gredlady.glb $W/sheet.webp $W/out.glb
node $F/cmp.mjs assets/p54gredlady.glb $W/out.glb
mv $W/out.glb assets/p54gredlady.glb
echo "LADY'S FACE DONE (before and after views in $W: m-v-*.png, m-a-*.png)"
