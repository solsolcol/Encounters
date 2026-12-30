#!/bin/bash
# what the village costs: this build against the same without it (farm-with/village.diff taken off): every picture's triangles and drawings, a frame at a quarter speed, the wait from Start to the film
set -e; N=$PWD/dist-new; rm -rf "$N"; mv dist "$N"; git apply -R farm-with/village.diff; ENC_NOZIP=1 npm run build > /tmp/b-$$.log 2>&1 || { tail -5 /tmp/b-$$.log; exit 1; }; tail -n 1 /tmp/b-$$.log
cp farm-with/tris.mjs tools/films/zz-tris.mjs; for d in dist dist-new; do echo "== $d"; ENC_DIST=$PWD/$d node tools/films/zz-tris.mjs; done
. tools/gpu/env.sh 2>/dev/null || true; COST=1 SLOW=4 BASE=$PWD/dist ENC_DIST=$N JOBS=2 node tools/gpu/hsame.mjs e5c4 opening 2>&1 | tail -n 14
