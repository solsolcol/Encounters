#!/bin/bash
# mkwaidiff.sh : OUT/wai.diff again from wt/o6 over 95b31d9d
S=/tmp/claude-0/s/917798009212/scratchpad; L="masters/v31.0/parts/c_zzbhands.js masters/v31.0/parts/z_shots.js masters/v31.0/parts/a_twins.js tools/bodynear.mjs docs/animlib-notes.json assets/p55zavn.glb tools/wai.mjs tools/somebones.mjs tools/face/pass.json"
cd $S/ag/move/wt; cp $S/ag/move/kit/wai.mjs $S/ag/move/kit/somebones.mjs o6/tools/; for f in $L; do mkdir -p /tmp/fz/dd/a/$(dirname $f) /tmp/fz/dd/b/$(dirname $f); git -C /home/user/Encounters cat-file -e 95b31d9d:$f 2>/dev/null && git -C /home/user/Encounters show 95b31d9d:$f > /tmp/fz/dd/a/$f; cp o6/$f /tmp/fz/dd/b/$f; done
cd /tmp/fz/dd; git diff --no-index --binary --full-index a b > wai.raw 2>/dev/null; python3 - <<'PY'
import re
b=open('/tmp/fz/dd/wai.raw','rb').read()
b=re.sub(rb'^diff --git a/a/(\S+) b/b/(\S+)$',rb'diff --git a/\1 b/\2',b,flags=re.M); b=re.sub(rb'^diff --git a/b/(\S+) b/b/(\S+)$',rb'diff --git a/\1 b/\2',b,flags=re.M); b=re.sub(rb'^--- a/a/',b'--- a/',b,flags=re.M); b=re.sub(rb'^\+\+\+ b/b/',b'+++ b/',b,flags=re.M)
O='/tmp/claude-0/s/917798009212/scratchpad/ag/move/OUT/wai.diff'; open(O+'.n','wb').write(b); import os; os.replace(O+'.n',O); print(len(b),[l.split(b' b/')[1].decode() for l in b.split(b'\n') if l.startswith(b'diff --git')])
PY
rm -f wai.raw; cd /home/user/Encounters; T=$(mktemp -d); for c in 95b31d9d HEAD; do GIT_INDEX_FILE=$T/i git read-tree $c && GIT_INDEX_FILE=$T/i git apply --cached --check $S/ag/move/OUT/wai.diff && echo "lies on $(git log --oneline -1 $c | cut -c1-60)"; done; rm -rf "$T"
