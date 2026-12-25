# all4.sh : everything still to be drawn and measured of the last build (game4), one after the other in two lines, so only two places are ever asked for
cd /root/fcast
( rm -rf g54/f7 g54/mid g54/midn; GD=game4 CH=e5c4 ST=rest,restq,a,o,half,shut,fear,a.m,o.m bash g5.sh f7 new; GD=game4 CH=e5c4 MID=1 AT=2.6 ST=rest,restq,a,o bash g5.sh mid new; GD=game4 CH=e5c4 AT=2.6 ST=rest,restq,a,o bash g5.sh midn new ) &
( sed -i 's#/root/fcast/game2#/root/fcast/game4#g' c5.sh; cp game2/tools/gpu/framecost.mjs game4/tools/gpu/; cp game2/tools/gpu/latefirsts.mjs game4/tools/gpu/; bash c5.sh new framecost e5c4 open 2; bash c5.sh old framecost e5c4 open 2; source /root/env.sh; cd game4; export POOL=0; for k in old new; do [ $k = old ] && D=/root/dist || D=/root/fcast/game4/dist; ENC_DIST=$D CH=e5c4 SLOW=4 LIMIT=900 OUT=/root/fcast/g54/wait-$k timeout 2700 node tools/probes/startwait.mjs > /root/fcast/g54/wait-$k.log 2>&1; done ) &
wait
