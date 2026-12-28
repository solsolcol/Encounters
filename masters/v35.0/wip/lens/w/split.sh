#!/bin/bash
# the village in two: all that can go in today (OUT/village.diff), and the supper's own table over it (OUT/village-table.diff), which wants the director's places: in today's staging Auntie Lily stands where it goes
W=/tmp/claude-0/s/917798009212/scratchpad/ag/lens; cd $W/tree; P=masters/v32.0/parts; export GIT_INDEX_FILE=$W/split.idx; rm -f $GIT_INDEX_FILE; git read-tree $(cat $W/base.tree)
for f in b_worldv_village.js b_zvillage.js b_zzsky.js b_xroad.js c_yfilm.js; do git update-index --add --cacheinfo 100644,$(git hash-object -w $P/$f),$P/$f; done; [ -f docs/inventory/allow.json ] && git update-index --add --cacheinfo 100644,$(git hash-object -w docs/inventory/allow.json),docs/inventory/allow.json; FULL=$(git write-tree)
python3 - <<'PY'
W='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/'; P=W+'tree/masters/v32.0/parts/'
def cut(f, a, b):
    s=open(P+f,encoding='utf-8').read(); assert s.count(a)==1,(f,a[:60]); i=s.index(a); j=s.index(b,i); return s[:i]+s[j:]
open(W+'nt-zvillage.js','w',encoding='utf-8').write(cut('b_zvillage.js',"      /* (28 Dec 2026: THE SUPPER'S OWN TABLE, one more of them","      supper54v({ H });"))
open(W+'nt-village.js','w',encoding='utf-8').write(cut('b_worldv_village.js',"      /* THE SUPPER'S OWN TABLE, out where the ten stand (DIR's places)","      /* the two further out, in the dark:"))
PY
git update-index --cacheinfo 100644,$(git hash-object -w $W/nt-zvillage.js),$P/b_zvillage.js; git update-index --cacheinfo 100644,$(git hash-object -w $W/nt-village.js),$P/b_worldv_village.js; PART=$(git write-tree); unset GIT_INDEX_FILE
git diff --binary $(cat $W/base.tree) $PART > $W/OUT/village.diff; git diff --binary $PART $FULL > $W/OUT/village-table.diff; git diff --stat $(cat $W/base.tree) $PART | cat; git diff --stat $PART $FULL | cat; git diff --binary $(cat $W/base2.tree) $(cat $W/base.tree) > $W/OUT/lens-3.diff; git diff --binary $(cat $W/base.head) $(cat $W/base2.tree) > $W/OUT/lens-2.now.diff; git diff --quiet $(cat $W/base.head) $(cat $W/base2.tree) && echo "lens-2 is in the branch"
cd /home/user/Encounters; git apply --check $W/OUT/village.diff && echo "the village fits the tip $(git rev-parse --short HEAD)"
