#!/bin/sh
# meas.sh <key> <man|woman>: the MEASURING steps of tools/face/newface.sh alone, as it runs them (nothing made, nothing written in the repository)
T=/home/user/Encounters/tools/face; F=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-cast; K=$1; SEX=$2; W=$F/meas/$K; mkdir -p $W; MP=/home/user/mpenv/bin/python; export FACE_PY=$MP FACE_ND=/home/user/deps TALLNOTCH=1.0 TALLROUND=1 OMP_NUM_THREADS=2 PYTHONDONTWRITEBYTECODE=1
B=${3:-/home/user/Encounters/assets/$K.glb}
sh $T/headdata.sh "$B" $W > $W/headdata.log 2>&1; c=$?; if [ $c != 0 ]; then echo "$K STOPPED at the face on the body ($c: 1 the file, 2 the skin, 3 the picture, 4 no face found, 5 the points on the skin): $(tail -n 1 $W/headdata.log | cut -c1-200)"; exit $c; fi
SC=$(sed -n 's/^scale \([0-9.]*\) .*/\1/p' $W/headdata.log | head -1); [ -n "$SC" ] || { echo "$K no scale"; exit 9; }
$MP $T/lidpaint.py $W/full.npz $W/lm3d.npy $W/tex.png $W/tex2.png $SC > $W/lidpaint.log 2>&1 || { echo "$K STOPPED at the painted lash line: $(tail -n 1 $W/lidpaint.log | cut -c1-200)"; exit 11; }
$MP $T/facemeasure.py $W/full.npz $W/lm3d.npy $W/tex2.png $SC $W/measure.json $W/tex.png > $W/measure.log 2>&1 || { echo "$K STOPPED at the measuring: $(tail -n 1 $W/measure.log | cut -c1-200)"; exit 12; }
BROWMEASURE=1 $MP $T/browin.py $W/full.npz $W/lm3d.npy $W/tex2.png $W/none.png $SC > $W/brow.log 2>&1
$MP $T/faceplan.py $W/measure.json $W/brow.log $SEX $T/standard.json $W/settings.sh > $W/plan.log 2>&1 || { echo "$K STOPPED at the plan: $(tail -n 1 $W/plan.log | cut -c1-200)"; exit 13; }
echo "$K MEASURED scale $SC"; cat $W/plan.log | cut -c1-260; rm -f $W/plain.glb $W/tex2.png $W/none.png
