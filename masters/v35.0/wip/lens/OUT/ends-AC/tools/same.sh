#!/bin/bash
# the pictures of this build held against the same build without the patch, to the last point: farm-with/same.sh <chapter> [what ...]
set -e; N=$PWD/dist-new; rm -rf "$N"; mv dist "$N"; git diff HEAD --stat | tail -1; git checkout -q HEAD -- . ; git diff HEAD --stat | tail -1; ENC_NOZIP=1 npm run build > /tmp/same-build-$$.log 2>&1 || { tail -5 /tmp/same-build-$$.log; exit 1; }; tail -n 1 /tmp/same-build-$$.log; ls dist/assets/game.*.js "$N"/assets/game.*.js
[ -f tools/gpu/env.sh ] && . tools/gpu/env.sh; BASE=$PWD/dist ENC_DIST=$N JOBS=3 node tools/gpu/hsame.mjs "$@"
