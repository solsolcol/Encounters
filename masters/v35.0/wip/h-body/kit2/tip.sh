#!/bin/bash
# tip.sh <name> [patch address ...] : the newest commit, with patches laid on it, built in a folder of its own: /root/h-body/<name>/enc/dist
source /root/env.sh; N=$1; shift; D=/root/h-body/$N; rm -rf $D; mkdir -p $D; cp -al /root/enc $D/enc; cd $D/enc || exit 3; rm -rf dist dist.refused .git/index.lock
git fetch -q --depth 1 origin ${AT:-claude/vigilant-maxwell-frsy11} && git checkout -q -f FETCH_HEAD; git log -1 --format='tree: %h %s' | cut -c1-90; grep "^BUILD" build.py
i=0; for u in "$@"; do i=$((i+1)); curl -sSf -o $D/p$i.diff "$u" && git apply --binary --whitespace=nowarn --include='src/*' --include='assets/*' --include='masters/v33.0/parts/*' $D/p$i.diff && echo "laid $i" || exit 4; done
ENC_DISTLINK=1 npm run build > $D/build.txt 2>&1; echo "BUILD_EXIT $?"; [ -d dist.refused ] && { grep -n "REFUS\|NOT WHAT" $D/build.txt | head -4 | cut -c1-200; mv dist.refused dist; }; ls dist/assets | grep "^e5c5\.\|^p55zav\.\|^p55cheryl\.\|^p55faces\."
