#!/bin/bash
# mk.sh <name> <commit> <prof|plain> [cut ...] : a tree of its own under /root/h-load/<name>, hard links of /root/enc, the files this work may change made its OWN first (a write through a link would change every other tree), the cuts laid, and built
source /root/enc/tools/gpu/env.sh; H=/root/h-load; N=$1; C=$2; K=$3; shift 3; T=$H/$N; case "$T" in /root/h-load/?*) ;; *) exit 3;; esac; rm -rf "$T"; cp -al /root/enc "$T"; cd "$T"; rm -rf dist .git/index.lock .git/FETCH_HEAD; git cat-file -e $C^{commit} 2>/dev/null || git fetch -q --depth 1 origin $C; git checkout -q -f $C || { echo "NO SUCH COMMIT HERE $C"; exit 5; }
rm -f bundle.js hellnote.html wrapped.html      # (written in place by a build before 197: one inode with every other tree)
for f in src/main.js src/lightseeds.json src/vision.js tools/build.mjs build.py fixturetest.mjs masters/v33.0/parts/*.js src/faces/*.mjs src/chapters/e5/e5c5.js; do cp "$f" "$f.own" && mv "$f.own" "$f"; done
for f in node_modules/three/build/three.module.js node_modules/three/build/three.core.js tools/patchthree.mjs hudtest.mjs leaktest.mjs tools/*.mjs tools/*.py tools/farm/* tools/gpu/*; do [ -f "$f" ] && cp "$f" "$f.own" && mv "$f.own" "$f"; done      # (a build writes three's own file again: never through a link)
if [ "$1" = PATCH ]; then for d in ${2//,/ }; do git apply --whitespace=nowarn --exclude='masters/*' --exclude='docs/*' $H/kit/$d || { echo "PATCH NOT LAID $d"; exit 4; }; done; shift 2; fi
[ "$K" != bare ] && [ -d $H/kit/new ] && cp -r --remove-destination $H/kit/new/. "$T/"
for c in "$@"; do python3 -I -c "import sys; sys.path.insert(0,'$H/kit'); sys.argv=['cut$c.py','$T']; exec(open('$H/kit/cut$c.py',encoding='utf-8').read())" || { echo "CUT $c NOT LAID"; exit 4; }; done
[ -f $H/kit/after.sh ] && bash $H/kit/after.sh "$T"
[ "$K" = prof ] && { grep -q "const warmAt" "$T/src/main.js" && python3 -I $H/kit/marks2.py "$T" || python3 -I $H/kit/marks.py "$T"; }
[ "$K" = prof ] && ! grep -q "const warmAt" "$T/src/main.js" && grep -q "function prerollFresh" "$T/src/main.js" && python3 $H/kit/dbgT.py "$T"
ENC_DISTLINK=1 npm run build > $H/$N.build.txt 2>&1; echo "$N BUILD_EXIT $? $(git log -1 --format=%h) cuts: $*"; cp $H/kit/loadprof.mjs $H/kit/read.mjs $H/kit/progtext.mjs $H/kit/trace.mjs "$T/"; cp $H/kit/census.mjs "$T/hlcensus.mjs"; ls -la "$T"/dist/assets/game.*.js | awk '{print $5,$9}'; ls -i /root/enc/src/main.js "$T/src/main.js" | awk '{print $1}' | tr '\n' ' '
