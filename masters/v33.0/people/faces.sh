#!/bin/sh
# v33.0 · THE FACES THAT MOVE (R69 to R74: "facial animations"; the night clerk's added 22 Dec 2026 from R103's checklist; THE EYES MADE AGAIN the same day, R128 to R135). A
# body's own mesh, nothing remodelled: its mouth and eyes made finer, the lips parted along their own line, a mouth behind them, eleven shapes (tools/face/facerig.py), each file
# written with every other byte of its body as it was.
#   sh masters/v33.0/people/faces.sh clerk        hands over to clerk.sh, which makes the whole of him since 23 Dec 2026 (R166: his paint at 2,048, his face by tools/face/newface.sh)
#   sh masters/v33.0/people/faces.sh cheryl       makes her full body, to lay on assets/p55cherylh.glb
#   sh masters/v33.0/people/faces.sh zavier       makes his full body, to lay on assets/p55zavh.glb, AND his far body, to lay on assets/p55zav.glb
# Each prints where its files are; his far body is LOOKED AT in the game (the scene lab, a snapshot with SWAP) before it is moved onto the game's (by mv of a copy, never written
# in place: a build's snapshots are hard links). A NEAR HEAD IS HALF MADE HERE (24 Dec 2026): masters/v34.0/faces/rig/heads.sh finishes it, and what that makes is what the game ships.
# THE STEPS: the body written plain (glbplain) · its arrays (readhead) · its face straight on, unlit (rface) · 478 points on that picture (lm.py, MediaPipe) · laid on the skin
# in metres (to3d: it prints the body's scale) · the painted lashes taken off the lids, in the sheet (lidpaint) · FOR ZAVIER the shade round the eyes taken out of the paint
# (delight: his skin over the eyes was painted at half the light of his cheek) · the shapes, the lids as paint (the two small sheets lidatlas.py makes) and FOR ZAVIER the
# band of the eyes lit as softly as hers (facerig, BANDFLAT) · packed (facepack.py, facepack.mjs) · FOR ZAVIER his shoes and belt (tools/shoes.mjs, tools/belttone.cjs) and
# his far body given the same paint and the same softened band (delight, bandsoft, glbset), so the two are alike where one gives way to the other.
# FOR ZAVIER, SINCE 23 Dec 2026 (R136, R138, R139: "can you make his eyes bigger vertically"; "Add eyelashes but make sure they look softened"; "a very faint thin dark shading
# only at the top and bottom of his eyes"; "Why are left and right eyes not the same size"): after the shade is out of his paint, BOTH OPEN EYES ARE BUILT TO ONE MEASURE, 1.8 mm
# TALLER (tools/face/eyetall.py, which says how and what was measured: the sheet, the plate under the new strip, the tool's points for the upper lid), and his lashes are many
# soft hairs that are seen at the game's distances (LASHN and its fellows in facerig.py). His far body is left as it is (its eye is five pixels wide where it is drawn).
# SINCE R140 AND R141, the same day ("I think his eyelid edge can have some shading just a little more"; "At the top of his eyes"): a soft shade along the upper lid's own edge,
# on the lid's skin (TALLLID 0.28 of its light at the edge, a third of that a millimetre above it, gone by two: eyetall.py says why there and not under the edge), the shade under the edge and the
# line of the lashes' roots each a step stronger (TALLSHADE 0.26 to 0.40, LASHLINE 1.3 to 1.4, LASHLA 0.9 to 0.95): TALLX and LASHX below.
# SINCE R142 TO R151, the same day (of his whole face in build 164's pictures: "The eyes dont look right it looks weird"; then step by step as each was shown: wider, "Go with
# the most", "And shade that even more", the lashes "slightly longer, cover more of his eye area ... all of it made softer", "a faint shape of a triangle due to the shading
# area" over his shut eyes, the corners by the nose "just a little more towards the nose", the upper curve "more almond like and eased over the entire curvature"): EACH OPEN EYE
# IS DRAWN OUT 2.3 mm AT ITS OUTER CORNER AND 2.1 AT ITS INNER (TALLWIDE, TALLWIDEIN: an eye painted 19.3 mm wide round a 12.3 mm iris read round once it was 8.4 high; 23.7 now),
# its upper edge one even arc from corner to corner (TALLALMOND), the shades as strong as he picked (TALLLID 0.70 over 1.8 mm, TALLSHADE 0.58 over 1.1, TALLLOW 0.32), the
# lashes a quarter longer, run out toward both corners, finer and paler to their ends (LASH, LASHSPAN, LASHTAPER, LASHFADE). TWO SHEETS ARE MADE: the one that ships, and the
# same WITHOUT the lid's shade (tex4-edge.png, EDGETEX): on that one the rig finds the eye's edge (a strong shade read as eye and stood the lashes too high) and from that one the
# closed lid is filled (filled from the shaded one it took the shade's dark: the triangle). The recipe prints what of the shade is left with the eye shut.
# SINCE R152, the same day ("Shade his brows more inwards towards his nose, but just by a little more"): EACH BROW'S END BY THE NOSE IS DRAWN 2.5 mm TOWARD THE NOSE from its own
# paint (BROWX: tools/face/browin.py, which measures where each brow ends first), on both sheets alike, after the eyes are made.
# What the eyes are and why: docs/research/V33.0-EYELIDS.md. Tools' homes on this machine: Blender's python /home/user/bpyenv, MediaPipe's /home/user/mpenv, node's /home/user/deps.
# WHAT IT STARTS FROM, in masters/v33.0/src/people/face-<who>/ (sources: not in git; on the sources branch): the body WITHOUT a face (cheryl and zavier: body.glb), and for zavier far-before.glb, his far body as it was before any of this. The arrays, the points and the sheet as
# generated (full.npz, lm3d.npy, tex.png) are made from the body if they are not there.
# (23 Dec 2026, R162 and the endings' pictures read full size: build 168) FOUR THINGS MORE.
#   FIX: small faults of a face's paint mended by measure (tools/face/facefix.py, which says how each is found): his nostrils, painted as skin in one and with a pale streak in the other; the
#     saw-toothed line where his neck meets the T-shirt; the smudge under her eyes and the two flecks past each outer corner. Before the face is rigged, so all that is made after reads it.
#   EYE: the eyes made as SHAPES (tools/face/eyeform.py): a ball in the opening, the lids lying over it, the corners set back, the lashes standing out of the lid: straight forward and back
#     only, so from in front the eye is as it was. The blink, the look and the raised lid are made on that (facerig.py, EYESHAPE). His far body's points follow (tools/face/eyefar.py).
#   The mouth is closed behind and its teeth fade into it (facerig.py, MOUTH2, on for all three faces).
#   The takes of the file as it ships now are kept (tools/face/takesfrom.mjs): a take added to it since its sources were kept here is not lost by making its face again.
set -e
cd "$(dirname "$0")/../../.."; ROOT=$(pwd); T=$ROOT/tools/face; MP=/home/user/mpenv/bin/python; BP=/home/user/bpyenv/bin/python; ND=/home/user/deps
DEL=0; FLAT=0; LOW=0; FAR=; TALL=; LASHX=; TALLX=; BROWX=; FIX=; EYE=; EYEOPT=; FARFIX=; GAP=; FARGAP=
case "$1" in
  clerk)  exec sh "$ROOT/masters/v33.0/people/clerk.sh";;
  cheryl) OUT=assets/p55cherylh.glb; SC=0.81; LASH=1; FLAT=0.75; LOW=1; LASHX="LASHN=2.1 LASHW=1.15 LASHA=0.60 LASHLINE=1.3 LASHLA=0.7 LASHENDS=0.04 LASHSPAN=0.03,1.03 LASHTAPER=0.7 LASHFADE=0.75"; FIX=corners,fan=0.35,under=0.80; EYE=1; EYEOPT=fwd=0.0024,back_out=0.0014,tu=0.0010,tl=0.0009,fold=1,lcap=0.0002,lslope=0.12;;
  zavier) OUT=assets/p55zavh.glb;    SC=0.87; LASH=0.9; DEL=1.0; FLAT=0.8; FAR=assets/p55zav.glb; TALL=1.8; LASHX="LASHN=2.6 LASHW=1.5 LASHA=0.58 LASHLINE=1.9 LASHLA=0.6 LASHENDS=0.04 LASHSPAN=0.03,1.05 LASHTAPER=0.75 LASHFADE=0.75"; TALLX="TALLLID=0.70 TALLLIDR=1.8 TALLSHADE=0.58 TALLREACH=1.1 TALLLOW=0.32 TALLWIDE=2.3 TALLWIDEIN=2.1 TALLALMOND=1 TALLALMPEAK=0.46 TALLALMQ=1.0"; BROWX="BROWIN=2.5"; FIX=nostrils,collar,fan; EYE=1; FARFIX=nostrils,collar,fan; GAP=; FARGAP="GAPMORE=2.0";;
  *) echo "who? (clerk, cheryl, zavier)"; exit 1;; esac
