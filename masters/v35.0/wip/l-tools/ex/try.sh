# try.sh <chapter> <desk|phone> <film> : three lengths of the curtain, one film, held against each other
D=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/ex; cd $D/tree; [ $2 = phone ] && export FRAME=phone; L=""
for e in 0 97 300; do j=$D/try-$1-$2-$e.json; EARLY=$e OUT=$j PLAIN=1 PAGES=2 CH=$1 ENC_DIST=/home/user/e55-s241a timeout 300 node tools/filmcheck/filmcheck.mjs $3 > $D/try-$1-$2-$e.txt 2>&1 & L="$L $j"; done; wait; python3 -I $D/same.py $L | cut -c1-170 | tail -n 8
