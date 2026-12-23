# pack.sh <who> <rig name> <sheet> : the last steps of the recipe on a rig made here, into out/<who>.glb (and the far body for zavier). Reads the repo, writes only here
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces; R=/home/user/Encounters; ND=$S/nd; W=$1; G=$S/rig/$2; F=$R/masters/v33.0/src/people/face-$W; O=$S/out/$W; mkdir -p $O $ND; cd $R
[ -e $ND/node_modules ] || ln -s /home/user/deps/node_modules $ND/node_modules; cp $S/face/facepack.mjs $S/face/glbset.mjs $S/face/takesfrom.mjs $ND/; cp /home/user/deps/package.json $ND/ 2>/dev/null
case $W in clerk) SHIP=p55clerk; BODY=$F/plain.glb;; cheryl) SHIP=p55cherylh; BODY=$F/body.glb;; zavier) SHIP=p55zavh; BODY=$F/body.glb;; esac
rm -rf $O/pack; /home/user/mpenv/bin/python $S/face/facepack.py $G/rig.npz $O/pack && (cd $ND && node facepack.mjs $BODY $O/pack $3 $O/a.glb $G/lids-paint.png $G/lids-data.png) || exit 1
rm -rf $O/pack
if [ $W = zavier ]; then SOCK=0 TRIS=14000 node tools/shoes.mjs $O/a.glb assets/p54ryanh.glb $O/b.glb > $O/shoes.log 2>&1 && NODE_PATH=/home/user/deps/node_modules node tools/belttone.cjs $O/b.glb $O/a.glb > $O/belt.log 2>&1 || exit 2; rm -f $O/b.glb; fi
(cd $ND && node takesfrom.mjs $O/a.glb $R/assets/$SHIP.glb $O/$SHIP.glb) || exit 3; rm -f $O/a.glb; ls -la $O/$SHIP.glb $R/assets/$SHIP.glb | awk '{print $5,$9}'; echo PACKED