F=$ROOT/masters/v33.0/src/people/face-$1; mkdir -p "$F"; cp tools/glbplain.mjs "$T/facepack.mjs" "$T/glbset.mjs" "$T/takesfrom.mjs" "$ND/"
if [ -f "$F/body.glb" ]; then BODY=$F/body.glb; else BODY=$F/plain.glb; fi
[ -f "$BODY" ] || { echo "no body without a face in $F"; exit 1; }
if [ ! -f "$F/full.npz" ] || [ ! -f "$F/lm3d.npy" ] || [ ! -f "$F/tex.png" ]; then
  [ -f "$F/plain.glb" ] || (cd "$ND" && node glbplain.mjs "$BODY" "$F/plain.glb")
  python3 -I "$T/readhead.py" "$F/plain.glb" "$F/full.npz"
  $BP "$T/rface.py" "$F/plain.glb" "$F/front.png" front 1024 flat 0.30 > "$F/front.log" 2>&1
  $MP "$T/lm.py" "$F/front.png" "$F/lm.json" "$F/lm.png"
  python3 -I "$T/to3d.py" "$F/full.npz" "$F/plain.glb" "$F/lm.json" "$F/front.log" 1024 0.30 "$F/lm3d.npy"
  python3 - "$F" <<'PY'
import json, struct, sys, glob
from PIL import Image
F = sys.argv[1]; b = open(F + '/plain.glb', 'rb').read(); jl = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20 + jl]); B = b[20 + jl + 8:]
im = J['images'][0]; v = J['bufferViews'][im['bufferView']]; o = v.get('byteOffset', 0); open(F + '/tex0', 'wb').write(B[o:o + v['byteLength']]); Image.open(F + '/tex0').convert('RGB').save(F + '/tex.png')
PY
fi
$MP "$T/lidpaint.py" "$F/full.npz" "$F/lm3d.npy" "$F/tex.png" "$F/tex2.png" $SC
SHEET=$F/tex2.png
if [ "$DEL" != 0 ]; then $MP "$T/delight.py" "$F/full.npz" "$F/lm3d.npy" "$F/tex2.png" "$F/tex3.png" $SC $DEL "$F/delight"; SHEET=$F/tex3.png; fi
MESH=$F/full.npz; LMS=$F/lm3d.npy
EDGE=
if [ -n "$TALL" ]; then
  # (the same eye first WITHOUT the lid's own shade: the sheet facerig.py finds the eye's edge on, EDGETEX there; then as it ships)
  env $TALLX TALLLID=0 $MP "$T/eyetall.py" "$F/full.npz" "$F/lm3d.npy" "$SHEET" "$F/tex4-edge.png" "$F/lm3d-tall-edge.npy" "$F/full-tall-edge.npz" $SC $TALL > "$F/tall-edge.log" 2>&1; EDGE=$F/tex4-edge.png
  env $TALLX $MP "$T/eyetall.py" "$F/full.npz" "$F/lm3d.npy" "$SHEET" "$F/tex4.png" "$F/lm3d-tall.npy" "$F/full-tall.npz" $SC $TALL "$F/tall-"; SHEET=$F/tex4.png; MESH=$F/full-tall.npz; LMS=$F/lm3d-tall.npy
  # (R152) each brow's end by the nose drawn a little toward the nose, on both sheets alike (tools/face/browin.py says what is measured and how it goes)
  if [ -n "$BROWX" ]; then
    env $BROWX $MP "$T/browin.py" "$MESH" "$LMS" "$EDGE" "$F/tex5-edge.png" $SC > "$F/brow-edge.log" 2>&1; EDGE=$F/tex5-edge.png
    env $BROWX $MP "$T/browin.py" "$MESH" "$LMS" "$SHEET" "$F/tex5.png" $SC "$F/brow-"; SHEET=$F/tex5.png
  fi
