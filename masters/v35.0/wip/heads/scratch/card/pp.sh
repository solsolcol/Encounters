. /root/env.sh; cd /root/heads/q; rm -rf ../pp1 ../pp2 ../pp3; for i in 1 2; do ENC_DIST=/root/heads/p/dist DESK=1 OUT=/root/heads/pp$i timeout 600 node tools/gpu/hsame.mjs e5c4 B=12.2 > ../pp$i.txt 2>&1 & done; ENC_DIST=/root/heads/q/dist DESK=1 OUT=/root/heads/pp3 timeout 600 node tools/gpu/hsame.mjs e5c4 B=12.2 > ../pp3.txt 2>&1 & wait; for a in "pp1 pp2" "pp1 pp3" "pp2 pp3" "s4p-desk pp1" "s4-desk pp3"; do set -- $a; echo "$a: $(/root/mp/bin/python - <<P
import cv2,numpy as np
a=cv2.imread('/root/heads/$1/ending_B-012.20.png'); b=cv2.imread('/root/heads/$2/ending_B-012.20.png'); d=np.abs(a.astype(int)-b.astype(int)).max(2); print((d>0).sum(), d.max())
P
)" >> ../pp.txt; done; echo PP >> ../pp.txt
