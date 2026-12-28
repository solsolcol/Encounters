# her3.sh <out folder> : HERS AGAIN (the third cut): the weight seen, the trunk over the leg that bears it, the arms at rest against her
H=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body; A=${BASE:-$H/stand/a4}; O=$1; mkdir -p $O; cd $H/tools; AR="fold=${F:-20,8};elbow=${E:-15,14};palm=${P:-10,16};arms=${A1:-6,-4,6,-4};rest=${RS:--0.4,-0.4}"
node carriage.mjs $A/p55cheryl.glb $O/p55cheryl.glb --cm 39 "Idle=weight=${W:--1,6,2,15,16,6,25,-4}" "Idle_Calm=on=Idle:0;tilt=${T:-3,-2};turn=${TR:-5};$AR" "Talk_Calm=on=Idle:0;tilt=${T:-3,-2};sway=5.1;turn=${TR:-5};$AR" > $O/her.txt 2>&1 || { tail -n 2 $O/her.txt; exit 1; }
[ -n "$SHORT" ] || node carriage.mjs $O/p55cheryl.glb $O/p55cheryl.glb --cm 39 "Shaken=legs=Idle:0;trunk=3;tilt=3,-1.5;fold=${F:-20,8};elbow=${E2:-22,20};palm=12,18;arms=6,-3,6,-3;rest=${RS:--0.4,-0.4}" >> $O/her.txt 2>&1 || { tail -n 2 $O/her.txt; exit 1; }
grep -v "everything\|hinge\|read " $O/her.txt | cut -c1-1300
