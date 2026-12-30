#!/bin/bash
# pack.sh · the parcel for go3.sh on the first rented machine: my films (tree/), HIM's newest piece and engine (his t5: everything together), HOTEL's newest place; whole files, laid there over a clean copy of the tip
set -e; S=/tmp/claude-0/s/917798009212/scratchpad; D=$S/ag/dir3; T5=$S/ag/him/t5; H=$S/ag/hotel/tree; O=$D/w/px; test -d $D/tree/masters; test -d $T5/src; test -d $H/masters; $D/lay.sh > $D/w/lay.log 2>&1 || { cat $D/w/lay.log; exit 1; }
rm -rf $D/w/px; mkdir -p $O/masters/v31.0/parts $O/assets; cp -r $D/w/himeng/src $O/; cp $S/ag/lens/tree/src/films/*.mjs $O/src/films/      # (the camera's engine: LENS' newest, my two mends in it since 13:28)
for f in c_yfilm.js z_tail.js z_shots.js y_endings.js d_play.js; do cp $D/try/masters/v31.0/parts/$f $O/masters/v31.0/parts/$f; done; cp $D/tree/masters/v31.0/parts/c_zzbthrow.js $O/masters/v31.0/parts/; cp $T5/masters/v31.0/assemble.py $O/masters/v31.0/assemble.py; cp $T5/masters/v31.0/parts/a_head.js $T5/masters/v31.0/parts/a_twins.js $D/w/himeng/parts/c_zzahim.js $O/masters/v31.0/parts/
for f in b_world b_worldh_hall b_worldl_light b_worldr_rooms b_worlds_street; do git -C /home/user/Encounters show f8d7348e:masters/v31.0/parts/$f.js > $O/masters/v31.0/parts/$f.js; done; for f in w53alms.glb w53bed.glb w53lt.glb w53petals.glb w53signs.webp; do cp /home/user/Encounters/assets/$f $O/assets/$f; done;   # (HOTEL's place as it is LIVE, build 270: their tree is in the middle of its next piece)
 cp $T5/assets/faces-e5c3.json $O/assets/
python3 - <<'P'
import os,re
O='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/w/px/masters/v31.0/parts/'; H='/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/tree/masters/v31.0/parts/'
def ed(f,pairs):
    s=open(O+f,encoding='utf-8').read()
    for a,b in pairs:
        if b in s: continue
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(O+f,'w',encoding='utf-8').write(s)
# my marks over his (TO-HIM.md: 12:50)
# (his marks stand in w/himeng/parts/c_zzahim.js itself since 13:50)
pre=[l for l in open('/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/tree/masters/v31.0/parts/d_play.js',encoding='utf-8').read().split('\n') if 'rollShots' in l][0]      # (the opening's pictures drawn under the curtain)
ed('d_play.js',[("      films: FILMSAPI,\n",pre+"\n      films: FILMSAPI,\n")])
t=open(O+'a_twins.js',encoding='utf-8').read(); u=open(H+'a_twins.js',encoding='utf-8').read(); m=re.search(r"\n      (w53alms: \{.*\})",u)
if m and 'w53alms:' not in t: t=t.replace("\n    };",",\n      "+m[1]+"\n    };",1); open(O+'a_twins.js','w',encoding='utf-8').write(t); print('alms bowl told')
P
sed -i 's/p55zavn/p55zavh/g' $O/src/people/himself.mjs $O/masters/v31.0/parts/c_zzahim.js $O/masters/v31.0/parts/a_head.js      # (his lighter near body is not yet read by this chapter's own loader: the same body whole)
tar czf $D/w/px.tgz -C $O .; ls -la $D/w/px.tgz | awk '{print $5}'; find $O -type f | wc -l
