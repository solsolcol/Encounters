#!/bin/sh
# newhead.sh <who> <the face recipe's work folder> <out .glb> [<fold>] · A NEW PERSON'S HEAD OF SIXTY-NINE MOVEMENTS, one command (R170: "How do you ensure this can be applied across the entire game"). First the face itself:
#   sh tools/face/newface.sh <key> <body .glb> --man|--woman --work <folder>      (its lids, lashes, lips and eyes, by the standard)
# then this, on what that left in its folder: the shared face laid on the head, every movement carried over, the folds, the lips that meet, real teeth and a tongue, written into the file in the place of the first eleven; and the
# face standard's own check (38 limits). Nothing is set by hand. `fold`: how deep this person's skin folds (0.9; a young woman 0.65; an old face over 1). The person is written down in FACERIG_DATA/who.json, where common.py finds them.
set -e; F=$(cd "$(dirname "$0")" && pwd); R=$(cd "$F/../../../.." && pwd); W=$1; IN=$(realpath "$2"); OUT=$3; FOLD=${4:-0.9}; P=${PY:-/home/user/mpenv/bin/python}; ND=${FACE_ND:-/home/user/deps}; D=${FACERIG_DATA:?the folder with ict/, dump/ and eyes/ (README.md)}; export FACERIG_DATA=$D
. "$IN/settings.sh"; G=$(ls "$IN"/*h.glb | head -1); LM=$IN/lm3d-tall.npy; [ -f "$LM" ] || LM=$IN/lm3d.npy; t=$(date +%s); say() { echo "$W: $1, $(( $(date +%s)-t )) s"; }
[ ! -f "$IN/worn.npz" ] || export WORN="$IN/worn.npz"      # (what is worn on the face, set aside by the recipe: tables.py holds the skin still where it is joined to it)
mkdir -p "$D/dump/$W" "$D/out"; cp "$R/tools/face/facedump.mjs" "$ND/"; (cd "$ND" && node facedump.mjs "$G" "$D/dump/$W") > "$D/log-$W.txt"; cp "$IN/eyes.npz" "$D/eyes/$W.npz"; cp "$LM" "$D/eyes/$W-lm.npy"
$P - "$D/who.json" "$W" "$SC" "$FOLD" <<'PY'
import json,os,sys
f,w,sc,fold=sys.argv[1:5]; J=json.load(open(f)) if os.path.exists(f) else {}; J[w]={'file':w,'sc':float(sc),'fold':float(fold)}; json.dump(J,open(f,'w'),indent=1)
PY
$P "$F/fit.py" "$W" >> "$D/log-$W.txt" 2>&1; say "the shared face laid on"; $P "$F/transfer.py" "$W" >> "$D/log-$W.txt" 2>&1; say "its own movements"
[ "$FOLD54" != 1 ] || [ ! -f "$IN/lipfold.npz" ] || export LIPFOLD="$IN/lipfold.npz"      # (FOLD54=1: lips folded one behind the other under a moustache taken apart, so that he can speak: tools/face/lipline.py, tables.py. NOT FINISHED, 25 Dec 2026: his mouth opens on his teeth, and tears at its corners. Without it his lips are the ones delivered and must not part: Ravi says nothing in episode 5 chapter 4)
if grep -q "let go whole" "$IN/shell.log" 2>/dev/null; then export SECOND=1; fi      # (whose maker left a second skin behind the first: tables.py)
$P "$F/tables.py" "$W" "$D/out/$W-tables.npz" >> "$D/log-$W.txt" 2>&1; say "folds, lids, lips, teeth"; node "$F/toglb.mjs" "$G" "$D/out/$W-tables.npz" "$OUT" >> "$D/log-$W.txt" 2>&1; say "written: $OUT"
CHK=$OUT; [ ! -f "$IN/bare-check.glb" ] || { CHK=$D/out/$W-bare.glb; node "$F/toglb.mjs" "$IN/bare-check.glb" "$D/out/$W-tables.npz" "$CHK" >> "$D/log-$W.txt" 2>&1; say "the same head without what is worn, for the check"; }
sh "$R/tools/face/facecheck" "$CHK" --no-pass | grep -v "^  ok" | tail -n 4; say "done"
