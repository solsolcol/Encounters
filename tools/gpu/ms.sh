#!/bin/bash
# ms.sh <name> <filmgain the build was made with> : what the films drawn in /root/st-<name> say, for every chapter that is whole there and in his: how much holds, what flickers, which level each moment wants
. /root/env.sh; cd /root/enc; N=$1; export N FG=$2 OMP_NUM_THREADS=1; mkdir -p /root/ft-$N /root/fk-$N /root/du-$N; L=""; for c in $(ls /root/st-$N); do [ -f /root/st-$N/$c/done ] && [ -f /root/st-hisc/$c/done ] && L="$L $c"; done
echo $L | tr ' ' '\n' | xargs -P 24 -I{} sh -c '/root/mp/bin/python tools/place/filmtrue.py /root/st-hisc /root/st-$N {} /root/ft-$N/{}.json > /root/ft-$N/{}.txt 2>&1; node tools/place/flicker.mjs /root/st-hisc/{} /root/st-$N/{} > /root/fk-$N/{}.txt 2>&1'
JOBS=24 DUMP=/root/du-$N /root/mp/bin/python tools/place/filmlevel.py /root/st-hisc /root/st-$N /root/fl-$N.json $L > /root/fl-$N.txt 2>&1; tar cf /root/ms-$N.tar -C /root ft-$N fk-$N du-$N fl-$N.json fl-$N.txt; grep -h FILMTRUE /root/ft-$N/*.txt; tail -n 1 /root/fl-$N.txt; echo MS_DONE
