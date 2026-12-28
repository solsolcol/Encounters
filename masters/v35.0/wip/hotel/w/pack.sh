#!/bin/bash
# pack.sh [dir3]: my parts, my recipes and my files as one parcel (w/mine.tgz); with `dir3` DIR3's trial patch goes too (his shots with Zavier in them)
S=/tmp/claude-0/s/917798009212/scratchpad; T=$S/ag/hotel/tree; W=$S/ag/hotel/w; cd $T
L="$(ls masters/v31.0/parts/b_*.js) masters/v31.0/props/keys.json masters/v31.0/props/signs masters/v31.0/props/petals masters/v31.0/props/alms masters/v31.0/props/bedmend assets/w53signs.webp assets/w53petals.glb assets/w53alms.glb assets/w53bed.glb"
[ -d masters/v31.0/light ] && L="$L masters/v31.0/light"; [ -f assets/w53lt.glb ] && L="$L assets/w53lt.glb"
if [ "$1" = small ]; then L="$(ls masters/v31.0/parts/b_*.js)"; [ -n "$2" ] && L="$L $2"; fi
X=""; if [ "$1" = dir3 ]; then cp $S/ag/dir3/w/try.diff $W/try.diff; X="-C $W try.diff"; fi
tar czf $W/mine.tgz $L $X; ls -la $W/mine.tgz | awk '{print $5}'
