#!/bin/sh
# cut.sh : episode 5 chapter 4 declares both rules (what is hidden is not gone through, what cannot be seen is not sent); its part and the chapter put together from it
set -e; D=$(cd "$(dirname "$0")" && pwd); P=/home/user/Encounters; B=$(git -C $P rev-parse HEAD); rm -f $D/e54see.diff
for f in masters/v32.0/parts/a_head.js src/chapters/e5/e5c4.js; do git -C $P show $B:$f > $D/a.tmp; python3 -I - $D/a.tmp $D/b.tmp <<'PY'
import sys
s=open(sys.argv[1],encoding='utf-8').read(); a="render: { freePictures: true, far: 400 },"; assert s.count(a)==1
open(sys.argv[2],'w',encoding='utf-8').write(s.replace(a,"render: { freePictures: true, far: 400, restHidden: true, onlySeen: true },      // (25 Dec 2026, H-SPEED: what is hidden is not gone through, what cannot be seen is not sent: whole bodies out of the picture were, up to 1.5 million triangles; docs/SEAMS.md)"))
PY
git diff --no-index --no-color $D/a.tmp $D/b.tmp | sed "s#^diff --git.*#diff --git a/$f b/$f#;s#^--- a.*#--- a/$f#;s#^+++ b.*#+++ b/$f#" >> $D/e54see.diff || true; done; rm -f $D/a.tmp $D/b.tmp; git -C $P apply --check $D/e54see.diff && echo "lies on $B: $(sha1sum $D/e54see.diff | cut -c1-12)"
