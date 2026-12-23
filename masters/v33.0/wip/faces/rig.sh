# rig.sh <clerk|cheryl|zavier> <out name> [ENV=..]: my copy of facerig.py on that face's own sources (read only), into rig/<out name>/
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces; F=/home/user/Encounters/masters/v33.0/src/people/face-$1; O=$S/rig/$2; mkdir -p $O; who=$1; shift 2
MESH=$F/full.npz; LMS=$F/lm3d.npy; SHEET=$F/tex2.png; EDGE=; X=; FLAT=0
case $who in
  clerk) SC=0.86; LASH=0.42;;
  cheryl) SC=0.81; LASH=1;;
  zavier) SC=0.87; LASH=0.9; FLAT=0.8; MESH=$F/full-tall.npz; LMS=$F/lm3d-tall.npy; SHEET=$F/tex5.png; EDGE=$F/tex5-edge.png; X="LASHN=2.6 LASHW=1.5 LASHA=0.58 LASHLINE=1.9 LASHLA=0.6 LASHENDS=0.04 LASHSPAN=0.03,1.05 LASHTAPER=0.75 LASHFADE=0.75";;
esac
[ -n "$SHEETX" ] && SHEET=$SHEETX
env LASH=$LASH $X BANDFLAT=$FLAT EDGETEX=$EDGE LASHTEX=$SHEET LIDSHEET=$O/lids-paint.png LIDDATA=$O/lids-data.png LIDPREVIEW=$O/lids-flat.png "$@" /home/user/mpenv/bin/python $S/face/facerig.py $MESH $LMS $O/rig.npz $SC $F/tex.png > $O/log 2>&1; echo "$who EXIT $?" >> $O/log; tail -1 $O/log
