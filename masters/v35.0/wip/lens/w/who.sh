#!/bin/bash
# who.mjs on my copy of the director's whole copy, as its last build stands (or on a build of one's own: DIST=)
set -e; H=$PWD; exec 7>>/root/lens/whole.lock; flock 7; cd /root/lens/whole; . /root/env.sh; cp $H/farm-with/who.mjs tools/films/zz-who.mjs; ls -d dist*; ENC_DIST=${DIST:-$PWD/dist} node tools/films/zz-who.mjs
