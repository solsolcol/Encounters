# se.sh <key> <cut>: how long everything is seen, new against the live build
K=$1; C=$2; node tools/net/seen.mjs $K --new $(ls src/chapters/*/$K.js) --build ${LIVEB:-/root/dist} --jobs 6 > /root/move/out/seen-$K-$C.txt 2>&1; tail -n 40 /root/move/out/seen-$K-$C.txt | cut -c1-240
