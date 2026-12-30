. /root/env.sh; cd /root/heads/q; ENC_DIST=/root/heads/q/dist timeout 1200 node tools/gpu/deaf.mjs /root/heads/deaf > ../deaf.txt 2>&1; echo DEAF $? >> ../deaf.txt
