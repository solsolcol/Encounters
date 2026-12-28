#!/bin/bash
# draw.sh <body> [ways]: each way of waiting from before, from beside and from behind, big
S=/tmp/claude-0/s/917798009212/scratchpad/ag/move; n=$1; shift; W=${@:-Wait_Fold Wait_Elbow Wait_Front Wait_Back Wait_Hip Wait_Phone}; cd $S/kit; for w in $W; do node look.mjs $S/wait/$n.glb $w 1 1 1 3 $S/wait/${n}_$w.ppm w=300 h=430 views=front,side,back wall=0 zoom=1.95 > /dev/null || echo "no $w"; done
/home/user/mpenv/bin/python - $n $W <<'PY'
import sys
from PIL import Image, ImageDraw
P='/tmp/claude-0/s/917798009212/scratchpad/ag/move/wait/'; n=sys.argv[1]; W=sys.argv[2:]
ims=[(w,Image.open(P+f'{n}_{w}.ppm')) for w in W]; w0,h0=ims[0][1].size; c=2; o=Image.new('RGB',(w0*c+4*(c-1),(h0+4)*(-(-len(ims)//c))),(255,255,255))
for k,(w,i) in enumerate(ims): ImageDraw.Draw(i).text((8,8),n+' '+w,fill=(255,220,120)); o.paste(i,((k%c)*(w0+4),(k//c)*(h0+4)))
o.save(P+n+'.png'); print(o.size)
PY
