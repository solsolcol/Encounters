#!/bin/sh
# newhead.sh <who> <the face recipe's work folder> <out .glb> [<fold>] · A NEW PERSON'S HEAD OF SIXTY-NINE MOVEMENTS, one command (R170: "How do you ensure this can be applied across the entire game"). First the face itself:
#   sh tools/face/newface.sh <key> <body .glb> --man|--woman --work <folder>      (its lids, lashes, lips and eyes, by the standard)
# then this, on what that left in its folder: the shared face laid on the head, every movement carried over, the folds, the lips that meet, real teeth and a tongue, written into the file in the place of the first eleven; and the
# face standard's own check (38 limits). Nothing is set by hand. `fold`: how deep this person's skin folds (0.9; a young woman 0.65; an old face over 1). The person is written down in FACERIG_DATA/who.json, where common.py finds them.
set -e; F=$(cd "$(dirname "$0")" && pwd); R=$(cd "$F/../../../.." && pwd); W=$1; IN=$(realpath "$2"); OUT=$3; FOLD=${4:-0.9}; P=${PY:-/home/user/mpenv/bin/python}; ND=${FACE_ND:-/home/user/deps}; D=${FACERIG_DATA:?the folder with ict/, dump/ and eyes/ (README.md)}; export FACERIG_DATA=$D
. "$IN/settings.sh"; G=$(ls "$IN"/*h.glb | head -1); LM=$IN/lm3d-tall.npy; [ -f "$LM" ] || LM=$IN/lm3d.npy; t=$(date +%s); say() { echo "$W: $1, $(( $(date +%s)-t )) s"; }
mkdir -p "$D/dump/$W" "$D/out"; cp "$R/tools/face/facedump.mjs" "$ND/"; (cd "$ND" && node facedump.mjs "$G" "$D/dump/$W") > "$D/log-$W.txt"; cp "$IN/eyes.npz" "$D/eyes/$W.npz"; cp "$LM" "$D/eyes/$W-lm.npy"
$P - "$D/who.json" "$W" "$SC" "$FOLD" <<'PY'
import json,os,sys
f,w,sc,fold=sys.argv[1:5]; J=json.load(open(f)) if os.path.exists(f) else {}; J[w]={'file':w,'sc':float(sc),'fold':float(fold)}; json.dump(J,open(f,'w'),indent=1)
PY
$P "$F/fit.py" "$W" >> "$D/log-$W.txt" 2>&1; say "the shared face laid on"; $P "$F/transfer.py" "$W" >> "$D/log-$W.txt" 2>&1; say "its own movements"
$P "$F/tables.py" "$W" "$D/out/$W-tables.npz" >> "$D/log-$W.txt" 2>&1; say "folds, lids, lips, teeth"; node "$F/toglb.mjs" "$G" "$D/out/$W-tables.npz" "$OUT" >> "$D/log-$W.txt" 2>&1; say "written: $OUT"
sh "$R/tools/face/facecheck" "$OUT" --no-pass | grep -v "^  ok" | tail -n 4; say "done"
