# fi.sh <key> <cut> <film:desk|phone> ...: films of the chapter as the patch makes it, sent home together
K=$1; C=$2; shift 2; export OUTW=0 SHOT=400 CHFILE=$PWD/$(ls src/chapters/*/$K.js); D=/root/move/films/$C; mkdir -p $D
for q in "$@"; do ( f=${q%%:*}; s=${q##*:}; if [ $s = desk ]; then DESK=1 node tools/gpu/recany.mjs $D $K:$f; else node tools/gpu/recany.mjs $D $K:$f; fi ) & done; wait; cd $D; find . -name page -o -name small | xargs rm -rf; ls -la $K | awk '{print $5,$9}'; /root/home.sh $D
