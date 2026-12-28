#!/bin/sh
# cut.sh · my whole patch (pa/whole.diff) and the desk's own piece of tools (w/pieces/0-desk-tools.diff) out of now/a and now/b
D=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools
cd $D/now && (git diff --no-index a b | sed 's#^diff --git a/a/#diff --git a/#; s#^diff --git a/b/#diff --git a/#; s# b/b/# b/#; s#^--- a/a/#--- a/#; s#^+++ b/b/#+++ b/#') > $D/pa/whole.diff
cd /home/user/Encounters; python3 -I - <<'PY'
import re
D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/'
s=open(D+'pa/whole.diff',encoding='utf-8').read(); P=re.split(r'(?m)^(?=diff --git )',s); K=[p for p in P if p.startswith('diff') and not re.search(r'^\+\+\+ b/(tools/lift\.|docs/WORKFLOW)',p,re.M)]
open(D+'w/pieces/0-desk-tools.diff','w',encoding='utf-8').write(''.join(K))
PY
git apply --check $D/w/pieces/0-desk-tools.diff && git apply --check $D/pa/whole.diff && echo "both lie on $(git log -1 --format=%h): $(grep '^+++ ' $D/pa/whole.diff | cut -c7- | tr '\n' ' ')"
