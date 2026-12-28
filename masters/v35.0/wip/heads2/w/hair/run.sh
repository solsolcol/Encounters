set -e; ROOT=$1; H=$2; ND=/home/user/deps; PY=/home/user/mpenv/bin/python; F=$ROOT/tools/face; A=$ROOT/assets; T=$H; f=p53pimh
eval "$(grep -n '^nd()\|^sheet()\|^mesh()' $ROOT/masters/v31.0/people/heads.sh | sed 's/^[0-9]*://')"
mesh $A/$f.glb $H/full.npz; sheet $A/$f.glb $H/was.png; NOSEFILL=1 FIXCAP=0.35 $PY $F/facefix.py $H/full.npz $ROOT/masters/v34.0/faces/rig/eyes/pim53-lm.npy $H/was.png $H/now.png 0.79 nostrils | tail -1
