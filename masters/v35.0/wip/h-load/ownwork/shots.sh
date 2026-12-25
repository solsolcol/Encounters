#!/bin/bash
# shots.sh <env ...> : the title's first seconds, pictures and jumps, kept in FARM_OUT
export NODE_OPTIONS=; env "$@" ENC_DIST=dist OUT=${FARM_OUT:-/tmp/ts} node farm-with/titleshots2.mjs 2>&1 | cut -c1-560