fi
if [ -n "$FIX" ]; then $MP "$T/facefix.py" "$MESH" "$LMS" "$SHEET" "$F/tex6.png" $SC $FIX "$F/fix"; SHEET=$F/tex6.png; fi
# (R179, 24 Dec 2026: "I didnt ask for zavier's brows to be connected, i only asked for it to be slightly longer") plain skin between the two brows, each brow ending in its own hairs: tools/face/browgap.py, last of all that touches the paint there
# (Zavier's near body gets it from masters/v34.0/faces/rig/heads.sh, which comes after this and has done it since build 174: asked for in both it is laid twice, each brow 0.4 mm shorter than he saw. His far body gets it here.)
if [ -n "$GAP" ]; then env $GAP $MP "$T/browgap.py" "$MESH" "$LMS" "$SHEET" "$F/tex7.png" $SC "$F/gap-"; SHEET=$F/tex7.png; fi
env LASH=$LASH $LASHX BANDFLAT=$FLAT BANDLOW=$LOW EYESHAPE=${EYE:-0} EYEOPT=$EYEOPT EYEOUT=$F/eyes.npz EDGETEX=$EDGE LASHTEX=$SHEET LIDSHEET=$F/lids-paint.png LIDDATA=$F/lids-data.png LIDPREVIEW=$F/lids-flat.png $MP "$T/facerig.py" "$MESH" "$LMS" "$F/rig.npz" $SC "$F/tex.png"
rm -rf "$F/pack"; $MP "$T/facepack.py" "$F/rig.npz" "$F/pack"
(cd "$ND" && node facepack.mjs "$BODY" "$F/pack" "$SHEET" "$F/out.glb" "$F/lids-paint.png" "$F/lids-data.png")
if [ "$1" = zavier ]; then
  SOCK=0 TRIS=14000 node tools/shoes.mjs "$F/out.glb" assets/p54ryanh.glb "$F/shoed.glb" > "$F/shoes.log" 2>&1
  NODE_PATH=$ND/node_modules node tools/belttone.cjs "$F/shoed.glb" "$F/out.glb" > "$F/belt.log" 2>&1
