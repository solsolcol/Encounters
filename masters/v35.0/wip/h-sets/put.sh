#!/bin/bash
# put.sh: my pieces laid in the copy and the chapter put together: $H/cut/<key>.js
H=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-sets; W=$H/w; k=$1; case $k in e5c4) m=v32.0;; e5c1) m=v29.0;; e5c3) m=v31.0;; e5c2) m=v30.0;; esac
bash $H/mirror.sh $m; P=$W/masters/$m/parts; cp $H/lib/setskit.js $P/b_x0setk.js; [ -d $H/parts/$k ] && cp $H/parts/$k/*.js $P/; cd $W && timeout 110 python3 -I masters/$m/assemble.py --out $H/cut/$k.js 2>&1 | tail -4 | cut -c1-400; ls -la $H/cut/$k.js | awk '{print $5,$9}'
