#!/bin/bash
# the village as one diff over today's branch, without the director's list under it: the new part, the three files' hooks, laid on the branch's own files
W=/tmp/claude-0/s/917798009212/scratchpad/ag/lens; R=/home/user/Encounters; cd $R; export GIT_INDEX_FILE=$W/tip.idx; rm -f $GIT_INDEX_FILE; git read-tree HEAD
for f in b_worldv_village.js b_zvillage.js b_zzsky.js; do h=$(git hash-object -w $W/tree/masters/v32.0/parts/$f); git update-index --add --cacheinfo 100644,$h,masters/v32.0/parts/$f; done
git show HEAD:masters/v32.0/parts/c_yfilm.js > $W/tip-yfilm.js; python3 - <<'PY'
p='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/tip-yfilm.js'; s=open(p,encoding='utf-8').read(); a="return stubFilm('open', keys, [[0, 'VILLAGE']], (t) => { ringF(t, T); });"; assert s.count(a)==1; open(p,'w',encoding='utf-8').write(s.replace(a,"return stubFilm('open', keys, [[0, 'VILLAGE']], (t) => { ringF(t, T); stalls54v(t, T); }, null, () => stalls54v(null));"))
PY
h=$(git hash-object -w $W/tip-yfilm.js); git update-index --add --cacheinfo 100644,$h,masters/v32.0/parts/c_yfilm.js; git diff --binary --cached HEAD -- masters/v32.0/parts > $W/OUT/village.diff; git diff --cached --stat HEAD -- masters/v32.0/parts | cat; unset GIT_INDEX_FILE; git diff --quiet HEAD $(cat $W/base.head 2>/dev/null || echo HEAD) -- masters/v32.0/parts/b_zvillage.js masters/v32.0/parts/b_zzsky.js && echo "nobody else has touched the village's files since"
git apply --check $W/OUT/village.diff && echo "fits the tip $(git rev-parse --short HEAD)"
