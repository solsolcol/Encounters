# outf.sh <key> <cut> <film> ... : the chapter's films as the tip has them, seen from outside, from two sides (A, B), a desktop's screen
K=$1; C=$2; shift 2; J=$(ls src/chapters/*/$K.js); D=/root/move/films/$C; mkdir -p $D; export OUTW=0 SHOT=400 DESK=1; L=; for f in "$@"; do L="$L $K:$f"; done
python3 farm-with/outcam.py $J /tmp/$K.$C.A.js -0.9,-0.44; python3 farm-with/outcam.py $J /tmp/$K.$C.B.js 0.8,0.6
(CHFILE=/tmp/$K.$C.A.js node tools/gpu/recany.mjs $D/A $L) & (CHFILE=/tmp/$K.$C.B.js node tools/gpu/recany.mjs $D/B $L) & wait; cd $D; find . -name page -o -name small | xargs rm -rf; find . -type f | xargs ls -la | awk '{print $5,$9}'; /root/home.sh $D
