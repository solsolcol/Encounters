#!/bin/bash
# try.sh <commit> [a command ...] : A CHANGE TRIED ON THE CARD BEFORE IT IS A BUILD (24 Dec 2026: the motion check answers for the graphics itself, so a shader that does not compile, or a picture gone wrong, passes it). A pushed commit whose BUILD number has not
# gone up is not touched by watch.sh; here it is built in a folder of its own and the command run in it, with ENC_DIST at its build.   bash tools/gpu/try.sh 49a1ef5c "node tools/gpu/edge.mjs"
# (the folder is made of hard links: git and the build write a new file and never into an old one, so /root/enc is not changed)
C=$1; shift; source /root/enc/tools/gpu/env.sh; D=/root/try/$C; mkdir -p /root/try
if [ ! -f $D/ok ]; then rm -rf $D; mkdir -p $D; cp -al /root/enc $D/enc; cd $D/enc || exit 3; rm -rf dist .git/index.lock; git fetch -q --depth 1 origin "$(git ls-remote origin | awk -v c="$C" 'index($1,c)==1 {print $1; exit}')" 2>/dev/null || git fetch -q origin claude/vigilant-maxwell-frsy11
  git checkout -q -f "$C" 2>/dev/null || git checkout -q -f FETCH_HEAD; echo "tree: $(git log -1 --format='%h %s' | cut -c1-120)"; ENC_DISTLINK=1 npm run build > $D/build.txt 2>&1; echo "BUILD_EXIT $?"; [ -f dist/index.html ] && touch $D/ok; fi
cd $D/enc && export ENC_DIST=$D/enc/dist && [ -f $D/ok ] || { tail -n 5 $D/build.txt; exit 3; }
[ $# -gt 0 ] && bash -c "$*"
ls -dt /root/try/* | tail -n +4 | xargs -r rm -rf      # (the three newest are kept)
