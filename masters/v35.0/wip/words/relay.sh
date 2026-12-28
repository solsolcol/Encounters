#!/bin/bash
# relay.sh · my whole work lifted off this copy, the copy set on the newest tip, and laid again: parts and sources by the patch, the chapters put together from their parts (e5c2, whose file is held ahead of its parts: the same two lines laid in it by hand, then held)
W=/tmp/claude-0/s/917798009212/scratchpad/ag/words; T=$W/tree; cd $T || exit 1
if [ "$1" != again ]; then $W/cut.sh $W/run/before_relay.diff > /dev/null; git -C $T diff --binary HEAD -- . ':!src/chapters' ':!node_modules' ':!masters/v30.0/chapter.json' > $W/run/noch.diff; fi
TIP=$(git -C /home/user/Encounters rev-parse HEAD); git -C $T reset -q; git -C $T checkout -q -f --detach $TIP || exit 1; git -C $T clean -fdq tools src docs masters
git -C $T apply --3way $W/run/noch.diff 2>&1 | grep -v "cleanly\|^Falling" ; git -C $T reset -q
python3 - <<'PY'
p='src/chapters/e5/e5c2.js'; s=open(p,encoding='utf-8').read(); head=open('masters/v30.0/parts/a_head.js',encoding='utf-8').read(); import re
a="speakerStarts(name); if (silent) showLine(name); if (onStart) onStart(); };"; assert s.count(a)==1,s.count(a); s=s.replace(a,"speakerStarts(name); if (silent) showLine(name); if (kit && kit.said) kit.said(name); if (onStart) onStart(); };")
m="\n    sayPrefix: 'zv52'\n"; assert s.count(m)==1; c=re.search(r"\n    captions: 'films',[^\n]*",head).group(0); s=s.replace(m,c+m); open(p,'w',encoding='utf-8').write(s)
PY
python3 -I tools/assemble.py --hold e5c2 2>&1 | tail -1 | cut -c1-160
for f in $(git -C $T diff --name-only | grep "^masters/" | sed -E 's#masters/up/([^/]+)/.*#\1#; s#masters/v25.0/.*#e4c2#; s#masters/v26.0/.*#e4c3#; s#masters/v27.0/.*#e4c4#; s#masters/v28.0/.*#e4c5#; s#masters/v29.0/.*#e5c1#; s#masters/v30.0/.*#x#; s#masters/v31.0/.*#e5c3#; s#masters/v32.0/.*#e5c4#; s#masters/v33.0/.*#e5c5#' | sort -u | grep -v x); do python3 -I tools/assemble.py --chapter $f 2>&1 | grep -i "wrote\|rror\|refus\|assert" | cut -c1-110; done
grep -rl "^<<<<<<< " $(git -C $T diff --name-only HEAD | sed "s,^,$T/,") 2>/dev/null | sed "s/^/CONFLICT LEFT IN /"; echo "on $(git -C $T log -1 --format='%h %s' | cut -c1-80)"; git -C $T diff --name-only | grep "^src/chapters" | wc -l; python3 -I tools/assemble.py --same --brief 2>&1 | tail -1 | cut -c1-300
