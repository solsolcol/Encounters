#!/bin/bash
# pack4.sh: DIR3's newest trial (whole files out of his try/: what the game and this chapter's build need) and all of mine over it, one parcel w/mine4.tgz
S=/tmp/claude-0/s/917798009212/scratchpad; T=$S/ag/hotel/tree; W=$S/ag/hotel/w; D=$S/ag/dir3/try; ST=$W/stage4; rm -rf $ST; mkdir -p $ST; cd $D
L="$(git diff --name-only --diff-filter=AM a83eb3a10 -- src build.py masters/v31.0 assets/faces-e5c3.json assets/p53desmond.glb assets/p53desmondh.glb assets/p53lily.glb assets/p53lilyh.glb assets/p53pim.glb assets/p53pimh.glb | grep -v 'src/chapters/')"
tar cf - $L | tar xf - -C $ST; for f in c_yfilm.js z_tail.js z_shots.js c_zzahim.js; do cp $D/masters/v31.0/parts/$f $ST/masters/v31.0/parts/$f; done
cd $T; tar cf - $(ls masters/v31.0/parts/b_*.js) masters/v31.0/props/keys.json masters/v31.0/props/signs masters/v31.0/props/petals masters/v31.0/props/alms masters/v31.0/props/bedmend masters/v31.0/light assets/w53signs.webp assets/w53petals.glb assets/w53alms.glb assets/w53bed.glb | tar xf - -C $ST
cd $ST; tar czf $W/mine4.tgz .; ls -la $W/mine4.tgz | awk '{print $5}'; find . -type f | wc -l; rm -rf $ST
