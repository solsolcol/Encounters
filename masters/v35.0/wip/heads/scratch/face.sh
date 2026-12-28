# face.sh <who> <glb> <out.jpg> : a head at rest drawn here, near (YAW, K, HW, ASP, CY)
H=/tmp/claude-0/s/917798009212/scratchpad/ag/heads; D=$H/dump4/$1-$(basename $2 .glb); mkdir -p $D; [ -f $D/raw.json ] || { (cd /home/user/deps; node facedump.mjs $2 $D > $D/log.txt 2>&1); cd $H/tree; node tools/face/faceraw.mjs $2 $D >> $D/log.txt 2>&1 || tail -3 $D/log.txt; }; cp $H/dump2/$1/w.json $D/w.json; cd $H/tree
YAW=${YAW:-0} K=${K:-8} HW=${HW:-88} ASP=${ASP:-1.12} CY=${CY:-0} /home/user/mpenv/bin/python tools/face/facelook.py $3 ${T:-rest} $D 2>&1 | tail -1
