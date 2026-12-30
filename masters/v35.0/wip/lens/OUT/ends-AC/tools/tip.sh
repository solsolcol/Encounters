#!/bin/bash
# my copy: today's branch, the small piece if it is not in, the village. Nothing of anybody else's
W=/tmp/claude-0/s/917798009212/scratchpad/ag/lens; P=masters/v32.0/parts; cd $W/tree; mkdir -p $W/mine; [ -f $P/b_worldv_village.js ] && [ -z "$KEEP" ] && cp $P/b_worldv_village.js $P/b_zvillage.js $P/b_zzsky.js $P/b_xroad.js $W/mine/
TIP=$(git -C /home/user/Encounters rev-parse HEAD); git -c advice.detachedHead=false reset -q --hard $TIP; git clean -qfd $P; :
git write-tree > $W/base2.tree; git apply --index $W/OUT/lens-5.diff && echo "with the lists" || echo "THE LISTS DO NOT FIT"; cp /tmp/claude-0/s/917798009212/scratchpad/ag/heads/tree/tools/listsin.mjs tools/listsin.mjs; git add tools/listsin.mjs; git write-tree > $W/base.tree; echo $TIP > $W/base.head; cp $W/mine/*.js $P/; [ -f $W/mine/allow.py ] && python3 $W/mine/allow.py; python3 - <<'PY'
p='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/tree/masters/v32.0/parts/c_yfilm.js'; s=open(p,encoding='utf-8').read()
a="[[0, 'VILLAGE']], (t) => { ringF(t, T); });"; assert s.count(a)==1; open(p,'w',encoding='utf-8').write(s.replace(a,"[[0, 'VILLAGE']], (t) => { ringF(t, T); stalls54v(t, T); }, null, () => stalls54v(null));"))
PY
python3 -I tools/assemble.py --chapter e5c4 | tail -2 | cut -c1-140; git add -A $P src/chapters/e5; git diff --cached --stat $(cat $W/base.tree) | cat; git diff --binary --cached HEAD > $W/OUT/village-all.diff; cp $W/OUT/village-all.diff $W/OUT/all.diff; git diff --binary --cached $(cat $W/base.tree) -- $P src/chapters/e5 > $W/w/village.diff; git diff --binary --cached $(cat $W/base.tree) -- $P > $W/OUT/village.diff
