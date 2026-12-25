#!/bin/bash
# film.sh <name> <film> <desk|phone>: one film of e4c4 from out/e4c4.<name>.js (b0 = the live build's own), full size, 30 pictures a second from its first, in films/<name>/e4c4/ (70 to 160 s each, a dozen at once are fine)
. /root/env.sh; cd /root/enc; D=; [ "$3" = desk ] && D=1; mkdir -p /root/e44/films/$1
REAL_GPU=1 DESK=$D OUTW=0 SHOT=400 ENC_DIST=/root/dist CHFILE=/root/e44/out/e4c4.$1.js timeout 900 node tools/gpu/recany.mjs /root/e44/films/$1 e4c4:$2 > /root/e44/films/$1-$2-$3.log 2>&1
