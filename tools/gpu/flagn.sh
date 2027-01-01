#!/bin/bash
. /root/env.sh; cd /root/enc; N=$1; O=/root/$N; mkdir -p $O; export D=/root/dist.$2 O
go() { ENC_DIST=$D AS=1 timeout 1500 node tools/place/see.mjs $1 $O ${@:2} > $O/$1.log 2>&1; }; export -f go
xargs -P ${LANES:-5} -L 1 bash -c 'go "$@"' _ < ${3:-/root/flag.txt}
ls $O/*.jpg | wc -l; echo FLAGN_DONE
