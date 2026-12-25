# all5.sh : the last build (game5) asked everything, in three lines
cd /root/fcast; G=/root/fcast/game5; source /root/env.sh; export POOL=0
A() { cd $G; for d in "" 1; do n=phone; [ -n "$d" ] && n=desk; ENC_DIST=$G/dist CH=e5c4 DESK=$d timeout 2700 node tools/gpu/whoat.mjs /root/fcast/g55/who-$n.json > /root/fcast/g55/who-$n.log 2>&1; done; cd /root/fcast; GD=game5 CH=e5c4 ST=rest,restq,a,o,half,shut,fear bash g5.sh n5 new; }
B() { cd $G; for d in "" 1; do ENC_DIST=$G/dist DESK=$d timeout 2700 node tools/gpu/recany.mjs /root/fcast/film/n5 e5c4:intro e5c4:endA e5c4:endC >> /root/fcast/film/n5.log 2>&1; done; }
C() { cd $G; mkdir -p /root/fcast/fc5; for f in desktop phone; do F=; [ $f = phone ] && F=phone; CH=e5c4 FRAME=$F ENC_DIST=$G/dist timeout 2700 node tools/filmcheck/filmcheck.mjs > /root/fcast/fc5/$f.txt 2>&1; echo EXIT $? >> /root/fcast/fc5/$f.txt; done; }
mkdir -p g55 film/n5; A & B & C & wait
