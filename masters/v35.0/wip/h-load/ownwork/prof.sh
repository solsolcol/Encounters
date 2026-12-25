#!/bin/bash
# prof.sh <times> <env ...> : the wait profiled on a quiet machine, so many times, and every second of it put to a kind of work
export NODE_OPTIONS=; k=$1; shift; for i in $(seq 1 $k); do env "$@" ENC_DIST=dist OUT=/tmp/w$i node farm-with/loadprof2.mjs 2>&1 | tail -3 | cut -c1-200; TOP=16 node farm-with/where.mjs /tmp/w$i | cut -c1-900; done
