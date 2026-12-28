export ENC_RANK=1; source /root/env.sh; cd /root/fcast; M="C=117.97,119.00,147.50,148.20 D=145.20,146.00 knock=17.20,17.80"
(bash her/runzoom.sh p2 "" /root/fcast/v - C=117.97 C=147.50 D=145.20 knock=17.20 > her/p2.log 2>&1) &
for r in t v; do for D in 1 ""; do (cd $r; ENC_DIST=/root/fcast/$r/dist DESK=$D LEAD=24 OUT=/root/fcast/pairs/$r-${D:-0} timeout 1200 node tools/gpu/hsame.mjs e5c5 $M > ../pairs-$r-${D:-0}.txt 2>&1) & done; done; wait; echo DONE > herpairs.done
