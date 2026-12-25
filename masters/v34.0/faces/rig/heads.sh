#!/bin/sh
# heads.sh <cheryl|zavier|clerk> [<out folder>] · A HEAD OF FIFTY MOVEMENTS FOR THE GAME (R170, 24 Dec 2026), from the file with the first eleven (masters/v33.0/people/faces.sh, clerk.sh) in two steps and a check:
#   tables.py  the head laid against the shared face (ICT-FaceKit, MIT), its fifty movements, fourteen folds, the lids, the lips that meet, the lashes tied to the lid's own edge, real teeth, gums and a tongue (teeth.py)
#   toglb.mjs  all of it written into the file in the place of the eleven; the body, the paint, the bones and the takes are not touched
#   herspots.sh  Cheryl alone (tools/face, 25 Dec 2026): seven dirty spots of her paint made the skin round them, the lining behind her lips kept behind the skin, her two eyes looking the same way
#   facecheck  the face standard's 41 limits (tools/face): refused, nothing is installed
# FACERIG_DATA: where the shared face and each head's fit lie (run.sh makes them; masters/v34.0/faces/rig/README.md). The eleven-movement file is kept in masters/v33.0/src/people/face-<who>/eleven.glb; not there, it is taken out of
# git, from the last commit that shipped it (535c83ef). Cheryl's nostrils are darkened on the way (tools/face/facefix.py nostrils: her paint ran into them, one of the standard's two known faults until this) and the dirty shade beside her mouth's corners halved (mouth=0.5, R180);
# the skin between Zavier's brows is made plain (tools/face/browgap.py, R179: his two brows read as one).
set -e
cd "$(dirname "$0")/../../../.."; R=$(pwd); W=$1; MP=/home/user/mpenv/bin/python; ND=/home/user/deps; F=$R/masters/v33.0/src/people/face-$W; mkdir -p "$F"
case "$W" in cheryl) A=p55cherylh;; zavier) A=p55zavh;; clerk) A=p55clerk;; *) echo "who? (cheryl, zavier, clerk)"; exit 1;; esac
OUT=${2:-$F/fifty}; mkdir -p "$OUT"; G=$F/eleven.glb; [ -f "$G" ] || git show "535c83ef:assets/$A.glb" > "$G"
# (a file made on the way is made again when what it was made from is newer: a face made anew by faces.sh was silently not used while an old eleven-gap, -nose or -mouth stood beside it)
old() { [ ! -f "$1" ] || [ "$2" -nt "$1" ]; }
sheet() { mkdir -p "$OUT/dump"; cp tools/face/facedump.mjs tools/face/glbset.mjs "$ND/"; (cd "$ND" && node facedump.mjs "$1" "$OUT/dump"); $MP -c "import sys; from PIL import Image; Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2])" "$OUT/dump/sheet.img" "$2"; }
if [ "$W" = zavier ]; then N=$F/eleven-gap.glb; if old "$N" "$G"; then sheet "$G" "$OUT/gap-in.png"; $MP tools/face/browgap.py "$F/full-tall.npz" "$F/lm3d-tall.npy" "$OUT/gap-in.png" "$OUT/gap-out.png" 0.87; (cd "$ND" && node glbset.mjs "$G" "$N" "$OUT/gap-out.png" -); fi; G=$N; fi
if [ "$W" = cheryl ]; then N=$F/eleven-nose.glb; if old "$N" "$G"; then cp tools/face/facedump.mjs tools/face/glbset.mjs "$ND/"; mkdir -p "$OUT/dump"; (cd "$ND" && node facedump.mjs "$G" "$OUT/dump"); $MP -c "import sys; from PIL import Image; Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2])" "$OUT/dump/sheet.img" "$OUT/nose-in.png"
  FIXCAP=0.10 $MP tools/face/facefix.py "$F/full.npz" "$F/lm3d.npy" "$OUT/nose-in.png" "$OUT/nose-out.png" 0.81 nostrils; (cd "$ND" && node glbset.mjs "$G" "$N" "$OUT/nose-out.png" -); fi; G=$N
  N=$F/eleven-mouth.glb; if old "$N" "$G"; then sheet "$G" "$OUT/mouth-in.png"; $MP tools/face/facefix.py "$F/full.npz" "$F/lm3d.npy" "$OUT/mouth-in.png" "$OUT/mouth-out.png" 0.81 mouth=0.5; (cd "$ND" && node glbset.mjs "$G" "$N" "$OUT/mouth-out.png" -); fi; G=$N; fi
# FIT=1: the head's own SHAPE has changed since it was last fitted (other numbers in faces.sh, clerk.sh): the file taken apart again, its eyes' lines from that recipe, the shared face laid on it anew. Forgotten, toglb.mjs stops: its points are not the tables'
if [ -n "$FIT" ]; then D=${FACERIG_DATA:?the folder with ict/, dump/ and eyes/ (README.md)}; mkdir -p "$D/dump/$A" "$D/eyes"; cp tools/face/facedump.mjs "$ND/"; (cd "$ND" && node facedump.mjs "$F/eleven.glb" "$D/dump/$A") > "$OUT/fit.log"; [ ! -f "$F/eyes.npz" ] || cp "$F/eyes.npz" "$D/eyes/$W.npz"; $MP masters/v34.0/faces/rig/fit.py "$W" >> "$OUT/fit.log" 2>&1; $MP masters/v34.0/faces/rig/transfer.py "$W" >> "$OUT/fit.log" 2>&1; fi
$MP masters/v34.0/faces/rig/tables.py "$W" "$OUT/$W.npz"
node masters/v34.0/faces/rig/toglb.mjs "$G" "$OUT/$W.npz" "$OUT/$A.glb"
[ "$W" != cheryl ] || { sh tools/face/herspots.sh "$OUT/spots" "$OUT/$A.glb" > "$OUT/spots.log" 2>&1; cp "$OUT/spots/$A.glb" "$OUT/$A.new"; mv "$OUT/$A.new" "$OUT/$A.glb"; }
sh tools/face/facecheck "$OUT/$A.glb" --no-pass | tail -n 1
echo "made: $OUT/$A.glb   (into the game: cp it to assets/$A.new, mv it over assets/$A.glb, then sh tools/face/facecheck assets/$A.glb, which writes its pass)"
