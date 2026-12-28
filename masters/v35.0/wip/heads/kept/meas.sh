# meas.sh : the nine's owed measures, today's (t) and with them (g): what is first drawn after the curtain, both screens; what a frame costs through the opening
export ENC_RANK=2; source /root/env.sh; cd /root/fcast
for r in t g; do for D in 1 ""; do (cd $r; DESK=$D ENC_DIST=/root/fcast/$r/dist timeout 1500 node ../g/tools/gpu/latefirsts.mjs e5c4 0.5 > ../late-$r-${D:-0}.txt 2>&1); done; done
for r in t g; do for D in 1 ""; do (cd $r; DESK=$D ENC_DIST=/root/fcast/$r/dist timeout 1500 node ../g/tools/gpu/framecost.mjs e5c4 open 2 > ../cost-$r-${D:-0}.txt 2>&1); done; done; echo MEAS_DONE > meas.done
