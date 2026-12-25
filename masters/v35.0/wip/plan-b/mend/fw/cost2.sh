#!/bin/bash
# cost2.sh <chapter> <film=from-to> ... : a frame's own milliseconds at a quarter of the speed, today and mended in turn, twice each, one page at a time
k=$1; shift; O=${FARM_OUT:-/tmp}; e=src/chapters/${k:0:2}/$k.js; bash farm-with/laid.sh $k || exit 1; cp $e $O/m.js
for i in 1 2; do for w in today mended; do C=""; [ $w = mended ] && C=$O/m.js; CHFILE=$C FRAME=phone PAGES=1 SLOW=4 OUT=$O/$w$i.json timeout 1500 node farm-with/firsts.mjs $k "$@" > $O/$w$i.txt 2>&1; echo "$w $i: $(tail -n 1 $O/$w$i.txt | cut -c1-120)"; done; done
python3 -I - $O <<'P'
import json,sys
O=sys.argv[1]; J={w:[json.load(open(f'{O}/{w}{i}.json'))['of'] for i in (1,2)] for w in ('today','mended')}
for f in J['today'][0]:
    try:
        r=lambda w,k: min(j[f]['ms'][k] for j in J[w]); print(f"{f}: ms a frame at a quarter of the speed: mean {r('today','mean')} -> {r('mended','mean')}, 9 of 10 under {r('today','p90')} -> {r('mended','p90')}, 99 of 100 {r('today','p99')} -> {r('mended','p99')}, longest {r('today','max')} -> {r('mended','max')}; draws {J['today'][0][f]['calls']} -> {J['mended'][0][f]['calls']}, triangles {J['today'][0][f]['tris']} -> {J['mended'][0][f]['tris']}")
    except Exception as e: print(f,'not read:',e)
P
