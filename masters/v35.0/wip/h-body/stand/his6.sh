# his6.sh <out folder> : HIS STAND, THE TRUNK OVER HIS FEET (a judge of A 163: "leans back, the head behind the feet"): from the walking shoulders' file (six). Read from the side against his bearing ankle: hips 1 cm before it, shoulders 3.7 behind, head 0.7 behind; people at ease: all three 3 to 5 before it
H=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body; Z=${BASE:-$H/six/files/assets/p55zav.glb}; O=$1; mkdir -p $O; cd $H/tools
node carriage.mjs $Z $O/p55zav.glb --cm 40 "Idle=weight=${W:-1,4.5,5.5,21,10,8,14,-3}" "Idle_3=on=Idle:0;trunk=${T3:-2};tilt=-1,-1.5;turn=-6;fold=18,20;elbow=16,12;palm=27,24;arms=${A1:-8,1,7,1}" > $O/him.txt 2>&1 || { tail -n 2 $O/him.txt; exit 1; }
grep -v "hinge\|everything" $O/him.txt | cut -c1-700
