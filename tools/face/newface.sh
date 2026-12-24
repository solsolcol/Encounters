#!/bin/sh
# tools/face/newface.sh <key> <full body .glb> --man|--woman --work <dir> [--far <its lighter body .glb>] [--takes <a file whose takes it keeps>]
#   ONE RECIPE FOR ANY NEW FACE (R166 of docs/V33.0-E5C5-PLAN.md, 23 Dec 2026, Chad: "Will these learnings apply automatically to future models and chapters? So that i dont have to go through the same
#   shit everytime we do a new chapter?"). A body straight from the generator in; out, in <dir>: <key>h.glb, its face made (lids that close over a ball, one set of lashes, lips and a mouth behind them,
#   eyes that look, the eleven shapes), <key>.glb with --far, face.sheet.png for the maker's eye, and facecheck's verdict. NO NUMBER IS SET BY HAND FOR A PERSON: the face is measured first
#   (facemeasure.py), each step's number is worked out from what it lacks of the standard (faceplan.py, standard.json: every target with whose it is), nothing is changed by more than its cap, and a face
#   already there is left alone. What was measured and decided: <dir>/measure.json and settings.sh. docs/FACE-STANDARD.md says what stays a matter of taste.
#   (The finale's own three keep masters/v33.0/people/faces.sh, whose numbers Chad picked one by one; the rules here, run on their untouched faces, come out within a fifth of his picks.)
set -e; T=$(cd "$(dirname "$0")" && pwd); KEY=$1; BODY=$2; shift 2; SEX=; WORK=; FAR=; TAKES=
while [ $# -gt 0 ]; do case "$1" in --man) SEX=man;; --woman) SEX=woman;; --work) WORK=$2; shift;; --far) FAR=$2; shift;; --takes) TAKES=$2; shift;; *) echo "what is $1?"; exit 1;; esac; shift; done
[ -n "$SEX" ] && [ -n "$WORK" ] && [ -f "$BODY" ] || { sed -n 2p "$0"; exit 1; }
MP=${FACE_PY:-/home/user/mpenv/bin/python}; ND=${FACE_ND:-/home/user/deps}; export FACE_PY=$MP FACE_ND=$ND TALLNOTCH=1.0 TALLROUND=1; mkdir -p "$WORK"; W=$(realpath "$WORK"); BODY=$(realpath "$BODY"); [ -z "$FAR" ] || FAR=$(realpath "$FAR"); [ -z "$TAKES" ] || TAKES=$(realpath "$TAKES")
step() { echo "== $1"; }; DONE=; trap 'c=$?; [ -n "$DONE" ] || { echo "STOPPED ($c). The last words of its last log:"; tail -n 3 "$(ls -t "$W"/*.log "$W"/far/*.log 2>/dev/null | head -1)"; }' EXIT
if [ -z "$FACE_ONLYFAR" ]; then      # (FACE_ONLYFAR=1: the lighter body alone, from a run that stands in the work folder)
if [ ! -f "$W/lm3d.npy" ]; then step "the face found on the body"; sh "$T/headdata.sh" "$BODY" "$W" > "$W/headdata.log" 2>&1 || { tail -3 "$W/headdata.log"; exit 1; }; fi
SC=$(sed -n 's/^scale \([0-9.]*\) .*/\1/p' "$W/headdata.log" | head -1); [ -n "$SC" ] || { echo "no scale read in $W/headdata.log"; exit 1; }
step "measured"; $MP "$T/lidpaint.py" "$W/full.npz" "$W/lm3d.npy" "$W/tex.png" "$W/tex2.png" $SC > "$W/lidpaint.log" 2>&1
$MP "$T/facemeasure.py" "$W/full.npz" "$W/lm3d.npy" "$W/tex2.png" $SC "$W/measure.json" "$W/tex.png" > "$W/measure.log" 2>&1
BROWMEASURE=1 $MP "$T/browin.py" "$W/full.npz" "$W/lm3d.npy" "$W/tex2.png" "$W/none.png" $SC > "$W/brow.log" 2>&1
$MP "$T/faceplan.py" "$W/measure.json" "$W/brow.log" $SEX "$T/standard.json" "$W/settings.sh"; . "$W/settings.sh"
step "the paint"; SHEET=$W/tex2.png; MESH=$W/full.npz; LMS=$W/lm3d.npy; EDGE=
if [ "$DEL" != 0 ]; then $MP "$T/delight.py" "$MESH" "$LMS" "$SHEET" "$W/tex3.png" $SC $DEL > "$W/delight.log" 2>&1; SHEET=$W/tex3.png; fi
if [ -n "$TALL" ]; then
  env $TALLX TALLLID=0 $MP "$T/eyetall.py" "$W/full.npz" "$W/lm3d.npy" "$SHEET" "$W/tex4-edge.png" "$W/lm3d-edge.npy" "$W/full-edge.npz" $SC $TALL > "$W/tall-edge.log" 2>&1; EDGE=$W/tex4-edge.png
  env $TALLX $MP "$T/eyetall.py" "$W/full.npz" "$W/lm3d.npy" "$SHEET" "$W/tex4.png" "$W/lm3d-tall.npy" "$W/full-tall.npz" $SC $TALL > "$W/tall.log" 2>&1; SHEET=$W/tex4.png; MESH=$W/full-tall.npz; LMS=$W/lm3d-tall.npy; rm -f "$W/full-edge.npz" "$W/lm3d-edge.npy"; fi
if [ "$BROWIN" != 0 ]; then
  [ -z "$EDGE" ] || { BROWINS=$BROWIN $MP "$T/browin.py" "$MESH" "$LMS" "$EDGE" "$W/tex5-edge.png" $SC > "$W/brow-edge.log" 2>&1; EDGE=$W/tex5-edge.png; }
  BROWINS=$BROWIN $MP "$T/browin.py" "$MESH" "$LMS" "$SHEET" "$W/tex5.png" $SC > "$W/brow-in.log" 2>&1; SHEET=$W/tex5.png; fi
FIXCAP=0.10 $MP "$T/facefix.py" "$MESH" "$LMS" "$SHEET" "$W/tex6.png" $SC "$FIX" > "$W/fix.log" 2>&1; SHEET=$W/tex6.png
step "the eyes, the lids, the lashes, the mouth"
env EYEENDS=1 LIDEVEN=1 MOUTHTUCK=1 LASH=$LASH $LASHX BANDFLAT=$FLAT BANDLOW=$LOW EYESHAPE=1 EYEOPT=$EYEOPT EYEOUT="$W/eyes.npz" EDGETEX=$EDGE LASHTEX="$SHEET" LIDSHEET="$W/lids-paint.png" LIDDATA="$W/lids-data.png" LIDPREVIEW="$W/lids-flat.png" $MP "$T/facerig.py" "$MESH" "$LMS" "$W/rig.npz" $SC "$W/tex.png" > "$W/rig.log" 2>&1
cp "$T/facepack.mjs" "$T/takesfrom.mjs" "$T/glbset.mjs" "$T/../glbplain.mjs" "$ND/"; rm -rf "$W/pack"; $MP "$T/facepack.py" "$W/rig.npz" "$W/pack" > "$W/pack.log" 2>&1; (cd "$ND" && node facepack.mjs "$BODY" "$W/pack" "$SHEET" "$W/${KEY}h.glb" "$W/lids-paint.png" "$W/lids-data.png") >> "$W/pack.log" 2>&1; rm -rf "$W/pack"
[ -z "$TAKES" ] || { (cd "$ND" && node takesfrom.mjs "$W/${KEY}h.glb" "$TAKES" "$W/t.glb") >> "$W/pack.log" 2>&1; mv "$W/t.glb" "$W/${KEY}h.glb"; }
else . "$W/settings.sh"; fi
if [ -n "$FAR" ]; then step "its lighter body, the same surface"; F=$W/far; mkdir -p "$F"; (cd "$ND" && node glbplain.mjs "$FAR" "$F/plain.glb") > "$F/far.log" 2>&1; python3 -I "$T/readhead.py" "$F/plain.glb" "$F/full.npz" >> "$F/far.log" 2>&1
  python3 -I "$T/sheetof.py" "$F/plain.glb" "$F/tex.png"; FS=$F/tex.png; if [ "$DEL" != 0 ]; then $MP "$T/delight.py" "$F/full.npz" "$W/lm3d.npy" "$FS" "$F/tex3.png" $SC $DEL >> "$F/far.log" 2>&1; FS=$F/tex3.png; fi
  FIXCAP=0.10 $MP "$T/facefix.py" "$F/full.npz" "$W/lm3d.npy" "$FS" "$F/tex6.png" $SC "$FIX" >> "$F/far.log" 2>&1; FS=$F/tex6.png; $MP "$T/eyefar.py" "$F/full.npz" "$W/eyes.npz" $SC "$F/full-eye.npz" "$F/places.npy" "$EYEOPT" >> "$F/far.log" 2>&1
  $MP "$T/bandsoft.py" "$F/full-eye.npz" "$W/lm3d.npy" $SC $([ "$LOW" = 1 ] && echo 0.001 || echo $FLAT) "$F/nor.npy" "$FS" >> "$F/far.log" 2>&1; (cd "$ND" && node glbset.mjs "$FAR" "$W/$KEY.glb" "$FS" "$F/nor.npy" "$F/places.npy") >> "$F/far.log" 2>&1; rm -f "$F/plain.glb" "$F"/full*.npz; fi
rm -f "$W/plain.glb" "$W"/tex4-edge.png "$W/none.png"; DONE=1; echo "made $W/${KEY}h.glb"; [ -z "$FACE_ONLYFAR" ] || exit 0
if [ -f "$T/facecheck" ]; then step "the check"; sh "$T/facecheck" "$W/${KEY}h.glb" --$SEX --sheet "$W/face.sheet.png"; fi
echo "the first eleven movements only. NEXT, before it goes into the game: sh masters/v34.0/faces/rig/newhead.sh $KEY $W <the game's file .glb>        (seventy-three, real teeth and a tongue: chaptertest refuses a face without them)"
