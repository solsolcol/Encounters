. /root/env.sh; cd /root/heads/q; rm -f /root/heads/meas.done
ENC_DIST=/root/heads/q/dist timeout 900 node tools/gpu/holds.mjs e5c4 > /root/heads/holds-q2.txt 2>&1
for D in "" 1; do for b in q; do DESK=$D ENC_DIST=/root/heads/$b/dist timeout 900 node tools/gpu/latefirsts.mjs e5c4 0.5 > /root/heads/late-$b-${D:-0}.txt 2>&1; done; done
for b in p q; do CH=e5c4 SLOW=4 FROM=e5c3 LIMIT=1500 ENC_DIST=/root/heads/$b/dist OUT=/root/heads/wait/$b node tools/probes/startwait.mjs > /root/heads/wait/$b.txt 2>&1; echo DONE >> /root/heads/wait/$b.txt; done; echo ALL > /root/heads/meas.done
