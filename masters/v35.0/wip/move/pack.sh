#!/bin/bash
# pack.sh: what the card needs of t3 (text) with the nine bodies, as send.tar; and every text file the others changed since the tip, so that its copy is the newest of everybody
S=/tmp/claude-0/s/917798009212/scratchpad; D=$S/ag/dir/tree; T=$S/ag/move/t3; O=$S/ag/move/wt/send; rm -rf "${O:?}"; mkdir -p $O/assets
cd $D && (git diff HEAD --name-only; git ls-files --others --exclude-standard masters/v32.0 src tools) | grep -v "^assets\|^src/chapters\|\.glb$\|^docs/" | sort -u | while read -r f; do [ -f "$D/$f" ] && mkdir -p "$O/$(dirname "$f")" && cp "$D/$f" "$O/$f"; done
P=masters/v32.0/parts; L=$S/ag/lens/tree; mkdir -p $O/$P $O/tools/filmcheck $O/masters/v32.0/people; for f in b_worldv_village.js b_zvillage.js b_zzsky.js; do [ -f $L/$P/$f ] && cp $L/$P/$f $O/$P/; done
sed -i "s#// (hs: a stool's height to its top) const c#/* (hs: a stool's height to its top) */ const c#" $O/$P/b_zvillage.js
for f in c_yfilm.js c_yhome.js c_cast.js c_ygait.js c_ymorning.js; do cp $T/$P/$f $O/$P/; done; cp $T/tools/{groundsit,seatlay,manwalk}.mjs $O/tools/; cp $T/tools/filmcheck/page.js $O/tools/filmcheck/; cp $T/masters/v32.0/people/moves.sh $O/masters/v32.0/people/; rm -f $O/$P/a_twins.js
[ "$1" = text ] || for n in ryan jason lily desmond benny rose meiling ravi mala; do cp $S/ag/move/people/now/p54$n.glb $O/assets/; done; rmdir $O/assets 2>/dev/null; cd $O && tar cf ../../send.tar * && ls -la ../../send.tar | awk '{print $5}'; tar tf ../../send.tar | grep -vc '/$'
