#!/bin/bash
# p5.sh <name> <his body> <her body or -> : the newest commit with those bodies in it, their own shade traced anew over them as they stand, assembled, built: /root/h-body/<name>/enc
source /root/env.sh; N=$1; D=/root/h-body/$N; rm -rf $D; mkdir -p $D/shade; cp -al /root/enc $D/enc; cd $D/enc || exit 3; rm -rf dist dist.refused .git/index.lock
git fetch -q --depth 1 origin ${AT:-claude/vigilant-maxwell-frsy11} && git checkout -q -f FETCH_HEAD; git log -1 --format='tree: %h %s' | cut -c1-110; grep "^BUILD" build.py
cp $2 assets/.n && mv assets/.n assets/p55zav.glb; [ "$3" != "-" ] && { cp $3 assets/.n && mv assets/.n assets/p55cheryl.glb; }
date -u +%H:%M:%S; OUT=$D/shade/p55sky.glb sh tools/light/shade.sh e5c5 $D/shade > $D/shade.txt 2>&1; echo "SHADE_EXIT $?"; date -u +%H:%M:%S
cp assets/p55sky.glb $D/shade/was.glb; cp $D/shade/p55sky.glb assets/.n && mv assets/.n assets/p55sky.glb; sha1sum assets/p55{zav,cheryl,sky}.glb | cut -c1-12
python3 -I masters/v33.0/assemble.py > $D/asm.txt 2>&1; echo "ASM_EXIT $?"; tail -n 3 $D/asm.txt | cut -c1-200; sha1sum src/chapters/e5/e5c5.js | cut -c1-12
ENC_DISTLINK=1 npm run build > $D/build.txt 2>&1; echo "BUILD_EXIT $?"; [ -d dist.refused ] && { grep -n "REFUS\|NOT WHAT" $D/build.txt | head -4 | cut -c1-200; mv dist.refused dist; }; ls dist/assets | grep "^e5c5\.\|^p55zav\.\|^p55cheryl\.\|^p55sky\."; date -u +%H:%M:%S; echo P5 DONE
