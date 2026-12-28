. /root/env.sh; cd /root/heads/q; mkdir -p ../p/ry3; SW=p54ryanhf=/root/heads/ry3/p54ryanhf.glb,p54ryan=/root/heads/ry3/p54ryan.glb
(ENC_DIST=/root/heads/q/dist CHFILE=/root/heads/ch-q.js SWAP=$SW OUT=/root/heads/p/ry3/film timeout 900 node tools/gpu/hsame.mjs e5c4 opening=22.3,59,80.9 B=12.2 A=60.5 > ../p/ry3/film.txt 2>&1) &
(ENC_DIST=/root/heads/q/dist CHFILE=/root/heads/ch-q.js SWAP=$SW FIRST=/root/heads/in/near2.txt OUT=/root/heads/p/ry3/near timeout 900 node tools/gpu/hsame.mjs e5c4 opening=22.3,80.9 B=12.2 fence=16,21.2,44.2 A=60.5 > ../p/ry3/near.txt 2>&1) &
(ENC_DIST=/root/heads/p/dist CHFILE=/root/heads/ch-p.js FIRST=/root/heads/in/near2.txt OUT=/root/heads/p/ry3/nearp timeout 900 node tools/gpu/hsame.mjs e5c4 opening=22.3,80.9 B=12.2 fence=16,21.2,44.2 A=60.5 > ../p/ry3/nearp.txt 2>&1) &
wait; cd ..; /root/mp/bin/python jpg.py p/ry3 j/ry3; cd j; /root/home.sh ry3 > ../p/ry3/home.txt; echo RY_DONE >> ../p/ry3/home.txt
