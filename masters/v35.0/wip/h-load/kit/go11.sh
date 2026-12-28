#!/bin/bash
# go11.sh : the second machine: the branch's tip with everything (h11); the sound's check on it, and on a copy of it whose film does not wait (planted)
source /root/env.sh; H=/root/h-load; cd $H; T=89321fbe5cec7947ab1853967c95aad03fbf75b2
bash kit/mk.sh h11 $T bare PATCH all11.diff > h11.mk.txt 2>&1; grep -h "BUILD_EXIT\|NOT LAID\|NO SUCH" h11.mk.txt
for f in kit/new/tools/probes/startwait.mjs kit/otherpaths.mjs kit/cardprogs.mjs kit/soundwake.mjs; do cp $f h11/tools/probes/; done
rm -rf /root/h-load/p11d; cp -r h11/dist p11d; python3 - <<'P'
import glob,re
f=glob.glob('/root/h-load/p11d/assets/game.*.js')[0]; s=open(f,encoding='utf-8').read(); m=re.search(r'function (\w+)\((\w+),(\w+)=1500\)\{',s); i=m.end(); s=s[:i]+'return '+m[2]+'();'+s[i:]; open(f,'w',encoding='utf-8').write(s); print('planted in',m[0])
P
(cd h11; ENC_DIST=$H/h11/dist timeout 2600 node tools/probes/soundwake.mjs > $H/sound-h11.txt 2>&1) & (cd h11; ENC_DIST=$H/p11d timeout 2600 node tools/probes/soundwake.mjs > $H/sound-p11.txt 2>&1) & wait; echo ALL DONE