fi
(cd "$ND" && node takesfrom.mjs "$F/out.glb" "$ROOT/$OUT" "$F/out-takes.glb") && mv "$F/out-takes.glb" "$F/out.glb"
echo "made $F/out.glb (the lids straight on, without light: $F/lids-flat.png): the first eleven movements only. THE GAME'S HEAD HAS SEVENTY-THREE, real teeth and a tongue: laid over $OUT as it is, this file takes the acting out of the finale and passes the face check. NEXT: cp $F/out.glb $F/eleven.glb && sh masters/v34.0/faces/rig/heads.sh $1        (FIT=1 before it if the SHAPE has changed, not only the paint)"
if [ -n "$FAR" ]; then
  [ -f "$F/far-before.glb" ] || { echo "no $F/far-before.glb (his far body as it was before any of this)"; exit 1; }
  mkdir -p "$F/far"; (cd "$ND" && node glbplain.mjs "$F/far-before.glb" "$F/far/plain.glb"); python3 -I "$T/readhead.py" "$F/far/plain.glb" "$F/far/full.npz" > /dev/null
  python3 - "$F/far" <<'PY'
import json, struct, sys
from PIL import Image
F = sys.argv[1]; b = open(F + '/plain.glb', 'rb').read(); jl = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20 + jl]); B = b[20 + jl + 8:]
im = J['images'][0]; v = J['bufferViews'][im['bufferView']]; o = v.get('byteOffset', 0); open(F + '/tex0', 'wb').write(B[o:o + v['byteLength']]); Image.open(F + '/tex0').convert('RGB').save(F + '/tex.png')
PY
  # (the near body's 478 points lie on the far body's skin: 1.8 mm from it at the eyes, 3.4 at the worst: measured 22 Dec 2026, so they serve both)
  $MP "$T/delight.py" "$F/far/full.npz" "$F/lm3d.npy" "$F/far/tex.png" "$F/far/tex-delit.png" $SC $DEL
  FSH=$F/far/tex-delit.png; FME=$F/far/full.npz; PLACES=
  if [ -n "$FARFIX" ]; then $MP "$T/facefix.py" "$FME" "$F/lm3d.npy" "$FSH" "$F/far/tex-fix.png" $SC $FARFIX "$F/far/fix"; FSH=$F/far/tex-fix.png; fi
  if [ -n "$EYE" ]; then $MP "$T/eyefar.py" "$FME" "$F/eyes.npz" $SC "$F/far/full-eye.npz" "$F/far/places.npy" "$EYEOPT"; FME=$F/far/full-eye.npz; PLACES=$F/far/places.npy; fi
  if [ -n "$FARGAP" ]; then env $FARGAP $MP "$T/browgap.py" "$FME" "$F/lm3d.npy" "$FSH" "$F/far/tex-gap.png" $SC "$F/far/gap-"; FSH=$F/far/tex-gap.png; fi
  $MP "$T/bandsoft.py" "$FME" "$F/lm3d.npy" $SC $FLAT "$F/far/nor.npy" "$FSH"
  (cd "$ND" && node glbset.mjs "$F/far-before.glb" "$F/far.glb" "$FSH" "$F/far/nor.npy" $PLACES && node takesfrom.mjs "$F/far.glb" "$ROOT/$FAR" "$F/far-takes.glb") && mv "$F/far-takes.glb" "$F/far.glb"
  echo "made $F/far.glb: look at it in the game beside the near one, then: cp $F/far.glb $F/new.glb && mv $F/new.glb $FAR"
fi
