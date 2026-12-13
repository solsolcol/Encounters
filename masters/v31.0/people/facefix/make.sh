#!/bin/sh
# R63 (Chad, 13 Dec 2026: "Also, desmond face has those black lines on his skin, is it possible to clean those uo cleanly?
# Without affecting anything else"). The generator painted a flat copy of his glasses onto his skin (a black stroke under
# each eye inside the lenses, a dark mark between the brows with thin lines from it): his reference picture's frame, landed
# where the 3D frame is not. This takes them off both of Desmond's bodies and changes nothing else:
#   exp.mjs   each body's bind-pose points (metres), UVs, triangles and paint sheet (the skin's bind matrix applied)
#   layer.py  the glasses are fused to the skin (one surface), so the frame is told by depth: a triangle with a
#             front-facing surface 1.5 to 30 mm behind it; then the face drawn from the front (0.2 mm a pixel), all and skin only
#   mask.py   in nine marked regions of that front picture (polys.json: the two cheek strokes, the mark between the brows and
#             its lower lines, the two faint upper lines; build 37: the hook and the small mark at each outer corner of the
#             frame, seen from the side), the pixels darker than the skin round each region
#   clean.py  the mask filled from the skin round it (a smooth fill plus the skin's grain from a stroke's width away), then
#             ONLY the texels of skin triangles that are the front skin at a masked place repainted from it; a gutter texel
#             whose nearest painted texel changed follows it; it fails nothing, it reports the texels changed
#   webp.mjs  the sheet encoded as tools/prepmonk.mjs encodes it (sharp, webp quality 92): the rest of the sheet re-encoded
#             differs from before by 0.66 of 255 on average (p99 6): no lossless bake of his sheet survived to encode once
#   patch.py  the new sheet put into the GLB in place of the old (the image is buffer 0's first piece; every later piece
#             moved by the same amount); nothing else in the file is touched
#   cmp.mjs   every accessor of the new file against the old: all identical (71 of the full body, 647 of the near one)
# Run AFTER people.sh whenever his bodies are made again (people.sh makes them with the strokes). From the repo root:
#   sh masters/v31.0/people/facefix/make.sh
set -e
F=masters/v31.0/people/facefix; W=${W:-/tmp/facefix}; mkdir -p $W
[ -e $F/node_modules ] || ln -s ${DEPS:-/home/user/deps/node_modules} $F/node_modules
for pair in h:p53desmondh n:p53desmond; do k=${pair%%:*}; m=${pair#*:}
  node $F/exp.mjs assets/$m.glb $W/$m > /dev/null
  python3 -I $F/layer.py $W $m
  python3 -I $F/mask.py $W $m $F/polys.json $W/$k
  python3 -I $F/clean.py $W $m $W/$k-mask.npy $W/$k
  node $F/webp.mjs $W/$k-tex-clean.png $W/$k-new.webp
  python3 -I $F/patch.py assets/$m.glb $W/$k-new.webp $W/$m.glb
  node $F/cmp.mjs assets/$m.glb $W/$m.glb
  # (a RENAME: a build's dist/ and its snapshots hard-link assets/; a cp onto it would rewrite theirs too)
  cp $W/$m.glb assets/.$m.new && mv -f assets/.$m.new assets/$m.glb
done
