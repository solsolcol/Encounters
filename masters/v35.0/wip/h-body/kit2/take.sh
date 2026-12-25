#!/bin/bash
# take.sh <name> <ask> : the bodies of a patch that lies on the project's road, laid on the newest tree's own, into /root/h-body/<name>/
cd /root/h-body; mkdir -p $1; for i in $(seq 1 20); do curl -sSf -o $1.diff https://raw.githubusercontent.com/solsolcol/Encounters/claude/vigilant-maxwell-frsy11/tools/farm/ask/$2.patch 2>/dev/null && break; sleep 2; done
rm -rf ap; mkdir -p ap/assets; cd ap; git init -q .; cp ../t228/enc/assets/p55{cheryl,zav,clerk}.glb assets/; git apply --binary ../$1.diff && mv assets/*.glb ../$1/; sha1sum ../$1/*.glb | cut -c1-12
