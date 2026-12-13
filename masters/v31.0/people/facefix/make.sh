#!/bin/sh
# R63 to R70 (Chad, 13 Dec 2026): Desmond's face. The generator fused THICK GLASSES into his face and painted them in his skin's
# colour, and printed a flat copy of his reference picture's thin frame onto his skin (a black stroke under each eye, a mark
# between the brows with lines from it, the arms' copies on his temples, marks at the frame's corners). His pick (R69, of three
# put to him): "Paint the frames dark". So: every printed mark taken off his skin, and the frame's own surface painted a dark
# charcoal; both bodies; nothing but the paint sheet changes in either file.
#   exp.mjs     each body's bind-pose points (metres), UVs, triangles and paint sheet (the skin's bind matrix applied)
#   layer2.py   the head seen orthographically from five sides (front, left, right, both three-quarters) at 0.2 mm a pixel; a
#               triangle with a surface facing that view 1.5 to 30 mm behind it is flagged (three-quarter views only for the
#               sides of the head: there the nose stands in front of the cheek); the nose under the bridge is never flagged;
#               each view's skin-only picture map and depth (the near body takes the full body's frames: layer2.py W m h-views.json)
#   thick.py    (Blender's Python: /home/user/bpyenv) each head triangle's THICKNESS, a ray from just inside it along its
#               inward normal: a rim, the bridge and the arms are under 6 mm; skin opens into the head; the ears are thicker
#   frame.py    the flagged triangles' one big connected piece (no growth: `frame.py W m 1000 0 0` -> frameK, for the bridge,
#               which is fused onto his nose and so not thin)
#   frame2.py   the FRAME: every head triangle thinner than 6 mm in the glasses' band, never the nostrils or the nose pads,
#               plus frameK's bridge between the lenses
#   clean2.py   polys2.json's regions in each view (the two cheek strokes, the mark between the brows and its lines, the
#               corners' hooks and marks, the arms' copies above and below each arm, the grey slivers beside the nose): the
#               pixels darker than the skin round each (or, `all`, every skin pixel of it) filled from that skin (a smooth fill
#               plus its grain), and ONLY the texels of skin triangles that are the near skin there repainted; gutters follow
#   paint.py    the frame's texels a dark charcoal (36,34,35) shaded by the old paint's own light and shade (16 levels), the
#               frame's gutters following
#   webp.mjs    encoded as tools/prepmonk.mjs encodes (sharp, webp 92)
#   patch.py    the new sheet into the GLB in place of the old (nothing else in the file touched); cmp.mjs: every accessor of
#               the new file identical to the old (shape, skin, takes)
# Run AFTER people.sh whenever his bodies are made again, from the repo root: sh masters/v31.0/people/facefix/make.sh
set -e
F=masters/v31.0/people/facefix; W=${W:-/tmp/facefix}; BPYPY=${BPYPY:-/home/user/bpyenv/bin/python}; mkdir -p $W
[ -e $F/node_modules ] || ln -s ${DEPS:-/home/user/deps/node_modules} $F/node_modules
for pair in h:p53desmondh n:p53desmond; do k=${pair%%:*}; m=${pair#*:}
  node $F/exp.mjs assets/$m.glb $W/$m > /dev/null
  if [ $k = h ]; then python3 -I $F/layer2.py $W $m; cp $W/$m-views.json $W/h-views.json; else python3 -I $F/layer2.py $W $m $W/h-views.json; fi
  (cd $F && $BPYPY thick.py $W $m)
  python3 -I $F/frame.py $W $m 300 0 0.0 && cp $W/$m-frameC.npy $W/$m-frameK.npy
  python3 -I $F/frame2.py $W $m 0.006
  python3 -I $F/clean2.py $W $m $F/polys2.json $W/$m-p0-tex.webp $W/$k
  python3 -I $F/paint.py $W $m $W/$k-tex-clean.png $W/$k-paint
  node $F/webp.mjs $W/$k-paint-tex-clean.png $W/$k-new.webp
  python3 -I $F/patch.py assets/$m.glb $W/$k-new.webp $W/$m.glb
  node $F/cmp.mjs assets/$m.glb $W/$m.glb
  # (a RENAME: a build's dist/ and its snapshots hard-link assets/; a cp onto it would rewrite theirs too)
  cp $W/$m.glb assets/.$m.new && mv -f assets/.$m.new assets/$m.glb
done
