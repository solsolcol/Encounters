#!/bin/bash
# near.sh <chapter js> <out name> <film> <second> <who...> : each of them near, from before, from their left side, and from before and above; one sheet
S=/tmp/claude-0/s/917798009212/scratchpad/ag/move; J=$1; O=$2; F=$3; T=$4; shift 4; Q=/tmp/near-$$.js
{ echo "const near = (n, a, d, h = 0.1) => () => { const P = cast[n], p = P.group.position, r = P.group.rotation.y + a; return [p.x + Math.sin(r) * d, 1.15 + h, p.z + Math.cos(r) * d]; }, mid = (n, y = 1.05) => () => { const p = cast[n].group.position; return [p.x, y, p.z]; };"
echo "const SHOTS = ["; for n in "$@"; do echo "{ name: '${n}a', film: '$F', who: ['$n'], t: [$T], w: 520, h: 600, fov: 42, eye: near('$n', 0, 1.7), at: mid('$n') }, { name: '${n}b', film: '$F', who: ['$n'], t: [$T], w: 520, h: 600, fov: 42, eye: near('$n', 1.15, 1.7), at: mid('$n') }, { name: '${n}c', film: '$F', who: ['$n'], t: [$T], w: 520, h: 600, fov: 42, eye: near('$n', 0.25, 0.9, 1.5), at: mid('$n') },"; done; echo "];"; } > $Q
cd $S; BUILD=${BUILD:-$S/b1} CHFILE=$J timeout 280 /home/user/mpenv/bin/python soft.py e5c4 $Q films/$O 1 2>&1 | tail -2 | cut -c1-200
/home/user/mpenv/bin/python - films/$O "$@" <<'PY'
import sys
from PIL import Image
P=sys.argv[1]; W=sys.argv[2:]; c=2 if len(W)>2 else 1; o=Image.new('RGB',((520*3+8)*c,(604)*(-(-len(W)//c))),(255,255,255))
for k,n in enumerate(W):
    for j,v in enumerate('abc'): o.paste(Image.open(f'{P}/{n}{v}.jpg'),((k%c)*(1568)+j*524,(k//c)*604))
o.save(P+'/sheet.jpg',quality=92); print(P+'/sheet.jpg',o.size)
PY
rm -f $Q
